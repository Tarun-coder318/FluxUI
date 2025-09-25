import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';  // Tailwind imports ke liye

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <div>FluxUI Development</div>
  </React.StrictMode>
);

// reportWebVitals remove kar do