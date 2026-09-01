import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { PollBoxView } from './Poll.js';
import { PollPresenter } from './PollPresenter';

export const PollFactory = ViewPresenterFactory(PollBoxView, PollPresenter);
export default PollFactory;
