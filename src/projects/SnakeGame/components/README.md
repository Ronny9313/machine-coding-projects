# SnakeGame Components

UI components for the Snake game live here.

## Barrel file (index.js)
Exports public components for clean imports:

```js
import { GameCanvas } from './components'
```

## Add a new component
1. Create `SnakeControls.jsx` (or similar).
2. Export default.
3. Add to `index.js`:
   ```js
   export { default as SnakeControls } from './SnakeControls.jsx'
   ```
4. Import from `./components` in your page.

## Conventions
- PascalCase component names.
- Keep rendering logic in components; state and routing in the page (`index.jsx`).
- Co-locate styles where helpful.