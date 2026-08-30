import { BaseView } from '@/core/BaseView';
import { InfinateScrollContainerView } from '@/components/shared/InfinateScrollContainer.js';
import { MessageBoxView } from './MessageBox.js';
import { extractId } from '@/utils/stringUtils.js';

const messageListStyles = { display: 'flex', padding: '0 4%', gridRow: '1/2', overflow: 'auto', flexDirection: 'column-reverse' };

function getAppliedStyle(senderId, signedUserId) {
  return (senderId !== signedUserId)
    ? { marginRight: 'auto', borderRadius: '1.25rem 1.25rem 1.25rem 0rem' }
    : { marginLeft: 'auto', color: 'white', borderColor: 'blue', backgroundColor: '#3c3cff', borderRadius: '1rem 1rem 0rem 1rem' };
}

export class MessageListView extends BaseView {
  constructor({ messages = [], signedUserId, isFetchingNextPage = false, hasNextPage = false, fetchNextPage = null } = {}) {
    super({ messages, signedUserId, isFetchingNextPage, hasNextPage, fetchNextPage });
  }

  template() { return `<div class="message-list"></div>`; }

  mountChildren() {
    Object.assign(this.element.style, messageListStyles);

    const messageEls = [];
    this.props.messages.forEach((message) => {
      const appliedStyle = getAppliedStyle(message.senderId, this.props.signedUserId);
      if (message.text && message.text.startsWith('##MP##')) {
        const postId = extractId(message.text);
        const postCard = document.createElement('div');
        postCard.style.cssText = 'max-width:200px;position:relative;border:#a1a1a1 solid 1px;margin:.3rem 0;display:flex;padding:0.8rem;cursor:pointer;flex-flow:column nowrap;border-radius:1rem;justify-items:center;background-color:#333333;box-shadow:0px 0px 16px -16px;';
        Object.assign(postCard.style, appliedStyle);
        postCard.textContent = `Post: ${postId}`;
        messageEls.push(postCard);
      } else {
        const msg = new MessageBoxView({ message, style: appliedStyle });
        const wrapper = document.createElement('div');
        wrapper.appendChild(msg.render());
        this.children.push(msg);
        messageEls.push(wrapper);
      }
    });

    const scroll = new InfinateScrollContainerView({
      isFetchingNextPage: this.props.isFetchingNextPage,
      hasNextPage: this.props.hasNextPage,
      fetchNextPage: this.props.fetchNextPage,
      children: messageEls,
    });
    this.element.appendChild(scroll.render());
    this.children.push(scroll);
  }
}

export function MessagesList(props) {
  const instance = new MessageListView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default MessagesList;
