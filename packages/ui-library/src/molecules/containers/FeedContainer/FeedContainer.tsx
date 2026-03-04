import React, { PureComponent, ReactNode } from 'react';
import { IFeedContainerProps } from './interfaces/FeedContainer';

/**
 * Extended props for FeedContainer presentational component
 */
interface IFeedContainerPresentationalProps {
    feedData: any;
    handleCreatePost?: () => void;
    handleRefresh?: () => void;
    showCreateForm?: boolean;
    layout?: 'default' | 'mobile' | 'wide';
    title?: string;
    onCloseForm?: () => void;
    enableInfiniteScroll?: boolean;
    onLoadMore?: () => void;
    showHeader?: boolean;
    className?: string;
    testId?: string;
    // Container props
    isLoading?: boolean;
    hasError?: boolean;
    error?: Error | null;
    isMounted?: boolean;
    scrollPosition?: number;
    isRefreshing?: boolean;
    showCreateFormOverlay?: boolean;
    onInitializeFeed?: () => Promise<void>;
    onHandleLoadMore?: () => Promise<void>;
    onHandleRefresh?: () => Promise<void>;
    onHandleCloseForm?: () => void;
    onHandleScroll?: (e: React.UIEvent<HTMLDivElement>) => void;
    onValidateFeedData?: (feedData: any) => boolean;
    onGetPosts?: () => any[];
    onGetLoadingState?: () => boolean;
    onGetErrorState?: () => string | null;
    onGetLayoutClasses?: () => string;
}

/**
 * FeedContainer presentational component for feed display.
 * 
 * Pure component that handles only UI rendering without business logic.
 * All state and business logic is managed by FeedContainerContainer.
 */
export class FeedContainer extends PureComponent<IFeedContainerPresentationalProps> {
    static displayName = 'FeedContainer';

