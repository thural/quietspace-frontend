import { BaseView } from '@/core/BaseView';

/**
 * CountdownTimerView - Countdown timer display
 */
export class CountdownTimerView extends BaseView {
  constructor({ period = 900000, timeUpMessage = "time's up!" } = {}) {
    super({ period, timeUpMessage });
    this._endTime = Date.now() + period;
    this._intervalId = null;
  }

  template() {
    return `<div class="countdown-timer"></div>`;
  }

  mountChildren() {
    this._renderTime();
    this._intervalId = setInterval(() => this._renderTime(), 1000);
    this.autoDispose(() => { if (this._intervalId) clearInterval(this._intervalId); });
  }

  _renderTime() {
    const diff = Math.max(0, this._endTime - Date.now());
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    this.element.textContent = '';
    if (diff === 0) {
      this.element.textContent = this.props.timeUpMessage;
    } else {
      const parts = [];
      if (hours > 0) parts.push(`${hours}h`);
      if (minutes > 0) parts.push(`${minutes}m`);
      parts.push(`${seconds}s`);
      this.element.textContent = parts.join(' ');
    }
  }

  patchProps(prev, next) {
    if (next.period !== prev.period) {
      this._endTime = Date.now() + next.period;
      if (this._intervalId) clearInterval(this._intervalId);
      this._intervalId = setInterval(() => this._renderTime(), 1000);
    }
  }

  getTimeLeft() {
    const diff = Math.max(0, this._endTime - Date.now());
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    return { hours, minutes, seconds, isComplete: diff === 0 };
  }
}

export function CountdownTimer(props) {
  const instance = new CountdownTimerView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); },
    getTimeLeft: () => instance.getTimeLeft()
  };
}

export default CountdownTimer;
