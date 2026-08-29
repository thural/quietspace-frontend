import { initErrorHandling } from './services/errorService.js';
import App from './App.js';
import './styles/App.css';

initErrorHandling();

const app = App();
const root = document.getElementById('root');

if (root) {
  root.textContent = '';
  app.mount(root);
}
