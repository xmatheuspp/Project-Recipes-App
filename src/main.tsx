import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import ProviderApp from './Context/Provider';

ReactDOM
  .createRoot(document.getElementById('root') as HTMLElement)
  .render(
    <ProviderApp>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ProviderApp>,
  );
