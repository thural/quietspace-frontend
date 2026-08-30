import { BaseView } from '@/core/BaseView';
import { UserCardView } from '@/components/shared/UserCard.js';
import { useNotificationStore } from '@/services/store/zustand.js';

export class NotificationCardView extends BaseView {
  constructor({ notification, onClick = null, text = '', children = [] } = {}) {
    super({ notification, onClick, text, children });
    this._observer = null;
    this._seenHandled = false;
  }

  template() { return `<div class="notification-card" style="display:flex;align-items:center;width:100%;border-bottom:.1rem solid #e9ecef;padding:0.5rem 0;"></div>`; }

  mountChildren() {
    const { notification, onClick, text, children } = this.props;
    const { id, actorId } = notification;
    const { clientMethods } = useNotificationStore.getState();
    const { isClientConnected, setNotificationSeen } = clientMethods;

    const textEl = document.createElement('p');
    textEl.style.cssText = 'margin:0;font-size:1rem;display:-webkit-box;-webkit-line-clamp:5;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word;';
    textEl.textContent = text;
    textEl.className = 'message';

    const userCard = new UserCardView({ userId: actorId, children: [textEl] });
    this.element.appendChild(userCard.render());
    this.children.push(userCard);

    const childArray = Array.isArray(children) ? children : [children];
    childArray.forEach(child => {
      if (child instanceof HTMLElement) this.element.appendChild(child);
    });

    if (onClick) {
      this.element.addEventListener('click', onClick);
    }

    this._observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !this._seenHandled) {
        this._seenHandled = true;
        if (isClientConnected && !notification.isSeen) {
          setNotificationSeen(id);
        }
      }
    });
    this._observer.observe(this.element);
  }

  destroy() {
    this._observer?.disconnect();
    super.destroy();
  }
}

export function NotificationCard(props) {
  const instance = new NotificationCardView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default NotificationCard;
