# The Bag Builder

A one-page form that turns a pickup player's answers into a research prompt.

Open `index.html` in a browser. The form takes a few minutes. It copies a single prompt you can paste into a model that can search the web. There is no account and no server.

```
index.html   form
styles.css   layout
prompt.js    the prompt and how the answers are assembled
app.js       form logic and the copy button
```

The coaching instructions live in `prompt.js` as `SYSTEM_PROMPT`.
