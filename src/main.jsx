import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/global.css';
import './styles/hero.css';
import './styles/about.css';
import './styles/journey.css';
import './styles/skills.css';
import './styles/projects.css';
import './styles/milestones.css';
import './styles/project-modal.css';
import './styles/contact.css';
import './styles/footer.css';
import './styles/animations.css';
import './styles/responsive.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
