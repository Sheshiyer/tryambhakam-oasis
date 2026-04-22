// Tryambakam OASIS - Application Entry Point
import { App } from './components/App';
import { AppConfig } from './types';

// Import styles
import './styles/main.css';

// Initialize application
const appConfig: AppConfig = {
  title: 'Tryambakam OASIS',
  description: 'Organic Adaptive Self-Integration System - A self-regenerative intelligence field built around witness coordination.',
  theme: 'dark',
  animations: {
    enabled: true,
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }
};

const app = new App(appConfig);

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', async () => {
  console.log('DOM loaded, initializing app...');
  
  // Ensure we start at the top
  window.scrollTo(0, 0);

  const appElement = app.getElement();
  console.log('App element created:', appElement);
  
  document.body.appendChild(appElement);
  console.log('App element appended to body');
  
  await app.init();
  console.log('App initialized');

  // Remove loading class after initialization
  document.body.classList.remove('loading');
  console.log('Loading class removed');
});

// Handle page visibility changes for performance
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    // Pause expensive animations
  } else {
    // Resume animations
  }
});

// Prevent any automatic scrolling
window.addEventListener('load', () => {
  setTimeout(() => {
    window.scrollTo(0, 0);
  }, 100);
});
