import { BasePresenter } from "@/core/BasePresenter";
import { ForgotPasswordForm, createForgotPasswordForm } from "./ForgotPasswordForm";

export class ForgotPasswordFormPresenter extends BasePresenter {
  #forgotPasswordFormService;
  #onSuccess;

  constructor(view, options = {}) {
    super(view, options);
    this.#forgotPasswordFormService = options.forgotPasswordFormService;
    this.#onSuccess = options.onSuccess;
  }

  async submitForgotPassword(email) {
    return this.#forgotPasswordFormService.submitForgotPassword(email);
  }

  get onSuccess() {
    return this.#onSuccess;
  }
}

export function ForgotPasswordFormFactory(forgotPasswordFormService, onSuccess) {
  return (options = {}) => {
    const presenter = new ForgotPasswordFormPresenter(
      null,
      { forgotPasswordFormService, onSuccess }
    );
    const view = createForgotPasswordForm(presenter, onSuccess);
    presenter.setView(view);
    return { view, presenter };
  };
}