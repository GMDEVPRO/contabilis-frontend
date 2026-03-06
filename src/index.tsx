import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

const resizeObserverErr = window.onerror;
window.onerror = (msg) => {
  if (msg === 'ResizeObserver loop completed with undelivered notifications.') {
    return true;
  }
  return resizeObserverErr ? resizeObserverErr(msg as any) : false;
};

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
