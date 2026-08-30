import { initErrorHandling } from './services/errorService.js';
import { registerServiceWorker } from './services/pwaService.js';
import App from './App.js';
import './styles/App.css';
import './styles/theme.css';
import './styles/shared.css';
import './styles/feed.css';
import './styles/chat.css';
import './styles/auth.css';
import './styles/navbar.css';
import './styles/profile.css';
import './styles/notification.css';
import './styles/settings.css';

initErrorHandling();

const app = App();
const root = document.getElementById('root');

if (root) {
  root.textContent = '';
  app.mount(root);
}

registerServiceWorker();
