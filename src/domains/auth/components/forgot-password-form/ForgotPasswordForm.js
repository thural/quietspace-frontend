import { BaseView } from "@/core/BaseView";

export class ForgotPasswordForm extends BaseView {
  #presenter;
  #onSuccess;
  #error;
  #success;
  #loading = false;
  #successMessage = '';

  constructor(options = {}) {
    super(options);
    this.#presenter = options.presenter;
    this.#onSuccess = options.onSuccess;
    this.#error = null;
    this.#success = false;
  }

  get template() {
    if (this.#success) {
      return `
        <form style="display:flex;flex-direction:column;gap:1.5rem;max-width:400px;margin:0 auto;" @submit=${this.#handleSubmit}>
          <div style="display:flex;flex-direction:column;gap:0.5rem;">
            <div style="color:var(--color-success);font-size:0.875rem;min-height:1.25rem;">
              ${this.#successMessage}
            </div>
          </div>
          <div style="text-align:center;margin-top:1rem;">
            <a href="/signin" style="color:var(--color-primary);text-decoration:none;" @click=${this.#goToSignIn}>Back to Sign In</a>
          </div>
        </form>
      `;
    }

    return `
      <form style="display:flex;flex-direction:column;gap:1.5rem;max-width:400px;margin:0 auto;" @submit=${this.#handleSubmit}>
        <div style="display:flex;flex-direction:column;gap:0.5rem;">
          <label for="email" style="font-weight:500;color:var(--color-text-primary);">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            required
            autocomplete="email"
            .disabled=${this.#loading}
            style="padding:0.75rem 1rem;border:1px solid var(--color-border);border-radius:var(--radius-md);font-size:1rem;background:var(--color-bg-primary);color:var(--color-text-primary);transition:border-color 0.2s, box-shadow 0.2s;"
          />
          ${this.#error ? `<div style="color:var(--color-error);font-size:0.875rem;min-height:1.25rem;">${this.#error}</div>` : ''}
        </div>
        <button type="submit" .disabled=${this.#loading} style="margin-top:0.5rem;padding:0.75rem 1.5rem;background:var(--color-primary);color:var(--color-primary-contrast);border:none;border-radius:var(--radius-md);font-size:1rem;font-weight:600;cursor:pointer;transition:background 0.2s, transform 0.1s;${this.#loading ? 'opacity:0.6;cursor:not-allowed;' : ''}">
          ${this.#loading ? 'Sending...' : 'Send Reset Link'}
        </button>
        <div style="text-align:center;margin-top:1rem;">
          <a href="/signin" style="color:var(--color-primary);text-decoration:none;" @click=${this.#goToSignIn}>Back to Sign In</a>
        </div>
      </form>
    `;
  }

  #handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const email = formData.get('email');

    this.#error = null;
    this.#loading = true;
    this.render();

    const result = await this.#presenter.submitForgotPassword(email);

    this.#loading = false;
    if (result.success) {
      this.#success = true;
      this.#successMessage = 'If an account exists, a password reset link has been sent.';
      this.render();
      this.#onSuccess?.();
    } else {
      this.#error = result.error || 'Failed to send reset link';
      this.render();
    }
  };

  #goToSignIn = (event) => {
    event.preventDefault();
    window.location.href = '/signin';
  };
}

export function createForgotPasswordForm(presenter, onSuccess) {
  return new ForgotPasswordForm({ presenter, onSuccess });
}