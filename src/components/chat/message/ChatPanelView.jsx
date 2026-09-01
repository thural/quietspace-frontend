import { h } from '@/core/jsx-runtime.js';

/**
 * ChatPanelView - Pure JSX-based chat panel component
 * 
 * Dumb layout blueprinter that:
 * - Executes exactly once per instantiation
 * - Returns dual-key interface: { el: RootDOMNode, nodes: {...Pointers} }
 * - Contains ZERO state logic, ZERO side effects
 * 
 * The Presenter owns all business logic, state, and EventBus subscriptions.
 * Surgical DOM updates are pushed directly to view.nodes.* pointers.
 */
export function ChatPanelView(props) {
  const nodes = {};

  const el = (
    <div class="chat-panel">
      {/* Error state */}
      {props._error && (
        <div class="error-message">
          error loading messages: {props._error.message}
        </div>
      )}

      {/* Loading state */}
      {!props._data && (
        <div class="loader">
          <span class="spinner" ref={(node) => { nodes.spinner = node; }} />
          <span class="loading-text">Loading messages...</span>
        </div>
      )}

      {/* No messages */}
      {!props._data && (
        <div class="no-messages">
          <span>Start a new message</span>
        </div>
      )}

      {/* Messages list */}
      {props._data && props._data.chats?.length > 0 && (
        <div class="messages-list">
          {props._data.chats.map((chat, index) => (
            <div key={chat.id} class="chat-item" ref={(node) => { nodes[`chat_${index}`] = node; }}>
              <div class="chat-header">
                <span class="chat-user">{chat.recipientName || 'User'}</span>
                <span class="chat-time">{chat.lastMessageTime || ''}</span>
              </div>
              <div class="chat-preview">{chat.lastMessage || ''}</div>
            </div>
          ))}
        </div>
      )}

      {/* Input area */}
      <div class="input-area">
        <textarea placeholder="write a message..." ref={(node) => { nodes.input = node; }} />
        <button>Send</button>
      </div>
    </div>
  );

  return { el, nodes };
}

export default ChatPanelView;