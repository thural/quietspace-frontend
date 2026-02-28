/**
 * Modal State Service - Business logic for modal stack management
 *
 * Manages modal state, stacking, focus management, and provides
 * centralized control for modal operations across the application.
 *
 * @author QuietSpace UI Library
 * @version 5.0.0 - Service Layer
 */

/**
 * Modal instance interface
 */
export interface IModalInstance {
  /** Unique modal ID */
  id: string;

  /** Modal component reference */
  component: any;

  /** Modal props */
  props: Record<string, any>;

  /** Modal priority (higher numbers = higher priority) */
  priority: number;

  /** Whether modal is persistent (can't be closed by backdrop click) */
  persistent: boolean;

  /** Modal state */
  state: 'opening' | 'open' | 'closing' | 'closed';

  /** Creation timestamp */
  createdAt: number;
}

/**
 * Modal stack event types
 */
export type ModalStackEvent =
  | 'modal-opened'
  | 'modal-closed'
  | 'modal-focused'
  | 'stack-changed';

/**
 * Modal stack listener
 */
export type ModalStackListener = (event: ModalStackEvent, modal?: IModalInstance) => void;

/**
 * Modal State Service
 *
 * Centralized service for managing modal stack, focus, and state
 */
class ModalStateService {
  private modalStack: IModalInstance[] = [];
  private listeners: ModalStackListener[] = [];
  private nextId = 1;

  /**
   * Generate unique modal ID
   */
  private generateId(): string {
    return `modal-${this.nextId++}`;
  }

  /**
   * Add event listener
   */
  addListener(listener: ModalStackListener): () => void {
    this.listeners.push(listener);
    return () => this.removeListener(listener);
  }

  /**
   * Remove event listener
   */
  removeListener(listener: ModalStackListener): void {
    const index = this.listeners.indexOf(listener);
    if (index > -1) {
      this.listeners.splice(index, 1);
    }
  }

  /**
   * Notify listeners of events
   */
  private notifyListeners(event: ModalStackEvent, modal?: IModalInstance): void {
    this.listeners.forEach(listener => {
      try {
        listener(event, modal);
      } catch (error) {
        console.error('Modal stack listener error:', error);
      }
    });
  }

  /**
   * Register a new modal
   */
  registerModal(component: any, props: Record<string, any> = {}): string {
    const modal: IModalInstance = {
      id: this.generateId(),
      component,
      props: { ...props },
      priority: props.priority || 0,
      persistent: props.persistent || false,
      state: 'opening',
      createdAt: Date.now()
    };

    // Sort by priority (higher priority first)
    this.modalStack.push(modal);
    this.modalStack.sort((a, b) => b.priority - a.priority);

    this.notifyListeners('modal-opened', modal);
    this.notifyListeners('stack-changed');

    return modal.id;
  }

  /**
   * Unregister a modal
   */
  unregisterModal(modalId: string): boolean {
    const index = this.modalStack.findIndex(modal => modal.id === modalId);
    if (index === -1) return false;

    const modal = this.modalStack[index];
    modal.state = 'closing';

    // Remove after animation delay
    setTimeout(() => {
      const currentIndex = this.modalStack.findIndex(m => m.id === modalId);
      if (currentIndex > -1) {
        this.modalStack.splice(currentIndex, 1);
        this.notifyListeners('modal-closed', modal);
        this.notifyListeners('stack-changed');
      }
    }, 300); // Match animation duration

    return true;
  }

  /**
   * Get modal by ID
   */
  getModal(modalId: string): IModalInstance | null {
    return this.modalStack.find(modal => modal.id === modalId) || null;
  }

  /**
   * Get all modals
   */
  getAllModals(): IModalInstance[] {
    return [...this.modalStack];
  }

  /**
   * Get top modal (highest priority)
   */
  getTopModal(): IModalInstance | null {
    return this.modalStack.length > 0 ? this.modalStack[0] : null;
  }

  /**
   * Check if modal is topmost
   */
  isTopModal(modalId: string): boolean {
    const topModal = this.getTopModal();
    return topModal ? topModal.id === modalId : false;
  }

  /**
   * Close modal by ID
   */
  closeModal(modalId: string): boolean {
    const modal = this.getModal(modalId);
    if (!modal || modal.persistent) return false;

    return this.unregisterModal(modalId);
  }

