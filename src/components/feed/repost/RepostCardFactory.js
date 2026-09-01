import { ViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { RepostCardView } from './RepostCard.js';
import { RepostCardPresenter } from './RepostCardPresenter';

export const RepostCardFactory = ViewPresenterFactory(RepostCardView, RepostCardPresenter);
export default RepostCardFactory;
