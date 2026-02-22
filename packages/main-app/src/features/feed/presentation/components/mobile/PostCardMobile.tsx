import * as React from 'react';
import { useFeed } from '../../../application/hooks/useFeed';
import { PostCard } from '../../../../../shared/ui/components/social';
import type { IPostCardProps } from '../../../../../shared/ui/components/social';
import { IPostCardMobile } from '../../interfaces/componentInterfaces';

/**
 * Props for PostCardMobile component.
 * 
 * @interface PostCardMobileProps
 * @extends IPostCardMobile
 */
interface PostCardMobileProps extends IPostCardMobile {
  // Additional props can be added here if needed
}

/**
 * PostCardMobile component.
 * 
 * This component provides a mobile-optimized post card with touch-friendly interactions
 * and responsive design. It implements the IPostCardMobile interface for consistent
 * behavior across the application. The component handles mobile-specific interactions
 * and provides proper content truncation for mobile displays.
 * 
 * @param {PostCardMobileProps} props - The component props.
 * @returns {JSX.Element} - The rendered PostCardMobile component.
 */
const PostCardMobile: React.FC<PostCardMobileProps> = ({
  post,
  variant = 'compact',
  onClick,
  onLike,
  onComment,
  onShare,
  showFullContent = false,
  maxContentLength = 150,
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

  const truncateContent = (content: string, maxLength: number) => {
    if (showFullContent || content.length <= maxLength) {
      return content;
    }
    return content.substring(0, maxLength).trim() + '...';
  };

  // Map mobile variant to compatible PostCard variant
  const mappedVariant = variant === 'minimal' ? 'compact' : 'compact';

  // Convert post data to PostCard props
  const postCardProps: IPostCardProps = {
    title: post.title || 'Untitled Post',
    content: truncateContent(post.content, maxContentLength),
    author: post.author,
    timestamp: formatTime(post.createdAt),
    metadata: {
      likes: post.likes,
      comments: post.comments,
      shares: post.shares || 0,
    },
    variant: mappedVariant, // Mobile-friendly variant (mapped to compatible type)
    onClick: handlePostClick,
    actions: (
      <>
        <button
          onClick={handleLike}
          style={{
            padding: '0.25rem 0.5rem',
            marginRight: '0.5rem',
            fontSize: '0.875rem',
            borderRadius: '0.25rem',
            border: '1px solid #e2e8f0',
            background: '#f8fafc'
          }}
        >
          ❤️ {post.likes}
        </button>
        <button
          onClick={handleComment}
          style={{
            padding: '0.25rem 0.5rem',
            marginRight: '0.5rem',
            fontSize: '0.875rem',
            borderRadius: '0.25rem',
            border: '1px solid #e2e8f0',
            background: '#f8fafc'
          }}
        >
          💬 {post.comments}
        </button>
        <button
          onClick={handleShare}
          style={{
            padding: '0.25rem 0.5rem',
            fontSize: '0.875rem',
            borderRadius: '0.25rem',
            border: '1px solid #e2e8f0',
            background: '#f8fafc'
          }}
        >
          🔄 Share
        </button>
      </>
    ),
  };

  return (
    <div className={className} style={{ marginBottom: '1rem' }}>
      <PostCard {...postCardProps} />
    </div>
  );
};

export { PostCardMobile };
