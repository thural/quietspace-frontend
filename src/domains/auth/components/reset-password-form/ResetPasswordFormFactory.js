import { BasePresenter } from "@/core/BasePresenter";
import { ResetPasswordForm, createResetPasswordForm } from "./ResetPasswordForm";

export class ResetPasswordFormPresenter extends BasePresenter {
  #resetPasswordFormService;
  #onSuccess;

  constructor(view, options = {}) {
    super(view, options);
    this.#resetPasswordFormService = options.resetPasswordFormService;
    this.#onSuccess = options.onSuccess;
  }

  async submitResetPassword(token, newPassword, confirmPassword) {
    return this.#resetPasswordFormService.submitResetPassword(token, newPassword, confirmPassword);
  }

  get onSuccess() {
    return this.#onSuccess;
  }
}

export function ResetPasswordFormFactory(resetPasswordFormService, onSuccess) {
  return (options = {}) => {
    const presenter = new ResetPasswordFormPresenter(
      null,
      { resetPasswordFormService, onSuccess }
    );
    const view = createResetPasswordForm(presenter, onSuccess, options.token);
    presenter.setView(view);
    return { view, presenter };
  };
}