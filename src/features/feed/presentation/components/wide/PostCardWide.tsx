import * as React from 'react';
import { useFeed } from '../../../application/hooks/useFeed';
import { PostCard } from '../../../../../shared/ui/components/social';
import type { IPostCardProps } from '../../../../../shared/ui/components/social';
import { IPostCardWide } from '../../interfaces/componentInterfaces';

/**
 * Props for PostCardWide component.
 * 
 * @interface PostCardWideProps
 * @extends IPostCardWide
 */
interface PostCardWideProps extends IPostCardWide {
  // Additional props can be added here if needed
}

/**
 * PostCardWide component.
 * 
 * This component provides a wide-optimized post card with enhanced layout for larger screens
 * and desktop displays. It implements the IPostCardWide interface for consistent
 * behavior across the application. The component handles wide-specific interactions
 * and provides proper media preview and author information display.
 * 
 * @param {PostCardWideProps} props - The component props.
 * @returns {JSX.Element} - The rendered PostCardWide component.
 */
const PostCardWide: React.FC<PostCardWideProps> = ({
  post,
  variant = 'full',
  onClick,
  onLike,
  onComment,
  onShare,
  showAuthor = true,
  showMedia = true,
  className
}) => {
  const { likePost, commentPost } = useFeed();

  const handleLike = () => {
    if (onLike) {
      onLike(post.id);
    } else {
      likePost(post.id);
    }
  };

  const handleComment = () => {
    if (onComment) {
      onComment(post.id);
    } else {
      commentPost(post.id, 'Mock comment');
    }
  };

  const handleShare = () => {
    if (onShare) {
      onShare(post.id);
    } else {
      console.log(`Sharing post: ${post.id}`);
    }
  };

  const handlePostClick = () => {
    if (onClick) {
      onClick(post.id);
    } else {
      console.log(`Post clicked: ${post.id}`);
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    if (diff < 60000) return 'just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    return `${Math.floor(diff / 3600000)}h ago`;
  };

  // Map wide variant to compatible PostCard variant
  const mappedVariant = variant === 'magazine' ? 'detailed' : 'detailed';

  // Convert post data to PostCard props
  const postCardProps: IPostCardProps = {
    title: post.title || 'Untitled Post',
    content: post.content,
    author: showAuthor ? post.author : { name: 'Anonymous' },
    timestamp: formatTime(post.createdAt),
    metadata: {
      likes: post.likes,
      comments: post.comments,
      shares: post.shares || 0,
    },
    variant: mappedVariant, // Wide layout variant
    onClick: handlePostClick,
    actions: (
      <>
        <button
          onClick={handleLike}
          style={{
            padding: '0.5rem 1rem',
            marginRight: '0.75rem',
            fontSize: '1rem',
            borderRadius: '0.375rem',
            border: '1px solid #e2e8f0',
            background: '#f8fafc',
            cursor: 'pointer'
          }}
        >
          ❤️ {post.likes}
        </button>
        <button
          onClick={handleComment}
          style={{
            padding: '0.5rem 1rem',
            marginRight: '0.75rem',
            fontSize: '1rem',
            borderRadius: '0.375rem',
            border: '1px solid #e2e8f0',
            background: '#f8fafc',
            cursor: 'pointer'
          }}
        >
          💬 {post.comments}
        </button>
        <button
          onClick={handleShare}
          style={{
            padding: '0.5rem 1rem',
            fontSize: '1rem',
            borderRadius: '0.375rem',
            border: '1px solid #e2e8f0',
            background: '#f8fafc',
            cursor: 'pointer'
          }}
        >
          🔄 Share
        </button>
      </>
    ),
  };

  // Add media preview if available and enabled
  const mediaPreview = showMedia && post.media && post.media.length > 0 ? (
    <div style={{ marginTop: '1rem', marginBottom: '1rem' }}>
      {post.media.slice(0, 3).map((media, index) => (
        <div key={index} style={{ marginBottom: '0.5rem' }}>
          {media.type === 'image' && (
            <img
              src={media.url}
              alt={media.alt || 'Post image'}
              style={{
                width: '100%',
                maxHeight: '300px',
                objectFit: 'cover',
                borderRadius: '0.5rem'
              }}
            />
          )}
          {media.type === 'video' && (
            <video
              src={media.url}
              style={{
                width: '100%',
                maxHeight: '300px',
                borderRadius: '0.5rem'
              }}
              controls
            />
          )}
        </div>
      ))}
    </div>
  ) : null;

  return (
    <div className={className} style={{ marginBottom: '1.5rem' }}>
      <PostCard {...postCardProps} />
      {mediaPreview}
    </div>
  );
};

export { PostCardWide };
