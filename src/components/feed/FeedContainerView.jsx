import { h } from '@/core/jsx-runtime.js';

/**
 * FeedContainerView - Pure JSX-based view component
 * 
 * Dumb layout blueprinter that:
 * - Executes exactly once per instantiation
 * - Returns dual-key interface: { el: RootDOMNode, nodes: {...Pointers} }
 * - Contains ZERO state logic, ZERO side effects
 * 
 * The Presenter owns all business logic, state, and EventBus subscriptions.
 * Surgical DOM updates are pushed directly to view.nodes.* pointers.
 */
export function FeedContainerView(props) {
  const nodes = {};

  const el = (
    <div class="feed-container">
      {/* Error state */}
      {props._error && (
        <div class="error-message">
          error loading feed data: {props._error.message}
        </div>
      )}

      {/* Loading state */}
      {!props._data && (
        <div class="loader">
          <span class="spinner" ref={(node) => { nodes.spinner = node; }} />
          <span class="loading-text">Loading feed...</span>
        </div>
      )}

      {/* Error from posts */}
      {props._data && props._data.isError && (
        <div class="error-message">
          {props._data.error?.message || 'Failed to load posts'}
        </div>
      )}

      {/* Content state */}
      {props._data && !props._data.isLoading && props._data.data && (
        <div class="feed-content">
          <div class="toggle-section" ref={(node) => { nodes.toggleSection = node; }}>
            {/* Toggle form section would go here */}
          </div>

          <hr class="divider" ref={(node) => { nodes.divider = node; }} />

          <div class="post-list">
            {props._data.data?.pages?.flatMap(page => page.content)?.map((post, index) => (
              <div key={index} class="post-summary" ref={(node) => { nodes[`post_${index}`] = node; }}>
                <span class="post-author">{post.author}</span>
                <span class="post-title">{post.text?.substring(0, 50) || ''}</span>
                <span class="post-meta">{post.likesCount || 0} ❤️ {post.commentCount || 0} 💬</span>
              </div>
            ))}
          </div>

          <div class="scroll-container" ref={(node) => { nodes.scrollContainer = node; }}>
            <span class="loading-more" ref={(node) => { nodes.loadingMore = node; }}>
              Loading more posts...
            </span>
          </div>
        </div>
      )}
    </div>
  );

  return { el, nodes };
}

export default FeedContainerView;