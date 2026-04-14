import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

// 1. Define the mount function
const mount = (el) => {
  const root = createRoot(el);
  root.render(<App />);

  // Pro-tip: Return an unmount function so the host can clean up memory
  return {
    unmount() {
      root.unmount();
    },
  };
};

// 2. Handle Standalone mode (Development)
// Use import.meta.env.DEV for Vite projects
if (process.env.NODE_ENV === 'development') {
  const devRoot = document.getElementById('_marketing-dev-root');
  if (devRoot) {
    mount(devRoot);
  }
}

// 3. Export the mount function
export { mount };
