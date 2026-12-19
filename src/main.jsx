import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource-variable/instrument-sans/wght.css';
import './styles/base.css';
import './styles/demos.css';
import './styles/pages.css';
import './styles/lux.css';
import './styles/pricing.css';
import App from './App';

createRoot(document.getElementById('root')).render(
  <BrowserRouter><App /></BrowserRouter>,
);
