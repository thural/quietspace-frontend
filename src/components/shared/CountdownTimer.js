/**
 * CountdownTimer - Countdown timer display
 * @param {Object} options
 * @param {number} [options.period] - Period in milliseconds
 * @param {string} [options.timeUpMessage] - Message when time is up
 * @returns {{ mount: Function, destroy: Function, getTimeLeft: Function }}
 */
export function CountdownTimer({ period = 900000, timeUpMessage = "time's up!" } = {}) {
  let root = null;
  let intervalId = null;
  let endTime = Date.now() + period;

  function getTimeLeft() {
    const diff = Math.max(0, endTime - Date.now());
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    return { hours, minutes, seconds, isComplete: diff === 0 };
  }

  function render() {
    if (!root) return;
    const timeLeft = getTimeLeft();
    root.textContent = '';
    if (timeLeft.isComplete) {
      root.textContent = timeUpMessage;
    } else {
      const parts = [];
      if (timeLeft.hours > 0) parts.push(`${timeLeft.hours}h`);
      if (timeLeft.minutes > 0) parts.push(`${timeLeft.minutes}m`);
      parts.push(`${timeLeft.seconds}s`);
      root.textContent = parts.join(' ');
    }
  }

  return {
    mount(container) {
      root = document.createElement('div');
      render();
      intervalId = setInterval(render, 1000);
      container.appendChild(root);
      return root;
    },

    destroy() {
      if (intervalId) clearInterval(intervalId);
      root?.remove();
      root = null;
      intervalId = null;
    },

    getTimeLeft
  };
}

export default CountdownTimer;
