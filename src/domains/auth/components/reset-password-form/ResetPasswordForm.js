import { BaseView } from "@/core/BaseView";

export class ResetPasswordForm extends BaseView {
  #presenter;
  #onSuccess;
  #token;
  #error;
  #success;
  #strength;
  #strengthLabels = [
    'Very weak',
    'Weak',
    'Fair',
    'Good',
    'Strong'
  ];
  #requirements = {
    length: 0,
    hasUppercase: false,
    hasLowercase: false,
    hasNumber: false,
    hasSpecial: false,
  };
  #loading = false;
  #successMessage = '';

  constructor(options = {}) {
    super(options);
    this.#presenter = options.presenter;
    this.#onSuccess = options.onSuccess;
    this.#token = options.token;
    this.#error = null;
    this.#success = false;
    this.#strength = 0;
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
            <a href="/signin" style="color:var(--color-primary);text-decoration:none;" @click=${this.#goToSignIn}>Sign In</a>
          </div>
        </form>
      `;
    }

    return `
      <form style="display:flex;flex-direction:column;gap:1.5rem;max-width:400px;margin:0 auto;" @submit=${this.#handleSubmit}>
        <div style="display:flex;flex-direction:column;gap:0.5rem;">
          <label for="newPassword" style="font-weight:500;color:var(--color-text-primary);">New Password</label>
          <input
            type="password"
            id="newPassword"
            name="newPassword"
            placeholder="Enter new password"
            required
            autocomplete="new-password"
            .disabled=${this.#loading}
            @input=${this.#onPasswordInput}
            style="padding:0.75rem 1rem;border:1px solid var(--color-border);border-radius:var(--radius-md);font-size:1rem;background:var(--color-bg-primary);color:var(--color-text-primary);transition:border-color 0.2s, box-shadow 0.2s;"
          />
          <div style="display:flex;gap:0.25rem;margin-top:0.25rem;">
            <div style="flex:1;height:4px;border-radius:2px;background:${this.#strength >= 1 ? 'var(--color-error)' : 'var(--color-border)'};transition:background 0.2s;"></div>
            <div style="flex:1;height:4px;border-radius:2px;background:${this.#strength >= 2 ? 'var(--color-warning)' : 'var(--color-border)'};transition:background 0.2s;"></div>
            <div style="flex:1;height:4px;border-radius:2px;background:${this.#strength >= 3 ? 'var(--color-info)' : 'var(--color-border)'};transition:background 0.2s;"></div>
            <div style="flex:1;height:4px;border-radius:2px;background:${this.#strength >= 4 ? 'var(--color-success)' : 'var(--color-border)'};transition:background 0.2s;"></div>
          </div>
          <div style="font-size:0.75rem;color:var(--color-text-secondary);">
            ${this.#strengthLabels[this.#strength]}
          </div>
          <div style="font-size:0.75rem;color:var(--color-text-secondary);display:flex;flex-direction:column;gap:0.25rem;">
            <span style="color:${this.#requirements.length >= 8 ? 'var(--color-success)' : 'var(--color-text-secondary)'}">At least 8 characters</span>
            <span style="color:${this.#requirements.hasUppercase ? 'var(--color-success)' : 'var(--color-text-secondary)'}">One uppercase letter</span>
            <span style="color:${this.#requirements.hasLowercase ? 'var(--color-success)' : 'var(--color-text-secondary)'}">One lowercase letter</span>
            <span style="color:${this.#requirements.hasNumber ? 'var(--color-success)' : 'var(--color-text-secondary)'}">One number</span>
            <span style="color:${this.#requirements.hasSpecial ? 'var(--color-success)' : 'var(--color-text-secondary)'}">One special character</span>
          </div>
          ${this.#error ? `<div style="color:var(--color-error);font-size:0.875rem;min-height:1.25rem;">${this.#error}</div>` : ''}
        </div>
        <div style="display:flex;flex-direction:column;gap:0.5rem;">
          <label for="confirmPassword" style="font-weight:500;color:var(--color-text-primary);">Confirm Password</label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            placeholder="Confirm new password"
            required
            autocomplete="new-password"
            .disabled=${this.#loading}
            style="padding:0.75rem 1rem;border:1px solid var(--color-border);border-radius:var(--radius-md);font-size:1rem;background:var(--color-bg-primary);color:var(--color-text-primary);transition:border-color 0.2s, box-shadow 0.2s;"
          />
        </div>
        <button type="submit" .disabled=${this.#loading || this.#strength < 3} style="margin-top:0.5rem;padding:0.75rem 1.5rem;background:var(--color-primary);color:var(--color-primary-contrast);border:none;border-radius:var(--radius-md);font-size:1rem;font-weight:600;cursor:pointer;transition:background 0.2s, transform 0.1s;${(this.#loading || this.#strength < 3) ? 'opacity:0.6;cursor:not-allowed;' : ''}">
          ${this.#loading ? 'Resetting...' : 'Reset Password'}
        </button>
        <div style="text-align:center;margin-top:1rem;">
          <a href="/signin" style="color:var(--color-primary);text-decoration:none;" @click=${this.#goToSignIn}>Back to Sign In</a>
        </div>
      </form>
    `;
  }

  #onPasswordInput = (event) => {
    const password = event.target.value;
    this.#updateStrength(password);
    this.render();
  };

  #updateStrength(password) {
    this.#requirements.length = password.length;
    this.#requirements.hasUppercase = /[A-Z]/.test(password);
    this.#requirements.hasLowercase = /[a-z]/.test(password);
    this.#requirements.hasNumber = /[0-9]/.test(password);
    this.#requirements.hasSpecial = /[^A-Za-z0-9]/.test(password);

    let strength = 0;
    if (password.length >= 8) strength++;
    if (this.#requirements.hasUppercase && this.#requirements.hasLowercase) strength++;
    if (this.#requirements.hasNumber) strength++;
    if (this.#requirements.hasSpecial) strength++;
    this.#strength = strength;
  }

  #handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const newPassword = formData.get('newPassword');
    const confirmPassword = formData.get('confirmPassword');

    this.#error = null;
    this.#loading = true;
    this.render();

    const result = await this.#presenter.submitResetPassword(this.#token, newPassword, confirmPassword);

    this.#loading = false;
    if (result.success) {
      this.#success = true;
      this.#successMessage = 'Password has been reset. You can now sign in with your new password.';
      this.render();
      this.#onSuccess?.();
    } else {
      this.#error = result.error || 'Failed to reset password';
      this.render();
    }
  };

  #goToSignIn = (event) => {
    event.preventDefault();
    window.location.href = '/signin';
  };
}

export function createResetPasswordForm(presenter, onSuccess, token) {
  return new ResetPasswordForm({ presenter, onSuccess, token });
}