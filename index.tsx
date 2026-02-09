
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// --- Register Service Worker for PWA Support ---
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then(reg => console.log('SW Registered!', reg))
      .catch(err => console.log('SW Registration failed:', err));
  });
}

// --- Marketing Persistence Logic ---
(function captureMarketingParams() {
  try {
    const params = new URLSearchParams(window.location.search);
    const trackedKeys = [
      'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content',
      'fbclid', 'gclid', 'ttclid', 'twclid', 'ref', 'subid', 'clickid', 'source'
    ];
    
    const savedParams: Record<string, string> = JSON.parse(localStorage.getItem('captured_marketing_params') || '{}');
    let hasNewData = false;

    params.forEach((value, key) => {
      const lowerKey = key.toLowerCase();
      if (trackedKeys.includes(lowerKey) || lowerKey.startsWith('utm_')) {
        savedParams[key] = value;
        hasNewData = true;
      }
    });

    if (hasNewData) {
      localStorage.setItem('captured_marketing_params', JSON.stringify(savedParams));
    }
  } catch (e) {
    console.error("[Persistence] Failed to capture params", e);
  }
})();

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
