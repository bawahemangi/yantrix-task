import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/tokens.css';
import './styles/global.css';
import './styles/course.css';
import './styles/responsive.css';
import './styles/smoothness-experts.css';
import './styles/home-redesign.css';
import './styles/mega-menu.css';
import './styles/hero-pick-path.css';
import './styles/gallery-mous.css';
import './styles/phase1-line-hero.css';
import './styles/phase2-explorer-roadmap.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
