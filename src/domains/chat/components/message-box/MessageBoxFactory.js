import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { MessageBoxView } from './MessageBox.js';
import { MessageBoxPresenter } from './MessageBoxPresenter';
import { ServiceRegistry } from '@/core/ServiceRegistry';

const services = ServiceRegistry.getAll();

export const MessageBoxFactory = createViewPresenterFactory(
  MessageBoxView,
  MessageBoxPresenter,
  { message: services.message }
);
export default MessageBoxFactory;
