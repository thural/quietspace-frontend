import * as React from 'react';
import { PostCardWide } from './PostCardWide';
import { useFeed } from '../../../application/hooks/useFeed';
import { IWideFeedList } from '../../interfaces/componentInterfaces';
import {
  WideFeedContainer,
  WideFeedHeader,
  WideFeedContent,
  WideFeedActions,
  WideLoading,
  WideEmpty
} from './styles/WideFeedList.styles';

/**
 * Props for WideFeedList component.
 * 
 * @interface WideFeedListProps
 * @extends IWideFeedList
 */
interface WideFeedListProps extends IWideFeedList {
  // Additional props can be added here if needed
}

/**
 * WideFeedList component.
 * 
 * This component provides a wide-optimized feed list with enhanced layout for larger screens
 * and desktop displays. It implements the IWideFeedList interface for consistent
 * behavior across the application. The component handles wide-specific interactions
 * and provides proper grid/masonry layout options for optimal space utilization.
 * 
 * @param {WideFeedListProps} props - The component props.
 * @returns {JSX.Element} - The rendered WideFeedList component.
 */
const WideFeedList: React.FC<WideFeedListProps> = ({
  posts,
  isLoading = false,
  onRefresh,
  onLoadMore,
  layout = 'grid',
  columns = 3,
  className
}) => {
  const { posts: feedPosts, loading: feedLoading, error, refreshFeed, loadPosts } = useFeed();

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
    console.log('Opening wide post creation...');
    // In real app, this would open wide-optimized post form
  };

  const handleFilter = (filter: string) => {
    console.log(`Filtering posts by: ${filter}`);
    // In real app, this would apply feed filters
  };

  // Use provided posts or feed posts from hook
  const displayPosts = posts || feedPosts;
  const displayLoading = isLoading || feedLoading;

  // Determine grid layout based on columns
  const gridStyle = layout === 'grid' ? {
    display: 'grid',
    gridTemplateColumns: `repeat(${columns}, 1fr)`,
    gap: '1.5rem',
    padding: '1rem'
  } : layout === 'masonry' ? {
    columnCount: columns,
    columnGap: '1.5rem',
    padding: '1rem'
  } : {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '1.5rem',
    padding: '1rem'
  };

  return (
    <WideFeedContainer className={className}>
      <WideFeedHeader>
        <h1>Wide Feed</h1>
        <WideFeedActions>
          <button
            onClick={handleRefresh}
            disabled={displayLoading}
            style={{
              padding: '0.5rem 1rem',
              marginRight: '0.75rem',
              fontSize: '1rem',
              borderRadius: '0.375rem',
              border: '1px solid #e2e8f0',
              background: '#f8fafc',
              cursor: displayLoading ? 'not-allowed' : 'pointer'
            }}
          >
            {displayLoading ? 'Refreshing...' : '🔄 Refresh Feed'}
          </button>
          <button
            onClick={handleCreatePost}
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
            ✏️ Create Post
          </button>
          <select
            onChange={(e) => handleFilter(e.target.value)}
            style={{
              padding: '0.5rem 1rem',
              fontSize: '1rem',
              borderRadius: '0.375rem',
              border: '1px solid #e2e8f0',
              background: '#f8fafc'
            }}
          >
            <option value="">All Posts</option>
            <option value="recent">Recent</option>
            <option value="popular">Popular</option>
            <option value="following">Following</option>
          </select>
        </WideFeedActions>
      </WideFeedHeader>

      <WideFeedContent>
        {displayLoading && (!displayPosts || displayPosts.length === 0) ? (
          <WideLoading>
            <div className="spinner"></div>
            <p>Loading wide feed...</p>
          </WideLoading>
        ) : error ? (
          <WideEmpty>
            <h2>❌ Error Loading Feed</h2>
            <p>{error}</p>
            <button onClick={handleRefresh}>Try Again</button>
          </WideEmpty>
        ) : displayPosts && displayPosts.length === 0 ? (
          <WideEmpty>
            <h2>No Posts Yet</h2>
            <p>Be first to share something with the community!</p>
            <p>The wide layout provides optimal space for content creation and interaction.</p>
            <button onClick={handleCreatePost}>Create Post</button>
          </WideEmpty>
        ) : (
          <div style={gridStyle}>
            {displayPosts.map(post => (
              <PostCardWide
                key={post.id}
                post={post as any}
                variant={layout === 'magazine' ? 'magazine' : 'full'}
              />
            ))}
          </div>
        )}
      </WideFeedContent>

      {/* Load More Button */}
      {onLoadMore && !displayLoading && displayPosts && displayPosts.length > 0 && (
        <div style={{
          padding: '1rem',
          textAlign: 'center',
          borderTop: '1px solid #e2e8f0'
        }}>
          <button
            onClick={handleLoadMore}
            style={{
              padding: '0.75rem 2rem',
              fontSize: '1rem',
              borderRadius: '0.375rem',
              border: '1px solid #e2e8f0',
              background: '#f8fafc',
              cursor: 'pointer'
            }}
          >
            Load More Posts
          </button>
        </div>
      )}
    </WideFeedContainer>
  );
};

export { WideFeedList };
