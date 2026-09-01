import { h } from '@/core/jsx-runtime.js';

/**
 * CommentPanelView - Pure JSX-based comment panel component
 * 
 * Dumb layout blueprinter that:
 * - Executes exactly once per instantiation
 * - Returns dual-key interface: { el: RootDOMNode, nodes: {...Pointers} }
 * - Contains ZERO state logic, ZERO side effects
 * 
 * The Presenter owns all business logic, state, and EventBus subscriptions.
 * Surgical DOM updates are pushed directly to view.nodes.* pointers.
 */
export function CommentPanelView(props) {
  const nodes = {};

  const el = (
    <div class="comment-panel">
      {/* Error state */}
      {props._error && (
        <div class="error-message">
          could not load comments
        </div>
      )}

      {/* Loading state */}
      {!props._comments && (
        <div class="loader">
          <span class="spinner" ref={(node) => { nodes.spinner = node; }} />
          <span class="loading-text">Loading comments...</span>
        </div>
      )}

      {/* Empty state - no comments */}
      {props._comments && props._comments.data?.page?.totalElements === 0 && (
        <div class="no-comments">
          <span>No comments yet</span>
        </div>
      )}

      {/* Comments list */}
      {props._comments && props._comments.data?.page?.totalElements > 0 && (
        <div class="comments-list">
          {props._comments.data?.page?.content?.map((comment, index) => (
            <div key={comment.id} class="comment-item" ref={(node) => { nodes[`comment_${index}`] = node; }}>
              <div class="comment-author">{comment.author}</div>
              <div class="comment-text">{comment.text}</div>
              <div class="comment-meta">
                <span>{comment.likesCount || 0} ❤️</span>
                <span>{comment.createdAt || ''}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add comment form */}
      <div class="add-comment">
        <textarea placeholder="Add a comment..." />
        <button>Post</button>
      </div>
    </div>
  );

  return { el, nodes };
}

export default CommentPanelView;