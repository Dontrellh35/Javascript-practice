# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

This is a vanilla JavaScript learning/practice repository with no build system, package manager, or test framework. There are two independent pieces:

- **Task list app** (`index.html` + `script.js`): A browser-based to-do list. Open `index.html` directly in a browser — no server required.
- **JS practice scratchpad** (`practice.js`): Standalone exercises covering objects, arrays, arrow functions, and array methods (`forEach`, `map`, `filter`). Run with `node practice.js`.

## Running the code

```bash
# Run the practice scratchpad
node practice.js

# Open the task list app
open index.html          # macOS
xdg-open index.html      # Linux
```

## Codebase notes

- `practice.js` contains `changeHeading()` and `resetHeading()` functions that reference a `main-heading` DOM element not present in the current `index.html`. These are leftover from an earlier version.
- No linting, formatting, or testing tools are configured. There is no `package.json`.
- All JavaScript is ES6+ vanilla — no frameworks or libraries.
