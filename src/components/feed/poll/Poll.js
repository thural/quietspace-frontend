import { BaseView } from '@/core/BaseView';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent';
import { createDelegationTracker } from '@/core/delegation';

/**
 * PollBoxView - Poll component (dumb view)
 * All business logic handled by PollPresenter.
 */
export class PollBoxView extends BaseView {
  constructor({ pollData = null, postId = null } = {}) {
    super({ pollData, postId });
    this._handleVote = null;
    this._data = null;
  }

  template() {
    return `<div class="poll-box"></div>`;
  }

  setLoading(isLoading) {
    if (isLoading) {
      this.element.textContent = '';
      const loader = document.createElement('div');
      loader.textContent = 'Loading...';
      this.element.appendChild(loader);
    }
  }

  setError(error) {
    if (error) {
      this.element.textContent = '';
      const err = new ErrorComponentView({ message: error.message || 'Error' });
      this.element.appendChild(err.render());
      this.children.push(err);
    }
  }

  setPollData(pollData, isPollDateExpired, data) {
    this._handleVote = data.handleVote;
    this._data = data;

    this.element.style.cssText = 'display:flex;flex-direction:column;gap:0.5rem;';

    pollData.options.forEach(option => {
      const optionEl = document.createElement('div');
      optionEl.dataset.action = 'vote';
      optionEl.dataset.optionId = option.id;
      optionEl.style.cssText = 'display:flex;align-items:center;gap:0.5rem;padding:0.5rem;border-radius:0.5rem;cursor:pointer;';
      Object.assign(optionEl.style, data.getStyle(option));

      const labelEl = document.createElement('span');
      labelEl.textContent = option.label;
      labelEl.style.cssText = 'flex:1;font-size:0.875rem;';
      optionEl.appendChild(labelEl);

      const progressContainer = document.createElement('div');
      progressContainer.style.cssText = 'flex:2;height:1rem;background:#e9ecef;border-radius:0.5rem;overflow:hidden;';

      const progressBar = document.createElement('div');
      const share = data.getShare(option);
      progressBar.style.cssText = `width:${share}%;height:100%;background:#000;transition:width 0.3s;`;
      progressContainer.appendChild(progressBar);
      optionEl.appendChild(progressContainer);

      const percentEl = document.createElement('span');
      percentEl.textContent = data.getText(option);
      percentEl.style.cssText = 'font-size:0.875rem;min-width:3rem;text-align:right;';
      optionEl.appendChild(percentEl);

      this.element.appendChild(optionEl);
    });

    const statusEl = document.createElement('div');
    statusEl.style.cssText = 'display:flex;justify-content:flex-end;padding:0.25rem 0;';

    const votesEl = document.createElement('span');
    votesEl.className = 'votes';
    votesEl.textContent = isPollDateExpired ? 'poll has ended' : `${data.parsedVoteCounts} votes`;
    votesEl.style.cssText = 'font-size:0.875rem;opacity:0.75;';
    statusEl.appendChild(votesEl);

    this.element.appendChild(statusEl);
  }

  bindEvents() {
    const tracker = createDelegationTracker(this.element, {
      vote: (e, target) => {
        const optionId = target.dataset.optionId;
        const option = this.props.pollData.options.find(o => o.id === optionId);
        if (option) {
          this.presenter.onVote(e, option);
        }
      },
    });
    tracker.attach();
    this.autoDispose(() => tracker.detach());
  }
}

export function PollBox(props) {
  const instance = new PollBoxView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default PollBox;
