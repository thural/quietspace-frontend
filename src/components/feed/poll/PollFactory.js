import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { PollBoxView } from './Poll.js';
import { PollPresenter } from './PollPresenter';
import { pollService } from '@/services/hook/feed/pollService';

export const PollFactory = createViewPresenterFactory(
  PollBoxView,
  PollPresenter,
  { poll: pollService }
);
export default PollFactory;