    /**
     * Render loading state
     */
    private renderLoadingState = (): ReactNode => (
        <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            padding: '2rem' 
        }}>
            <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: '#e5e7eb',
                animation: 'spin 1s linear infinite'
            }}></div>
            <span style={{ marginLeft: '10px' }}>Loading feed...</span>
        </div>
    );

    /**
     * Render error state
     */
    private renderErrorState = (): ReactNode => {
        const { error } = this.props;
        
        if (!error) return null;

        return (
            <div style={{ 
                padding: '1rem', 
                backgroundColor: '#fef2f2', 
                border: '1px solid #fecaca', 
                borderRadius: '4px', 
                color: '#dc2626',
                marginBottom: '1rem'
            }}>
                <p>Error: {error.message}</p>
            </div>
        );
    };

    /**
     * Render refresh indicator
     */
    private renderRefreshIndicator = (): ReactNode => {
        const { isRefreshing } = this.props;
        
        if (!isRefreshing) return null;

        return (
            <div style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '4px 8px',
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '4px',
                fontSize: '12px',
                color: '#6b7280',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
            }}>
                <div style={{
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    backgroundColor: '#3b82f6',
                    animation: 'spin 1s linear infinite'
                }}></div>
                <span>Refreshing...</span>
            </div>
        );
    };

    /**
     * Render feed header
     */
    private renderFeedHeader = (): ReactNode => {
        const { 
            showHeader = true, 
            title = 'Feed', 
            handleRefresh,
            handleCreatePost,
            isRefreshing 
        } = this.props;

        if (!showHeader) return null;

        return (
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '16px 20px',
                borderBottom: '1px solid #e5e7eb',
                backgroundColor: 'white'
            }}>
                <h2 style={{
                    fontSize: '20px',
                    fontWeight: '600',
                    color: '#111827',
                    margin: 0
                }}>
                    {title}
                </h2>
                
                <div style={{ display: 'flex', gap: '8px' }}>
                    {handleCreatePost && (
                        <button
                            onClick={handleCreatePost}
                            style={{
                                padding: '8px 16px',
                                backgroundColor: '#3b82f6',
                                color: 'white',
                                border: 'none',
                                borderRadius: '6px',
                                fontSize: '14px',
                                fontWeight: '500',
                                cursor: 'pointer',
                                transition: 'background-color 0.2s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = '#2563eb';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = '#3b82f6';
                            }}
                        >
                            Create Post
                        </button>
                    )}
                    
                    {handleRefresh && (
                        <button
                            onClick={handleRefresh}
                            disabled={isRefreshing}
                            style={{
                                padding: '8px 16px',
                                backgroundColor: isRefreshing ? '#d1d5db' : '#f3f4f6',
                                color: isRefreshing ? '#9ca3af' : '#374151',
                                border: '1px solid #d1d5db',
                                borderRadius: '6px',
                                fontSize: '14px',
                                cursor: isRefreshing ? 'not-allowed' : 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px'
                            }}
                        >
                            <span>↻</span>
                            Refresh
                        </button>
                    )}
                </div>
            </div>
        );
    };

    /**
     * Render empty state
     */
    private renderEmptyState = (): ReactNode => {
        const { feedData } = this.props;
        const posts = feedData?.posts || [];

        if (posts.length > 0) return null;

        return (
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '4rem 2rem',
                textAlign: 'center'
            }}>
                <div style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    backgroundColor: '#f3f4f6',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '24px',
                    color: '#9ca3af',
                    marginBottom: '16px'
                }}>
                    📭
                </div>
                
                <h3 style={{
                    fontSize: '18px',
                    fontWeight: '600',
                    color: '#374151',
                    marginBottom: '8px'
                }}>
                    No posts yet
                </h3>
                
                <p style={{
                    fontSize: '14px',
                    color: '#6b7280',
                    marginBottom: '16px'
                }}>
                    Be the first to share something with your community!
                </p>
                
                {this.props.handleCreatePost && (
                    <button
                        onClick={this.props.handleCreatePost}
                        style={{
                            padding: '10px 20px',
                            backgroundColor: '#3b82f6',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            fontSize: '14px',
                            fontWeight: '500',
                            cursor: 'pointer'
                        }}
                    >
                        Create First Post
                    </button>
                )}
            </div>
        );
    };

    /**
     * Render posts list
     */
    private renderPostsList = (): ReactNode => {
        const { feedData } = this.props;
        const posts = feedData?.posts || [];

        if (posts.length === 0) return this.renderEmptyState();

        return (
            <div style={{ padding: '0 20px' }}>
                {posts.map((post: any, index: number) => (
                    <div
                        key={post.id || index}
                        style={{
                            backgroundColor: 'white',
                            border: '1px solid #e5e7eb',
                            borderRadius: '8px',
                            padding: '16px',
                            marginBottom: '16px',
                            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
                        }}
                    >
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            marginBottom: '12px'
                        }}>
                            <div style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                backgroundColor: '#3b82f6',
                                color: 'white',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '16px',
                                fontWeight: 'bold',
                                marginRight: '12px'
                            }}>
                                {post.author?.name?.charAt(0)?.toUpperCase() || 'U'}
                            </div>
                            
                            <div style={{ flex: 1 }}>
                                <div style={{
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    color: '#111827'
                                }}>
                                    {post.author?.name || 'Unknown User'}
                                </div>
                                
                                <div style={{
                                    fontSize: '12px',
                                    color: '#6b7280'
                                }}>
                                    {post.createdAt ? new Date(post.createdAt).toLocaleDateString() : 'Recently'}
                                </div>
                            </div>
                        </div>
                        
                        <div style={{
                            fontSize: '14px',
                            lineHeight: '1.5',
                            color: '#374151',
                            marginBottom: '12px'
                        }}>
                            {post.content || post.text || 'No content'}
                        </div>
                        
                        {post.image && (
                            <img
                                src={post.image}
                                alt="Post image"
                                style={{
                                    width: '100%',
                                    borderRadius: '6px',
                                    maxHeight: '300px',
                                    objectFit: 'cover',
                                    marginBottom: '12px'
                                }}
                            />
                        )}
                        
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            paddingTop: '12px',
                            borderTop: '1px solid #f3f4f6'
                        }}>
                            <div style={{ display: 'flex', gap: '16px' }}>
                                <button style={{
                                    background: 'none',
                                    border: 'none',
                                    color: '#6b7280',
                                    fontSize: '12px',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '4px'
                                }}>
                                    👍 {post.likes || 0}
                                </button>
                                
                                <button style={{
                                    background: 'none',
                                    border: 'none',
                                    color: '#6b7280',
                                    fontSize: '12px',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '4px'
                                }}>
                                    💬 {post.comments || 0}
                                </button>
                                
                                <button style={{
                                    background: 'none',
                                    border: 'none',
                                    color: '#6b7280',
                                    fontSize: '12px',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '4px'
                                }}>
                                    🔄 Share
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        );
    };

    /**
     * Render load more button
     */
    private renderLoadMore = (): ReactNode => {
        const { onLoadMore, feedData } = this.props;
        const posts = feedData?.posts || [];
        const hasMore = feedData?.hasMore !== false && posts.length > 0;

        if (!hasMore || !onLoadMore) return null;

        return (
            <div style={{ padding: '20px', textAlign: 'center' }}>
                <button
                    onClick={onLoadMore}
                    style={{
                        padding: '10px 24px',
                        backgroundColor: '#f3f4f6',
                        color: '#374151',
                        border: '1px solid #d1d5db',
                        borderRadius: '6px',
                        fontSize: '14px',
                        fontWeight: '500',
                        cursor: 'pointer',
                        transition: 'background-color 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#e5e7eb';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#f3f4f6';
                    }}
                >
                    Load More Posts
                </button>
            </div>
        );
    };

    /**
     * Main render method
     */
    render(): ReactNode {
        const { 
            isLoading,
            hasError,
            error,
            layout = 'default',
            className,
            testId,
            onHandleScroll,
            enableInfiniteScroll = false
        } = this.props;

        if (isLoading) return this.renderLoadingState();
        if (hasError && error) return this.renderErrorState();

        const layoutStyles = {
            default: { maxWidth: '800px', margin: '0 auto' },
            mobile: { maxWidth: '100%' },
            wide: { maxWidth: '1200px', margin: '0 auto' }
        };

        return (
            <div 
                className={className}
                style={{
                    ...layoutStyles[layout],
                    backgroundColor: '#f9fafb',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
                    position: 'relative'
                }}
                data-testid={testId}
                onScroll={enableInfiniteScroll ? onHandleScroll : undefined}
            >
                {this.renderFeedHeader()}
                {this.renderRefreshIndicator()}
                {this.renderPostsList()}
                {this.renderLoadMore()}
            </div>
        );
    }
}

export default FeedContainer;
