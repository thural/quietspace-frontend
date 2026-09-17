import { EVENT, on } from '@/core/EventBus';
import { useNotificationStore } from '@/domains/notification/stores/useNotificationStore.js';

export class DLQNotificationService {
  #unsubscriber = null;
  #initialized = false;

  init() {
    if (this.#initialized) return;
    
    this.#unsubscriber = on(EVENT.system.DLQ_ENTRY_ADDED, ({ detail }) => {
      this.#handleDLQEntry(detail);
    });
    
    this.#initialized = true;
  }

  destroy() {
    this.#unsubscriber?.();
    this.#unsubscriber = null;
    this.#initialized = false;
  }

  #handleDLQEntry(entry) {
    // Add DLQ entry as a system notification
    const notification = {
      id: `dlq-${entry.mutationId || Date.now()}`,
      type: 'dlq_entry',
      title: 'Mutation Failed Permanently',
      body: entry.message || 'A background operation failed and was moved to the dead-letter queue.',
      data: {
        mutationId: entry.mutationId,
        type: entry.type,
        status: entry.status,
        domainName: entry.domainName,
        code: entry.code,
      },
      read: false,
      timestamp: entry.timestamp || Date.now(),
      isSystem: true,
    };

    useNotificationStore.getState().signals.addNotification(notification);
    
    // Also log for debugging
    console.warn('[DLQNotificationService] Dead-letter queue entry:', entry);
  }

  getDLQEntries() {
    const notifications = useNotificationStore.getState().notifications;
    return notifications.filter(n => n.type === 'dlq_entry');
  }

  clearDLQEntries() {
    const state = useNotificationStore.getState();
    const filtered = state.notifications.filter(n => n.type !== 'dlq_entry');
    state.signals.setNotifications(filtered);
  }
}

export const dlqNotificationService = new DLQNotificationService();

export function createMockDLQNotificationService(overrides = {}) {
  return {
    init: () => {},
    destroy: () => {},
    getDLQEntries: () => [],
    clearDLQEntries: () => {},
    ...overrides,
  };
}