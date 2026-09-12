import { BaseView } from '@/core/BaseView';
import { UserAvatarPhotoView } from '@/components/shared/user-avatar-photo/UserAvatarPhoto.js';
import { LoaderStyledView } from '@/components/shared/LoaderStyled.js';
import { ErrorComponentView } from '@/components/shared/errors/ErrorComponent.js';
import { createDelegationTracker } from '@/core/delegation';

const chatCardStyles = (isSelected) => ({
  chatCard: { display: 'flex', alignItems: 'center', flexFlow: 'row nowrap', justifyItems: 'flex-start', gap: '0.5rem', padding: '0.5rem', backgroundColor: isSelected ? '#f5f5f5' : '#ffffff', borderRadius: '0.5rem 0 0 0.5rem', cursor: 'pointer' },
  chatDetails: { display: 'flex', flexDirection: 'column', gap: '0.25rem' },
});

export class ChatCardView extends BaseView {
  constructor({ chat } = {}) {
    super({ chat });
    this._loaded = false;
    this._contactId = null;
    this._username = '';
    this._recentText = '';
    this._isNotseen = false;
    this._isSelected = false;
  }

  template() { return `<div class="chat-card" data-action="open-chat"></div>`; }

  setLoading(isLoading) {
    if (isLoading) {
      const loader = new LoaderStyledView();
      this.element.textContent = '';
      this.element.appendChild(loader.render());
      this.children.push(loader);
    }
  }

  setError(error) {
    if (error) {
      this.element.textContent = '';
      const err = new ErrorComponentView({ message: `error loading chat: ${error.message || error}` });
      this.element.appendChild(err.render());
      this.children.push(err);
    }
  }

  setChatData({ contactId, username, recentText, isNotseen, isSelected }) {
    this._loaded = true;
    this._contactId = contactId;
    this._username = username;
    this._recentText = recentText;
    this._isNotseen = isNotseen;
    this._isSelected = isSelected;
    this._renderContent();
  }

  _renderContent() {
    const classes = chatCardStyles(this._isSelected);

    this.element.id = String(this._contactId);
    Object.assign(this.element.style, classes.chatCard);

    const avatar = new UserAvatarPhotoView({ userId: this._contactId, size: '2.5rem' });
    this.element.appendChild(avatar.render());
    this.children.push(avatar);

    const detailsBox = document.createElement('div');
    Object.assign(detailsBox.style, classes.chatDetails);

    const usernameEl = document.createElement('p');
    usernameEl.style.cssText = 'margin:0;padding:0;line-height:1rem;font-size:0.875rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500;';
    usernameEl.textContent = this._username;
    detailsBox.appendChild(usernameEl);

    const recentTextEl = document.createElement('p');
    recentTextEl.style.cssText = 'margin:0;padding:0;line-height:1rem;font-size:0.75rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:400;';
    if (this._isNotseen) recentTextEl.style.fontWeight = '500';
    recentTextEl.textContent = this._recentText;
    detailsBox.appendChild(recentTextEl);

    this.element.appendChild(detailsBox);
  }

  bindEvents() {
    const tracker = createDelegationTracker(this.element, {
      'open-chat': () => this.presenter.onOpenChat(this.props.chat.id),
    });
    tracker.attach();
    this.autoDispose(() => tracker.detach());
  }
}

export function ChatCard(props) {
  const instance = new ChatCardView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default ChatCard;
