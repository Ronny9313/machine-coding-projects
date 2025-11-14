# TicTacToe Components

This folder contains UI components for Tic Tac Toe.

## Barrel file (index.js)
Re-exports public components to simplify imports:

```js
import { Board } from './components'
```

## Add a new component
1. Create `Square.jsx` or `Scoreboard.jsx`.
2. Export default.
3. Add to `index.js`:
   ```js
   export { default as Square } from './Square.jsx'
   export { default as Scoreboard } from './Scoreboard.jsx'
   ```
4. Import from `./components` wherever needed.

## Conventions
- Components are small, testable UI units.
- Keep internals flexible; only export public components via the barrel.