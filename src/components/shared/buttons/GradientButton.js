function GradientButton({ label, onClick, className, disabled, type }) {
  let buttonEl = null;
  let onClickHandler = onClick || null;

  return {
    mount(container) {
      buttonEl = document.createElement('button');
      buttonEl.textContent = label || '';
      buttonEl.className = ['gradient-button', className].filter(Boolean).join(' ');
      if (disabled) buttonEl.disabled = true;
      if (type) buttonEl.type = type;
      if (onClickHandler) buttonEl.addEventListener('click', onClickHandler);
      container.appendChild(buttonEl);
    },
    destroy() {
      if (buttonEl && onClickHandler) {
        buttonEl.removeEventListener('click', onClickHandler);
      }
      if (buttonEl && buttonEl.parentNode) {
        buttonEl.parentNode.removeChild(buttonEl);
      }
      buttonEl = null;
    }
  };
}

export default GradientButton;
