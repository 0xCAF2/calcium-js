# calcium-js

[Calcium is a programming language](https://0xcaf2.dev/docs/calcium/) designed
to easily generate its code programmatically.
This repository is a JavaScript implementation of the Calcium interpreter.

## Installation

You can install calcium-js via npm:

```bash
npm install calcium-js
```

## Calcium is run based on actions.

Each action is represented as a JSON array. The actions correspond to
statements in programming languages.

```json
[
  [1, [], "=", ["var", "message"], "Hello, World."],
  [1, [], "expr", ["call", ["prop", ["var", "console"], "log"], [["var", "message"]]]],
  [1, [], "end"]
]
```

The **third** element in each action array represents the type of action, such as `"="` for assignment, `"expr"` for expression statements, and `"end"` for the end of a program. The code above is equivalent to the following JavaScript code:

```js
let message = "Hello, World.";
console.log(message);
```

## How to run actions

```js
import { Runtime } from "calcium-js";

const code = [
  [1, [], "=", ["var", "message"], "Hello, World."],
  [1, [], "expr", ["call", ["prop", ["var", "console"], "log"], [["var", "message"]]]],
  [1, [], "end"],
];

const runtime = new Runtime(code, {
  canAccessWindow: false, // Change to true in the browser environment to use console.log
  enableGlobal: true, // Set to true in Node.js environments
});
runtime.run(); // This will output "Hello, World." to the console.
```

## Converter

The `convert` function can convert the **subset** of JavaScript code into Calcium code.

```js
import { convert } from "calcium-js/tool";

const code = convert(`
  console.log("Hello, World.")
`);

console.log(code);
```

This will output the following code:

```json
[
  [1, [], "expr", ["call", ["prop", ["var", "console"], "log"], ["Hello, World."]]],
  [1, [], "end"]
]
```

Since Calcium does not support all JavaScript features, some code may not be
converted correctly.

## What is the first element?

Increase the value of the number if you need a block,
for example, `while`, and so on.

```json
[
  [1, [], "=", ["var", "i"], ["num", "0"]],
  [1, [], "while", ["<", ["var", "i"], ["num", "10"]]],
  [2, [], "expr", ["call", ["prop", ["var", "console"], "log"], [["_++", ["var", "i"]]]]],
  [1, [], "end"]
]
```

The code above corresponds to:

```js
let i = 0;
while (i < 10) {
  console.log(i++);
}
```

**Note:** Except for the first element, which indicates the block level, all other elements are represented as _strings_. `null`, `true`, and `false` are represented as JSON literals (i.e., without quotes).

## Migration to v0.10

In v0.10, the `Command` type has been renamed to `Action`. If you are using `Command` in your code, you should replace it with `Action`.
