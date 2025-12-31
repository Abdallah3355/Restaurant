import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Styles
import 'bootstrap/dist/css/bootstrap.min.css';
// Bootstrap JS bundle (includes collapse, dropdowns, etc.)
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
// Bootstrap Icons (install with npm i bootstrap-icons)
import 'bootstrap-icons/font/bootstrap-icons.css';

import './App.css';
// If you keep index.css too, import it as well (consider consolidating)
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);