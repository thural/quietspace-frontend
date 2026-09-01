import { BasePresenter } from '@/core/BasePresenter';
import { getSignedUserElseThrow } from '@/api/queries/useUserQueryCache.js';
import { emit, EVENT } from '@/core/EventBus';
import { processRecentText } from '@/utils/stringUtils.js';

export class ChatCardPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      user: null,
      contactId: null,
      username: '',
      recentText: '',
      isNotseen: false,
      isSelected: false,
      isLoading: true,
    };
  }

  onInit(props) {
    try {
      const user = getSignedUserElseThrow();
      const contactId = props.chat.userIds.find(userId => userId !== user.id);
      const username = props.chat.members.find(member => member.id !== user.id)?.username || '';
      const recentText = processRecentText(props.chat.recentMessage ? props.chat.recentMessage.text : 'chat is empty');
      const isNotseen = !props.chat?.recentMessage?.isSeen && props.chat?.recentMessage?.senderId !== user.id;
      const isSelected = window.location.pathname.endsWith(`/${props.chat.id}`);

      this.setState({
        user, contactId, username, recentText, isNotseen, isSelected,
        isLoading: false,
      });
    } catch (error) {
      this.setState({ isLoading: false, error });
    }
  }

  onStateChange(_prevState, nextState) {
    this.view.setLoading(nextState.isLoading);
    if (!nextState.isLoading) {
      this.view.setChatData({
        contactId: nextState.contactId,
        username: nextState.username,
        recentText: nextState.recentText,
        isNotseen: nextState.isNotseen,
        isSelected: nextState.isSelected,
      });
    }
  }

  onOpenChat(chatId) {
    window.history.pushState({}, '', `/chat/${chatId}`);
    emit(EVENT.ROUTE_NAVIGATE, `/chat/${chatId}`);
  }
}

export default ChatCardPresenter;
