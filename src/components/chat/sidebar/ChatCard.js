import { BaseView } from '@/core/BaseView';
import { UserAvatarPhotoView } from '@/components/shared/UserAvatarPhoto.js';
import { getSignedUserElseThrow } from '@/api/queries/useUserQueryCache.js';
import { processRecentText } from '@/utils/stringUtils.js';
import { emit, EVENT } from '@/core/EventBus';
import { createDelegationTracker } from '@/core/delegation';

const chatCardStyles = (isSelected) => ({
  chatCard: { display: 'flex', alignItems: 'center', flexFlow: 'row nowrap', justifyItems: 'flex-start', gap: '0.5rem', padding: '0.5rem', backgroundColor: isSelected ? '#f5f5f5' : '#ffffff', borderRadius: '0.5rem 0 0 0.5rem', cursor: 'pointer' },
  chatDetails: { display: 'flex', flexDirection: 'column', gap: '0.25rem' },
});

export class ChatCardView extends BaseView {
  constructor({ chat } = {}) {
    super({ chat });
  }

  template() { return `<div class="chat-card" data-action="open-chat"></div>`; }

  mountChildren() {
    const user = getSignedUserElseThrow();
    const contactId = this.props.chat.userIds.find(userId => userId !== user.id);
    const username = this.props.chat.members.find(member => member.id !== user.id)?.username || '';
    const recentText = processRecentText(this.props.chat.recentMessage ? this.props.chat.recentMessage.text : 'chat is empty');
    const isNotseen = !this.props.chat?.recentMessage?.isSeen && this.props.chat?.recentMessage?.senderId !== user.id;
    const isSelected = window.location.pathname.endsWith(`/${this.props.chat.id}`);
    const classes = chatCardStyles(isSelected);

    this.element.id = String(contactId);
    Object.assign(this.element.style, classes.chatCard);

    const avatar = new UserAvatarPhotoView({ userId: contactId, size: '2.5rem' });
    this.element.appendChild(avatar.render());
    this.children.push(avatar);

    const detailsBox = document.createElement('div');
    Object.assign(detailsBox.style, classes.chatDetails);

    const usernameEl = document.createElement('p');
    usernameEl.style.cssText = 'margin:0;padding:0;line-height:1rem;font-size:0.875rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500;';
    usernameEl.textContent = username;
    detailsBox.appendChild(usernameEl);

    const recentTextEl = document.createElement('p');
    recentTextEl.style.cssText = 'margin:0;padding:0;line-height:1rem;font-size:0.75rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:400;';
    if (isNotseen) recentTextEl.style.fontWeight = '500';
    recentTextEl.textContent = recentText;
    detailsBox.appendChild(recentTextEl);

    this.element.appendChild(detailsBox);
  }

  bindEvents() {
    const tracker = createDelegationTracker(this.element, {
      'open-chat': () => {
        window.history.pushState({}, '', `/chat/${this.props.chat.id}`);
        emit(EVENT.ROUTE_NAVIGATE, `/chat/${this.props.chat.id}`);
      },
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
