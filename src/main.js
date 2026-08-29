import App from './App.js';
import './styles/App.css';

const app = App();
const root = document.getElementById('root');

if (root) {
  root.textContent = '';
  app.mount(root);
}
