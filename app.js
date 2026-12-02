/**
 * THE BAG BUILDER — App Logic
 * Handles: conditional field visibility, form data collection, prompt generation, clipboard copy
 */

document.addEventListener('DOMContentLoaded', () => {
  setupConditionals();
  setupGoalLimit();
  document.getElementById('generateBtn').addEventListener('click', onGenerate);
  document.getElementById('copyBtn').addEventListener('click', onCopy);
});

/* ── Conditional Field Visibility ── */
function setupConditionals() {
  // Goals → reveal sub-questions
  document.querySelectorAll('input[name="goals"]').forEach(cb => {
    cb.addEventListener('change', updateConditionals);
  });

  // Solo gym → show hours field
  document.querySelector('select[name="solo_gym"]').addEventListener('change', function () {
    const hoursField = document.getElementById('cond-gym-hours');
    hoursField.style.opacity = this.value === 'yes' ? '1' : '0.4';
    hoursField.querySelector('select').disabled = this.value !== 'yes';
  });
}

function updateConditionals() {
  const checked = getCheckedValues('goals');

  toggle('cond-bag', checked.includes('bigger_bag'));
  toggle('cond-format-goal', checked.includes('specific_format'));
  toggle('cond-pro-move', checked.includes('pro_move'));
}

function toggle(id, show) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.toggle('visible', show);
}

/* ── Limit goals to 3 ── */
function setupGoalLimit() {
  const MAX = 3;
  document.getElementById('goals-grid').addEventListener('change', function (e) {
    const checkboxes = this.querySelectorAll('input[type="checkbox"]');
    const checked = [...checkboxes].filter(c => c.checked);
    if (checked.length > MAX) {
      e.target.checked = false;
    }
    updateConditionals();
  });
}

/* ── Collect all form data ── */
function collectFormData() {
  const data = {};

  // Text inputs, number inputs, textareas, selects
  document.querySelectorAll('input[type="text"], input[type="number"], textarea, select').forEach(el => {
    if (el.name) data[el.name] = el.value.trim();
  });

  // Radio buttons — get selected value per name
  document.querySelectorAll('input[type="radio"]:checked').forEach(el => {
    data[el.name] = el.value;
  });

  // Checkboxes — collect arrays per name
  const checkboxNames = new Set(
    [...document.querySelectorAll('input[type="checkbox"]')].map(c => c.name)
  );
  checkboxNames.forEach(name => {
    data[name] = getCheckedValues(name);
  });

  return data;
}

function getCheckedValues(name) {
  return [...document.querySelectorAll(`input[name="${name}"]:checked`)].map(c => c.value);
}

/* ── Generate ── */
function onGenerate() {
  const formData = collectFormData();
  const prompt = buildPrompt(formData);

  const outputArea = document.getElementById('outputArea');
  const promptOutput = document.getElementById('promptOutput');

  promptOutput.value = prompt;
  outputArea.classList.remove('hidden');

  // Smooth scroll to output
  setTimeout(() => {
    outputArea.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 50);
}

/* ── Copy to Clipboard ── */
function onCopy() {
  const text = document.getElementById('promptOutput').value;
  if (!text) return;

  navigator.clipboard.writeText(text).then(() => {
    showCopyConfirm();
  }).catch(() => {
    // Fallback for older browsers / HTTP
    const el = document.getElementById('promptOutput');
    el.select();
    document.execCommand('copy');
    showCopyConfirm();
  });
}

function showCopyConfirm() {
  const confirm = document.getElementById('copyConfirm');
  confirm.classList.remove('hidden');
  setTimeout(() => confirm.classList.add('hidden'), 2000);
}
