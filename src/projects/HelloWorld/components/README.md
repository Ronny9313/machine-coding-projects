# HelloWorld Components

This folder holds UI building blocks for the HelloWorld project.

## Barrel file (index.js)
Exports public components so imports stay clean and consistent:

```js
import { HelloMessage } from './components'
```

## Add a new component
1. Create a file (e.g., `FancyMessage.jsx`).
2. Export the component as default.
3. Add an explicit named export in `index.js`:
   ```js
   export { default as FancyMessage } from './FancyMessage.jsx'
   ```
4. Import it from the page or other components via `./components`.

## Conventions
- Use PascalCase for component names.
- Keep components small and focused; compose larger UIs from them.
- Co-locate styles (`.css` or styled components) next to the component when helpful.