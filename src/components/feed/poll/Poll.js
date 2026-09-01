import { BaseView } from '@/core/BaseView';
import { pollService } from '@/services/hook/feed/pollService';
import { isDateExpired } from '@/utils/dateUtils';
import { createDelegationTracker } from '@/core/delegation';

/**
 * PollBoxView - Poll component
 */
export class PollBoxView extends BaseView {
  constructor({ pollData = null, postId = null } = {}) {
    super({ pollData, postId });
    this._handleVote = null;
  }

  template() {
    return `<div class="poll-box"></div>`;
  }

  mountChildren() {
    let data;
    try {
      if (!this.props.pollData) throw new Error('pollData is undefined');
      data = pollService(this.props.pollData, this.props.postId);
    } catch (error) {
      this.element.textContent = `Error: ${error.message}`;
      return;
    }

    const { parsedVoteCounts, getStyle, getShare, getText, handleVote } = data;
    this._handleVote = handleVote;
    const isPollDateExpired = this.props.pollData.dueDate === null ? true : isDateExpired(this.props.pollData.dueDate);

    this.element.style.cssText = 'display:flex;flex-direction:column;gap:0.5rem;';

    this.props.pollData.options.forEach(option => {
      const optionEl = document.createElement('div');
      optionEl.dataset.action = 'vote';
      optionEl.dataset.optionId = option.id;
      optionEl.style.cssText = 'display:flex;align-items:center;gap:0.5rem;padding:0.5rem;border-radius:0.5rem;cursor:pointer;';
      Object.assign(optionEl.style, getStyle(option));

      const labelEl = document.createElement('span');
      labelEl.textContent = option.label;
      labelEl.style.cssText = 'flex:1;font-size:0.875rem;';
      optionEl.appendChild(labelEl);

      const progressContainer = document.createElement('div');
      progressContainer.style.cssText = 'flex:2;height:1rem;background:#e9ecef;border-radius:0.5rem;overflow:hidden;';

      const progressBar = document.createElement('div');
      const share = getShare(option);
      progressBar.style.cssText = `width:${share}%;height:100%;background:#000;transition:width 0.3s;`;
      progressContainer.appendChild(progressBar);
      optionEl.appendChild(progressContainer);

      const percentEl = document.createElement('span');
      percentEl.textContent = getText(option);
      percentEl.style.cssText = 'font-size:0.875rem;min-width:3rem;text-align:right;';
      optionEl.appendChild(percentEl);

      this.element.appendChild(optionEl);
    });

    const statusEl = document.createElement('div');
    statusEl.style.cssText = 'display:flex;justify-content:flex-end;padding:0.25rem 0;';

    const votesEl = document.createElement('span');
    votesEl.className = 'votes';
    votesEl.textContent = isPollDateExpired ? 'poll has ended' : `${parsedVoteCounts} votes`;
    votesEl.style.cssText = 'font-size:0.875rem;opacity:0.75;';
    statusEl.appendChild(votesEl);

    this.element.appendChild(statusEl);
  }

  bindEvents() {
    const tracker = createDelegationTracker(this.element, {
      vote: (e, target) => {
        const optionId = target.dataset.optionId;
        const option = this.props.pollData.options.find(o => o.id === optionId);
        if (option && this._handleVote) {
          this._handleVote(e, option);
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
