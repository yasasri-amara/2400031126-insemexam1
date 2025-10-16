

import React from 'react';
import ReactDOM from 'react-dom/client'; // Notice the '/client' for modern React
import App from './App.jsx'; // Import your main component

const rootElement = document.getElementById('root');

if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} else {
  console.error("Could not find root element with ID 'root' in the HTML.");
}
