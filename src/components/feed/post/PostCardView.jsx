import { h } from '@/core/jsx-runtime.js';

/**
 * PostCardView - Pure JSX-based view component
 * 
 * Dumb layout blueprinter that:
 * - Executes exactly once per instantiation
 * - Returns dual-key interface: { el: RootDOMNode, nodes: {...Pointers} }
 * - Contains ZERO state logic, ZERO side effects
 * 
 * The Presenter owns all business logic, state, and EventBus subscriptions.
 * Surgical DOM updates are pushed directly to view.nodes.* pointers.
 */
export function PostCardView(props) {
  const nodes = {};

  const el = (
    <article class="post-card" data-post-id={props.post?.id} data-action="post-card">
      <div class="post-header-wrapper">
        <div class="post-header flex items-center gap-3">
          <span class="author-avatar" ref={(node) => { nodes.authorAvatar = node; }}>
            {props.post?.author?.username?.[0] || '?'}
          </span>
          <span class="author-username" ref={(node) => { nodes.authorUsername = node; }}>
            {props.post?.author?.username || 'Unknown'}
          </span>
          <span class="post-time">{props.post?.createdAt || ''}</span>
        </div>
        
        <button 
          class="post-menu-btn"
          ref={(node) => { nodes.menuBtn = node; }}
          onClick={(e) => { e.stopPropagation(); props.onMenuClick?.(); }}
          hidden={props.isMenuHidden || false}
        >
          ⋮
        </button>
      </div>

      <div class="post-content">
        <p class="post-text" ref={(node) => { nodes.postText = node; }}>
          {props.post?.text || ''}
        </p>
        
        <div class="post-photo" ref={(node) => { nodes.photo = node; }} hidden={!props.post?.photo}>
          {props.post?.photo?.url}
        </div>
      </div>

      <div class="post-stats" ref={(node) => { nodes.stats = node; }}>
        <span ref={(node) => { nodes.likeCount = node; }}>
          {props.post?.likesCount || 0}
        </span>
        <span ref={(node) => { nodes.commentCount = node; }}>
          {props.post?.commentCount || 0}
        </span>
      </div>

      <div class="post-interactions">
        <button 
          class={`btn-like ${props.post?.liked ? 'is-liked' : ''}`}
          ref={(node) => { nodes.likeBtn = node; }}
          onClick={(e) => { e.stopPropagation(); props.onLikeClick?.(); }}
        >
          {props.post?.liked ? '❤️' : '🤍'}
        </button>
        
        <button 
          class="btn-comment"
          ref={(node) => { nodes.commentBtn = node; }}
          onClick={(e) => { e.stopPropagation(); props.onCommentClick?.(); }}
        >
          💬
        </button>
        
        <button 
          class="btn-repost"
          ref={(node) => { nodes.repostBtn = node; }}
          onClick={(e) => { e.stopPropagation(); props.onRepostClick?.(); }}
        >
          🔁
        </button>
      </div>

      <div class="post-forms" ref={(node) => { nodes.forms = node; }}>
        <div data-slot="edit-form"></div>
        <div data-slot="comment-form"></div>
        <div data-slot="repost-form"></div>
      </div>
    </article>
  );

  return { el, nodes };
}

export default PostCardView;
