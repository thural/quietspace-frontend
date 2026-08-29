import { usePoll } from "@/services/hook/feed/usePoll";
import { isDateExpired } from "@/utils/dateUtils";

/**
 * PollBox - Poll component
 * @param {Object} options
 * @param {Object} options.pollData - Poll data
 * @param {string|number} options.postId - Post ID
 * @returns {{ mount: Function, destroy: Function }}
 */
export function PollBox({ pollData = null, postId = null } = {}) {
  let root = null;
  const listeners = [];

  return {
    mount(container) {
      let data;
      try {
        if (!pollData) throw new Error("pollData is undefined");
        data = usePoll(pollData, postId);
      } catch (error) {
        root = document.createElement('div');
        root.textContent = `Error: ${error.message}`;
        container.appendChild(root);
        return root;
      }

      const { parsedVoteCounts, getStyle, getShare, getText, handleVote } = data;
      const isPollDateExpired = pollData.dueDate === null ? true : isDateExpired(pollData.dueDate);

      root = document.createElement('div');
      root.style.cssText = 'display:flex;flex-direction:column;gap:0.5rem;';

      pollData.options.forEach(option => {
        const optionEl = document.createElement('div');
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

        const onClick = (e) => handleVote(e, option);
        optionEl.addEventListener('click', onClick);
        listeners.push({ el: optionEl, handler: onClick });

        root.appendChild(optionEl);
      });

      const statusEl = document.createElement('div');
      statusEl.style.cssText = 'display:flex;justify-content:flex-end;padding:0.25rem 0;';

      const votesEl = document.createElement('span');
      votesEl.className = 'votes';
      votesEl.textContent = isPollDateExpired ? 'poll has ended' : `${parsedVoteCounts} votes`;
      votesEl.style.cssText = 'font-size:0.875rem;opacity:0.75;';
      statusEl.appendChild(votesEl);

      root.appendChild(statusEl);
      container.appendChild(root);
      return root;
    },

    destroy() {
      listeners.forEach(({ el, handler }) => el.removeEventListener('click', handler));
      root?.remove();
      root = null;
      listeners.length = 0;
    }
  };
}

export default PollBox;
