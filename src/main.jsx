// src/main.jsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './features/store/store';
import AuthBootstrap from './features/auth/AuthBootstrap';

import App from './App';

import './index.css';
import './language/i18n';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <AuthBootstrap>
        <App />
      </AuthBootstrap>
    </Provider>
  </React.StrictMode>,
);
