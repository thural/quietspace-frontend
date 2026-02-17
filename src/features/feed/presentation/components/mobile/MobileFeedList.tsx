import * as React from 'react';
import { PostCardMobile } from './PostCardMobile';
import { useFeed } from '../../../application/hooks/useFeed';
import { IMobileFeedList } from '../../interfaces/componentInterfaces';
import {
  MobileFeedContainer,
  MobileFeedHeader,
  MobileFeedActions,
  MobileFeedContent,
  MobileLoading,
  MobileEmpty
} from './styles';

/**
 * Props for MobileFeedList component.
 * 
 * @interface MobileFeedListProps
 * @extends IMobileFeedList
 */
interface MobileFeedListProps extends IMobileFeedList {
  // Additional props can be added here if needed
}

/**
 * MobileFeedList component.
 * 
 * This component provides a mobile-optimized feed list with touch-friendly interactions
 * and responsive design. It implements the IMobileFeedList interface for consistent
 * behavior across the application. The component handles loading states, empty states,
 * and provides proper mobile interactions.
 * 
 * @param {MobileFeedListProps} props - The component props.
 * @returns {JSX.Element} - The rendered MobileFeedList component.
 */
const MobileFeedList: React.FC<MobileFeedListProps> = ({
  posts,
  isLoading = false,
  onRefresh,
  onLoadMore,
  showEmpty = false,
  layout = 'default',
  className
}) => {
  const { posts: feedPosts, loading: feedLoading, refreshFeed, loadPosts } = useFeed();

  React.useEffect(() => {
    loadPosts(0);
  }, [loadPosts]);

  const handleRefresh = async () => {
    if (onRefresh) {
      onRefresh();
    } else {
      await refreshFeed();
    }
  };

  const handleLoadMore = () => {
    if (onLoadMore) {
      onLoadMore();
    }
  };

  const handleCreatePost = () => {
    console.log('Opening mobile post creation...');
    // In real app, this would open mobile-optimized post form
  };

  return (
    <MobileFeedContainer className={className}>
      <MobileFeedHeader
        title="Mobile Feed"
        onRefresh={handleRefresh}
      />

      <MobileFeedContent>
        {isLoading || feedLoading ? (
          <MobileLoading>
            <div className="spinner"></div>
            <p>Loading feed...</p>
          </MobileLoading>
        ) : feedPosts && feedPosts.length > 0 ? (
          feedPosts.map((post, index) => (
            <PostCardMobile
              key={post.id}
              post={post}
              layout={layout}
            />
          ))
        ) : showEmpty ? (
          <MobileEmpty>
            <h2>No Posts Yet</h2>
            <p>Be the first to share something with the community!</p>
            <button onClick={handleCreatePost}>Create Post</button>
          </MobileEmpty>
        ) : null}
      </MobileFeedContent>

      <MobileFeedActions>
        {onLoadMore && !isLoading && !feedLoading && feedPosts.length > 0 && (
          <button
            onClick={handleLoadMore}
            className="load-more-btn"
          >
            Load More
          </button>
        )}
        <button onClick={handleCreatePost}>
          ✏️ Create Post
        </button>
      </MobileFeedActions>
    </MobileFeedContainer>
  );
};

export { MobileFeedList };
