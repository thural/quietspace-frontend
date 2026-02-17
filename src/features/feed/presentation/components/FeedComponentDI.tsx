import * as React from 'react';
import { DIProvider, Container } from '@core/di';
import { FeedService, useFeedDI } from '../application/hooks/useFeedDI';
import { IFeedComponentDI } from '../interfaces/componentInterfaces';

/**
 * Props for FeedComponentDI component.
 * 
 * @interface FeedComponentDIProps
 * @extends IFeedComponentDI
 */
interface FeedComponentDIProps extends IFeedComponentDI {
  // Additional props can be added here if needed
}

/**
 * DI-enabled Feed Component
 * 
 * This component provides a feed interface with dependency injection support.
 * It implements the IFeedComponentDI interface for consistent behavior across
 * the application. The component handles post loading, fetching, and overlay
 * management with proper state management and user interaction.
 * 
 * @param {FeedComponentDIProps} props - The component props.
 * @returns {JSX.Element} - The rendered FeedComponentDI component.
 */
const FeedComponentDI: React.FC<FeedComponentDIProps> = ({
  feedService,
  posts,
  isLoading = false,
  fetchFeed,
  isOverlayOpen = false,
  toggleOverlay,
  layout = 'default',
  className
}) => {
  const { posts: diPosts, loading: diLoading, fetchMore: diFetchMore, refresh: diRefresh } = useFeedDI();

  const handleFetchFeed = () => {
    if (fetchFeed) {
      fetchFeed();
    } else if (diFetchMore) {
      diFetchMore();
    }
  };

  const handleToggleOverlay = () => {
    if (toggleOverlay) {
      toggleOverlay();
    }
  };

  return (
    <div className={className}>
      <h2>DI-Enabled Feed</h2>
      <button onClick={handleFetchFeed} disabled={isLoading || diLoading}>
        {isLoading || diLoading ? 'Loading...' : 'Fetch Feed'}
      </button>

      <button onClick={handleToggleOverlay}>
        {isOverlayOpen ? 'Close Overlay' : 'Open Overlay'}
      </button>

      {(posts || diPosts) && (
        <div>
          <h3>Posts:</h3>
          <pre>{JSON.stringify(posts || diPosts, null, 2)}</pre>
        </div>
      )}

      {isOverlayOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div style={{
            background: 'white',
            padding: '20px',
            borderRadius: '8px'
          }}>
            <h3>Overlay Content</h3>
            <p>This is managed by DI service!</p>
          </div>
        </div>
      )}
    </div>
  );
};

// Wrapper component with DI provider
const FeedWithDI: React.FC = () => {
  const container = Container.create();
  container.registerSingleton(FeedService);

  return (
    <DIProvider container={container}>
      <FeedComponentDI />
    </DIProvider>
  );
};

export default FeedWithDI;

export { FeedWithDI, FeedComponentDI };
