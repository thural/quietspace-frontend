import { escapeHtml } from '@/core/escapeHtml.js';

/**
 * Initialize global error handling
 */
export function initErrorHandling() {
  window.onerror = (msg, src, line, col, error) => {
    showErrorFallback(error);
    logError({ msg, src, line, col, error });
  };

  window.addEventListener('unhandledrejection', (event) => {
    showErrorFallback(event.reason);
    logError({ type: 'unhandledrejection', reason: event.reason });
  });
}

function showErrorFallback(error) {
  const app = document.getElementById('app') || document.getElementById('root');
  if (!app) return;
  const message = error?.message || 'Unknown error';
  app.innerHTML = `
    <div class="error-boundary" role="alert" style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;gap:1rem;">
      <h2>Something went wrong</h2>
      <pre style="max-width:600px;overflow:auto;padding:1rem;background:#f5f5f5;border-radius:0.5rem;">${escapeHtml(message)}</pre>
      <button class="error-boundary__retry">Try again</button>
    </div>
  `;
  app.querySelector('.error-boundary__retry')
    ?.addEventListener('click', () => location.reload());
}

function logError(errorInfo) {
  console.error('[Error]', errorInfo);
}

/**
 * Error reporter for capturing and logging errors
 */
export const errorReporter = {
  initErrorHandling,
  showErrorFallback,
  logError,
};

export default errorReporter;