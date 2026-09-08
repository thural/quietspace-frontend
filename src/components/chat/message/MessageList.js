import { BaseView } from '@/core/BaseView';
import { VirtualListView } from '@/components/shared/VirtualList.js';
import { StringUtils } from '@/modules/utils';

const messageListStyles = { display: 'flex', padding: '0 4%', gridRow: '1/2', overflow: 'auto', flexDirection: 'column-reverse' };

function getAppliedStyle(senderId, signedUserId) {
  return (senderId !== signedUserId)
    ? { marginRight: 'auto', borderRadius: '1.25rem 1.25rem 1.25rem 0rem' }
    : { marginLeft: 'auto', color: 'white', borderColor: 'blue', backgroundColor: '#3c3cff', borderRadius: '1rem 1rem 0rem 1rem' };
}

function isMediaPost(message) {
  return message.text && message.text.startsWith('##MP##');
}

function renderMediaPost(message, appliedStyle) {
  const postId = StringUtils.extractId(message.text);
  const postCard = document.createElement('div');
  postCard.style.cssText = 'max-width:200px;position:relative;border:#a1a1a1 solid 1px;margin:.3rem 0;display:flex;padding:0.8rem;cursor:pointer;flex-flow:column nowrap;border-radius:1rem;justify-items:center;background-color:#333333;box-shadow:0px 0px 16px -16px;';
  Object.assign(postCard.style, appliedStyle);
  postCard.textContent = `Post: ${postId}`;
  return postCard;
}

const MESSAGE_RENDERERS = [
  {
    test: isMediaPost,
    render: (msg, style) => {
      const el = renderMediaPost(msg, style);
      return {
        mount: (container) => { container.appendChild(el); },
        destroy: () => {},
      };
    },
  },
  {
    test: () => true,
    render: (msg, style, createMessageBox) => {
      const child = createMessageBox({ message: msg, style });
      return {
        mount: (container) => child.mount(container),
        destroy: () => child.destroy(),
      };
    },
  },
];

export class MessageListView extends BaseView {
  constructor({ items = [], signedUserId, hasNextPage = false, isFetchingNextPage = false, fetchNextPage = null, itemHeight = 60, createMessageBox = null } = {}) {
    super({ items, signedUserId, hasNextPage, isFetchingNextPage, fetchNextPage, itemHeight, createMessageBox });
    this._virtualList = null;
  }

  template() { return `<div class="message-list"></div>`; }

  mountChildren() {
    Object.assign(this.element.style, messageListStyles);

    this._virtualList = new VirtualListView({
      items: this.props.items || [],
      itemHeight: this.props.itemHeight,
      renderItem: (message) => {
        const appliedStyle = getAppliedStyle(message.senderId, this.props.signedUserId);
        const renderer = MESSAGE_RENDERERS.find(r => r.test(message));
        return renderer.render(message, appliedStyle, this.props.createMessageBox);
      },
      hasNextPage: this.props.hasNextPage,
      isFetchingNextPage: this.props.isFetchingNextPage,
      fetchNextPage: this.props.fetchNextPage,
      scrollThreshold: 5,
      bufferSize: 10,
    });

    this.element.appendChild(this._virtualList.render());
    this.children.push(this._virtualList);
  }
}

export function MessagesList(props) {
  const instance = new MessageListView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default MessagesList;
