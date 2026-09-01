import { BasePresenter } from '@/core/BasePresenter';
import { feedService } from '@/services/hook/feed/feedService';

/**
 * ChatPanelPresenter - Handles all business logic for the chat panel.
 * JSX-based version using surgical DOM updates via view.nodes.* pointers.
 */
export class ChatPanelPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this._data = null;
    this.state = {
      error: null,
    };
  }

  onInit(props) {
    this._initData(props._data, props._error);
    this._subscribeToEvents();
  }

  _initData(_data, _error) {
    this._data = _data;
    this.state = { error: _error || null };
    this._updateViewFromData();
  }

  _subscribeToEvents() {
    // Subscribe to chat-related events
    // this.autoDispose(on(EVENT.CHAT_MESSAGE_SENT, (e) => { ... }));
  }

  _updateViewFromData() {
    if (!this._data) return;

    const spinner = this.getNode('spinner');
    const input = this.getNode('input');

    if (spinner) spinner.style.display = this._data.isLoading ? 'block' : 'none';
    if (input) input.focus();
  }

  _renderError(error) {
    // Error handled via _data.error
  }

  onStateChange(_prevState, nextState) {
    if (nextState.error !== _prevState.error) {
      this.state = { error: nextState.error };
      this._renderError(nextState.error);
    }
  }

  destroy() {
    super.destroy();
  }

  get data() {
    return this._data;
  }
}

export default ChatPanelPresenter;