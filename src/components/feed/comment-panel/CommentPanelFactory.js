import { CommentPanelView } from './CommentPanel';
import { CommentPanelPresenter } from './CommentPanelPresenter';
import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { getComments as useGetComments } from '@/services/data/useCommentData';
import { ErrorComponentFactory } from '@/components/shared/errors/ErrorComponentFactory.js';
import { LoaderStyledFactory } from '@/components/shared/LoaderStyledFactory.js';
import { CommentFactory } from '@/components/feed/comment-item/CommentFactory.js';
import { CommentReplyFactory } from '@/components/feed/comment-reply/CommentReplyFactory.js';

const baseFactory = createViewPresenterFactory(
  CommentPanelView,
  CommentPanelPresenter,
  { comments: useGetComments }
);

export const createCommentPanelFactory = (props) => baseFactory({
  ...props,
  createErrorComponent: ErrorComponentFactory,
  createLoaderStyled: LoaderStyledFactory,
  createCommentBox: CommentFactory,
  createCommentReply: CommentReplyFactory,
});

export default createCommentPanelFactory;
