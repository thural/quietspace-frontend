import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { PollBoxView } from './Poll.js';
import { PollPresenter } from './PollPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';

const services = ServiceRegistry.getAll();

export const PollFactory = createViewPresenterFactory(
  PollBoxView,
  PollPresenter,
  { poll: services.poll }
);
export default PollFactory;
