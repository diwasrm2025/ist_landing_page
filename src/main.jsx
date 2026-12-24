import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import AppRoutes from './routes/AppRoutes.jsx';
import './styles/reference.css';
import './styles/design-tokens.css';
import './styles/shell.css';
import './styles/interior.css';
import './styles/refinements.css';
import './styles/experience-cards.css';
import './styles/premium.css';
import './styles/reference-flow.css';
import './styles/homepage-revamp.css';
import './styles/home-benefits.css';
import './styles/adaptive-layout.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppRoutes />
    </BrowserRouter>
  </StrictMode>,
);

