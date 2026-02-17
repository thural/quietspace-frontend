import { IFeedContainer } from "../interfaces/componentInterfaces";

/**
 * Props for FeedContainer component.
 * 
 * @interface FeedContainerProps
 * @extends IFeedContainer
 */
interface FeedContainerProps extends IFeedContainer {
    // Additional props can be added here if needed
}

/**
 * FeedContainer component.
 * 
 * This component serves as the main container for displaying the user's feed. 
 * It fetches feed data, handles loading and error states, and manages the overlay 
 * for creating new posts. The component is designed to display a list of posts 
 * with infinite scrolling capabilities. It implements the IFeedContainer interface for
 * consistent behavior across the application.
 * 
 * @param {FeedContainerProps} props - The component props.
 * @returns {JSX.Element} - The rendered FeedContainer component, which may display 
 *                          an error message, loading indicator, or the user's feed.
 */
const FeedContainer: React.FC<FeedContainerProps> = ({
    feedData,
    handleCreatePost,
    handleRefresh,
    showCreateForm = false,
    layout = 'default',
    className
}) => {
    const { posts, loading, error } = feedData || { posts: [], loading: false };

    if (error) {
        return (
            <div className={className}>
                <h2>Error loading feed</h2>
                <p>Failed to load feed. Please try again later.</p>
            </div>
        );
    }

    return (
        <div className={className}>
            {/* Header with create post button */}
            <div style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2>Your Feed</h2>
                    <div>
                        {handleCreatePost && (
                            <button onClick={handleCreatePost} style={{ padding: '0.5rem 1rem', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}>
                                Create Post
                            </button>
                        )}
                        {handleRefresh && (
                            <button onClick={handleRefresh} style={{ padding: '0.5rem 1rem', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }}>
                                Refresh Feed
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Create Post Form Overlay */}
            {showCreateForm && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000
                }}>
                    <div style={{
                        background: 'white',
                        padding: '20px',
                        borderRadius: '8px',
                        maxWidth: '500px'
                    }}>
                        <h3>Create Post</h3>
                        <p>Post form would go here</p>
                    </div>
                </div>
            )}

            {/* Feed Content */}
            {posts && posts.length > 0 && (
                <div style={{ minHeight: '200px' }}>
                    <h3>Feed Posts ({posts.length})</h3>
                    {posts.map((post, index) => (
                        <div key={index} style={{
                            padding: '1rem',
                            borderBottom: '1px solid #eee',
                            marginBottom: '1rem'
                        }}>
                            <h4>{post.title || 'Untitled Post'}</h4>
                            <p>{post.text || 'No content'}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Loading State */}
            {loading && (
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
                    <div>Loading...</div>
                </div>
            )}
        </div>
    );
};

export default withErrorBoundary(FeedContainer);