# Decorate My Tree · Holiday countdown

A standalone companion to [Decorate My Tree](https://decoratemytree.app/).

Plan a holiday message reveal with calendar dates for inviting friends, sending a reminder and opening notes.

![Holiday countdown cycling through three built-in examples](demo.gif)

### Run it locally

Download the repository, extract the files and open [index.html](index.html) in a browser. Edit the input, cycle through the examples or download your calculation as JSON. There is no install step or network request. The website link opens separately.

### Worked example

Starting December 16 leaves nine nights before Christmas. A one-week reminder falls on December 18. Shorter windows skip reminders that have already passed. The calculator counts UTC date boundaries and never stores messages or controls access to a real tree.

| Input | Example |
| --- | --- |
| Start date and reveal date in YYYY-MM-DD | `2026-12-16, 2026-12-25` |

### Use the calculation in JavaScript

[calculator.js](calculator.js) is a standalone function. It returns a summary value, a caption, column labels and table rows. Invalid input throws an error.

```js
const calculate = require('./calculator.js');
const result = calculate('2026-12-16, 2026-12-25');
console.log(result.value);
console.table(result.rows);
```

Run `node --test test.js` with Node.js 22 to check the examples and edge cases.
