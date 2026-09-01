import { ChatPanelView } from './ChatPanelView.jsx';
import { ChatPanelPresenter } from './ChatPanelPresenter.jsx';
import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { feedService } from '@/services/hook/feed/feedService';

/**
 * Factory function to create JSX-based ChatPanel View + Presenter pair.
 * Uses surgical DOM updates via view.nodes.* pointers.
 */
export function createChatPanelJsxFactory() {
  return createViewPresenterFactory(
    ChatPanelView,
    ChatPanelPresenter,
    { feed: feedService }
  );
}

export default createChatPanelJsxFactory;