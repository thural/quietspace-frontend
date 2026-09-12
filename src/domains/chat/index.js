import { ChatService } from './services/ChatService.js';
import { ChatMessagingService } from './services/ChatMessagingService.js';
import { ChatQueryService } from './services/ChatQueryService.js';
import { MessageService } from './services/MessageService.js';
import { StompService } from './services/StompService.js';

export { ChatService };
export { ChatMessagingService };
export { ChatQueryService };
export { MessageService };
export { StompService };

export async function registerChatServices(registry) {
  registry.register('chat', new ChatService());
  registry.register('chatMessaging', new ChatMessagingService());
  registry.register('chatQuery', new ChatQueryService());
  registry.register('message', new MessageService());
  registry.register('stomp', new StompService());
}