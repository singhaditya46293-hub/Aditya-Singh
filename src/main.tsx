import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {SpeedInsights} from '@vercel/speed-insights/react';
import App from './App.tsx';
import AdminApp from './AdminApp.tsx';
import './index.css';

const isAdmin = window.location.search.includes('admin=true');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isAdmin ? <AdminApp /> : <App />}
    <SpeedInsights />
  </StrictMode>,
);