  /**
   * Close all modals
   */
  closeAllModals(): void {
    const modalIds = this.modalStack.map(modal => modal.id);
    modalIds.forEach(id => this.closeModal(id));
  }

  /**
   * Close top modal
   */
  closeTopModal(): boolean {
    const topModal = this.getTopModal();
    return topModal ? this.closeModal(topModal.id) : false;
  }

  /**
   * Update modal props
   */
  updateModalProps(modalId: string, props: Record<string, any>): boolean {
    const modal = this.getModal(modalId);
    if (!modal) return false;

    modal.props = { ...modal.props, ...props };
    this.notifyListeners('stack-changed');
    return true;
  }

  /**
   * Focus modal (bring to top)
   */
  focusModal(modalId: string): boolean {
    const modal = this.getModal(modalId);
    if (!modal) return false;

    // Remove from current position
    const index = this.modalStack.findIndex(m => m.id === modalId);
    if (index > -1) {
      this.modalStack.splice(index, 1);
    }

    // Add to beginning (highest priority)
    modal.priority = Math.max(...this.modalStack.map(m => m.priority), 0) + 1;
    this.modalStack.unshift(modal);

    this.notifyListeners('modal-focused', modal);
    this.notifyListeners('stack-changed');

    return true;
  }

  /**
   * Set modal priority
   */
  setModalPriority(modalId: string, priority: number): boolean {
    const modal = this.getModal(modalId);
    if (!modal) return false;

    modal.priority = priority;
    this.modalStack.sort((a, b) => b.priority - a.priority);

    this.notifyListeners('stack-changed');
    return true;
  }

  /**
   * Get modal count
   */
  getModalCount(): number {
    return this.modalStack.length;
  }

  /**
   * Check if any modals are open
   */
  hasOpenModals(): boolean {
    return this.modalStack.length > 0;
  }

  /**
   * Check if specific modal is open
   */
  isModalOpen(modalId: string): boolean {
    return this.modalStack.some(modal => modal.id === modalId);
  }

  /**
   * Get modal stack as array of IDs
   */
  getModalStackIds(): string[] {
    return this.modalStack.map(modal => modal.id);
  }

  /**
   * Create modal instance with default props
   */
  createModalInstance(
    component: any,
    props: Record<string, any> = {}
  ): Omit<IModalInstance, 'id' | 'state' | 'createdAt'> {
    return {
      component,
      props: {
        open: true,
        ...props
      },
      priority: props.priority || 0,
      persistent: props.persistent || false
    };
  }

  /**
   * Handle escape key for modal closing
   */
  handleEscapeKey(): boolean {
    const topModal = this.getTopModal();
    if (topModal && !topModal.persistent) {
      return this.closeModal(topModal.id);
    }
    return false;
  }

  /**
   * Handle backdrop click for modal closing
   */
  handleBackdropClick(modalId: string): boolean {
    const modal = this.getModal(modalId);
    if (modal && !modal.persistent && this.isTopModal(modalId)) {
      return this.closeModal(modalId);
    }
    return false;
  }

  /**
   * Get modal z-index based on position in stack
   */
  getModalZIndex(modalId: string, baseZIndex = 1000): number {
    const index = this.modalStack.findIndex(modal => modal.id === modalId);
    return index === -1 ? baseZIndex : baseZIndex + index * 10;
  }

  /**
   * Cleanup closed modals
   */
  cleanupClosedModals(): void {
    this.modalStack = this.modalStack.filter(modal => modal.state !== 'closed');
    this.notifyListeners('stack-changed');
  }

  /**
   * Get stack statistics
   */
  getStackStats(): {
    total: number;
    opening: number;
    open: number;
    closing: number;
    priorities: number[];
  } {
    const stats = {
      total: this.modalStack.length,
      opening: 0,
      open: 0,
      closing: 0,
      priorities: [] as number[]
    };

    this.modalStack.forEach(modal => {
      stats.priorities.push(modal.priority);
      switch (modal.state) {
        case 'opening':
          stats.opening++;
          break;
        case 'open':
          stats.open++;
          break;
        case 'closing':
          stats.closing++;
          break;
      }
    });

    return stats;
  }
}

// Export singleton instance
const modalStateService = new ModalStateService();

export default modalStateService;
export { ModalStateService };
