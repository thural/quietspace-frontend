import { BaseView } from '@/core/BaseView';
import { emit, EVENT } from '@/core/EventBus';

export class NotificationCardView extends BaseView {
  constructor({ notification, onClick = null, text = '', children = [], createUserCard = null } = {}) {
    super({ notification, onClick, text, children, createUserCard });
    this._observer = null;
    this._seenHandled = false;
  }

  template() { return `<div class="notification-card" style="display:flex;align-items:center;width:100%;border-bottom:.1rem solid #e9ecef;padding:0.5rem 0;"></div>`; }

  mountChildren() {
    const { notification, text, children } = this.props;
    const { id, actorId } = notification;

    const textEl = document.createElement('p');
    textEl.style.cssText = 'margin:0;font-size:1rem;display:-webkit-box;-webkit-line-clamp:5;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word;';
    textEl.textContent = text;
    textEl.className = 'message';

    if (this.props.createUserCard) {
      const userCard = this.props.createUserCard({ userId: actorId, children: [textEl] });
      userCard.mount(this.element);
      this.children.push(userCard);
    }

    const childArray = Array.isArray(children) ? children : [children];
    childArray.forEach(child => {
      if (child instanceof HTMLElement) this.element.appendChild(child);
    });

    this._observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !this._seenHandled) {
        this._seenHandled = true;
        if (!notification.isSeen) {
          emit(EVENT.NOTIFICATION_SEEN_REQUESTED, { notificationId: id });
        }
      }
    });
    this._observer.observe(this.element);
    this.autoDispose(() => this._observer?.disconnect());
  }

  bindEvents() {
    if (this.props.onClick) {
      const handler = this.props.onClick;
      this.element.addEventListener('click', handler);
      this.autoDispose(() => this.element.removeEventListener('click', handler));
    }
  }
}

export function NotificationCard(props) {
  const instance = new NotificationCardView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default NotificationCard;
