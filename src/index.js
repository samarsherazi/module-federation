import React from 'react';
import ReactDOM from 'react-dom/client';
import HelloWorld from './HelloWorld';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root element not found');
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <HelloWorld />
  </React.StrictMode>
);

