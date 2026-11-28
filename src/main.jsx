import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/manrope';
import './styles.css';
import App from './App.jsx';

const app = (
  <StrictMode>
    <App />
  </StrictMode>
);
const root = document.getElementById('root');
// Order query parameters select a different device count than the static default.
if (root.hasChildNodes() && !window.location.search) hydrateRoot(root, app);
else createRoot(root).render(app);
