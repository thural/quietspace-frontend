import { ChatService, chatService } from './services/ChatService.js';
import { ChatMessagingService, chatMessagingService } from './services/ChatMessagingService.js';
import { ChatQueryService, chatQueryService } from './services/ChatQueryService.js';
import { MessageService, messageService } from './services/MessageService.js';

export { ChatService, chatService };
export { ChatMessagingService, chatMessagingService };
export { ChatQueryService, chatQueryService };
export { MessageService, messageService };

export function registerChatServices(registry) {
  registry.register('chat', chatService);
  registry.register('chatMessaging', chatMessagingService);
  registry.register('chatQuery', chatQueryService);
  registry.register('message', messageService);
}
