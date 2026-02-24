/**
 * CreatePostForm Component - Enterprise Business Logic Container
 * 
 * Business logic container for post creation functionality that orchestrates
 * the pure UI post form components with post services.
 * Follows enterprise patterns with proper service injection and state management.
 * 
 * Key characteristics:
 * - Contains all post creation business logic
 * - Manages service integration and state
 * - Injects data and handlers into pure UI components
 * - Handles post creation flow and error management
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  ICreatePostFormProps,
  ICreatePostFormState,
  IPostData
} from '../interfaces/ICreatePostForm';
import { createCreatePostFormStyles } from '../styles/CreatePostForm.styles';

import { Container } from '@/shared/ui/components';
import { Text } from '@/shared/ui/components';
import { LoadingSpinner } from '@/shared/ui/components';

/**
 * CreatePostForm class component with enterprise patterns
 * 
 * This component contains ALL business logic for post creation:
 * - Service integration and post creation calls
 * - State management for post creation flow
 * - Error handling and validation
 * - Mock post creation for development
 */
class CreatePostForm extends PureComponent<ICreatePostFormProps, ICreatePostFormState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<ICreatePostFormProps> = {
    showHeader: true,
    showMedia: true,
    showPoll: true,
    showPreview: true,
    layout: 'default',
    className: '',
    testId: 'create-post-form'
  };

  /**
   * Constructor with proper initialization
   * @param {ICreatePostFormProps} props - Component props
   */
  constructor(props: ICreatePostFormProps) {
    super(props);

    this.state = {
      title: '',
      content: '',
      images: [],
      videos: [],
      tags: [],
      isPollEnabled: false,
      pollOptions: [],
      isLoading: false,
      isError: false,
      error: null,
      isPreviewMode: false,
      characterCount: 0,
      wordCount: 0
    };

    // Explicit method binding for enterprise patterns
    this.handleTitleChange = this.handleTitleChange.bind(this);
    this.handleContentChange = this.handleContentChange.bind(this);
    this.handleImageUpload = this.handleImageUpload.bind(this);
    this.handleVideoUpload = this.handleVideoUpload.bind(this);
    this.handleTagAdd = this.handleTagAdd.bind(this);
    this.handleTagRemove = this.handleTagRemove.bind(this);
    this.handlePollToggle = this.handlePollToggle.bind(this);
    this.handlePollOptionAdd = this.handlePollOptionAdd.bind(this);
    this.handlePollOptionRemove = this.handlePollOptionRemove.bind(this);
    this.handlePreviewToggle = this.handlePreviewToggle.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleRetry = this.handleRetry.bind(this);
    this.handleReset = this.handleReset.bind(this);
  }

  /**
   * Component did mount lifecycle
   */
  public override componentDidMount(): void {
    // Validate props
    this.validateProps();
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme } = this.props;

    if (!theme) {
      throw new Error('CreatePostForm: theme prop is required for enterprise consistency');
    }
  }

  /**
   * Handles title input changes
   * @param {React.ChangeEvent<HTMLInputElement>} event - Input change event
   */
  private handleTitleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const title = event.target.value;
    this.setState({ title });
    this.updateCounts(title, this.state.content);
  };

  /**
   * Handles content textarea changes
   * @param {React.ChangeEvent<HTMLTextAreaElement>} event - Textarea change event
   */
  private handleContentChange = (event: React.ChangeEvent<HTMLTextAreaElement>): void => {
    const content = event.target.value;
    this.setState({ content });
    this.updateCounts(this.state.title, content);
  };

  /**
   * Updates character and word counts
   * @param {string} title - Post title
   * @param {string} content - Post content
   */
  private updateCounts = (title: string, content: string): void => {
    const fullText = `${title} ${content}`;
    const characterCount = fullText.length;
    const wordCount = fullText.trim().split(/\s+/).filter(word => word.length > 0).length;

    this.setState({ characterCount, wordCount });
  };

  /**
   * Handles image upload
   * @param {File[]} files - Uploaded image files
   */
  private handleImageUpload = (files: File[]): void => {
    const images = files.map(file => ({
      file,
      url: URL.createObjectURL(file),
      name: file.name,
      size: file.size,
      type: file.type
    }));

    this.setState((prevState: ICreatePostFormState) => ({
      images: [...prevState.images, ...images]
    }));
  };

  /**
   * Handles video upload
   * @param {File[]} files - Uploaded video files
   */
  private handleVideoUpload = (files: File[]): void => {
    const videos = files.map(file => ({
      file,
      url: URL.createObjectURL(file),
      name: file.name,
      size: file.size,
      type: file.type
    }));

    this.setState((prevState: ICreatePostFormState) => ({
      videos: [...prevState.videos, ...videos]
    }));
  };

  /**
   * Handles tag addition
   * @param {string} tag - Tag to add
   */
  private handleTagAdd = (tag: string): void => {
    if (tag && !this.state.tags.includes(tag)) {
      this.setState((prevState: ICreatePostFormState) => ({
        tags: [...prevState.tags, tag]
      }));
    }
  };

  /**
   * Handles tag removal
   * @param {string} tag - Tag to remove
   */
  private handleTagRemove = (tag: string): void => {
    this.setState(prevState => ({
      tags: prevState.tags.filter(t => t !== tag)
    }));
  };

  /**
   * Handles poll toggle
   */
  private handlePollToggle = (): void => {
    this.setState(prevState => ({
      isPollEnabled: !prevState.isPollEnabled,
      pollOptions: !prevState.isPollEnabled ? [''] : []
    }));
  };

  /**
   * Handles poll option addition
   */
  private handlePollOptionAdd = (): void => {
    this.setState(prevState => ({
      pollOptions: [...prevState.pollOptions, '']
    }));
  };

  /**
   * Handles poll option removal
   * @param {number} index - Option index to remove
   */
  private handlePollOptionRemove = (index: number): void => {
    this.setState(prevState => ({
      pollOptions: prevState.pollOptions.filter((_, i) => i !== index)
    }));
  };

  /**
   * Handles preview toggle
   */
  private handlePreviewToggle = (): void => {
    this.setState(prevState => ({
      isPreviewMode: !prevState.isPreviewMode
    }));
  };

  /**
   * Handles form submission
   * @param {React.FormEvent} event - Form submit event
   */
  private handleSubmit = async (event: React.FormEvent): Promise<void> => {
    event.preventDefault();

    const { title, content, images, videos, tags, isPollEnabled, pollOptions } = this.state;
    const { postService, onPostCreated, toggleForm } = this.props;

    if (!title.trim() && !content.trim()) {
      this.setState({ error: 'Please enter a title or content for your post' });
      return;
    }

    this.setState({ isLoading: true, isError: false, error: null });

    try {
      const postData: IPostData = {
        title: title.trim(),
        content: content.trim(),
        images: images.map(img => img.url),
        videos: videos.map(video => video.url),
        tags,
        poll: isPollEnabled ? {
          question: title.trim(),
          options: pollOptions.filter(option => option.trim())
        } : undefined
      };

      let createdPost: IPostData;

      if (postService) {
        createdPost = await postService.createPost(postData);
      } else {
        // Mock post creation for development
        createdPost = await this.mockCreatePost(postData);
      }

      // Reset form
      this.handleReset();

      // Notify parent
      if (onPostCreated) {
        onPostCreated(createdPost);
      }

      // Close form
      if (toggleForm) {
        toggleForm();
      }

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create post';
      this.setState({
        isLoading: false,
        isError: true,
        error: errorMessage
      });
    }
  };

  /**
   * Handles retry for errors
   */
  private handleRetry = (): void => {
    this.setState({ isError: false, error: null });
  };

  /**
   * Handles form reset
   */
  private handleReset = (): void => {
    this.setState({
      title: '',
      content: '',
      images: [],
      videos: [],
      tags: [],
      isPollEnabled: false,
      pollOptions: [],
      isLoading: false,
      isError: false,
      error: null,
      isPreviewMode: false,
      characterCount: 0,
      wordCount: 0
    });
  };

  /**
   * Mock post creation for development
   * @param {IPostData} postData - Post data to create
   * @returns {Promise<IPostData>} Promise that resolves with created post
   */
  private mockCreatePost = async (postData: IPostData): Promise<IPostData> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return {
      ...postData,
      id: `post-${Date.now()}`,
      author: {
        id: 'user-1',
        name: 'John Doe',
        avatar: 'https://i.pravatar.cc/150?u=johndoe'
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      likeCount: 0,
      commentCount: 0,
      shareCount: 0,
      isLiked: false
    };
  };

  /**
   * Renders loading state
   * @returns {ReactNode} Loading component
   */
  private renderLoading(): ReactNode {
    const { theme } = this.props;

    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '400px',
        background: theme.colors.background.primary
      }}>
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  /**
   * Renders error state
   * @returns {ReactNode} Error component
   */
  private renderError(): ReactNode {
    const { theme } = this.props;

    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '400px',
        padding: theme.spacing.xl,
        flexDirection: 'column',
        gap: theme.spacing.md
      }}>
        <Text variant="h3" color="error">
          Post Creation Error
        </Text>
        <Text variant="body2" color="secondary">
          {this.state.error || 'Failed to create post. Please try again later.'}
        </Text>
        <button
          onClick={this.handleRetry}
          style={{
            padding: theme.spacing.sm,
            background: theme.colors.brand['500'],
            color: theme.colors.text.inverse,
            border: 'none',
            borderRadius: theme.radius.md,
            cursor: 'pointer'
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  /**
   * Renders header section
   * @returns {ReactNode} Header component
   */
  private renderHeader(): ReactNode {
    const { theme, showHeader, title } = this.props;

    if (!showHeader) return null;

    return (
      <Container variant="default" style={{
        padding: theme.spacing.lg,
        borderBottom: `1px solid ${theme.colors.border.light}`,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Text variant="h3" size="lg">
          {title || 'Create Post'}
        </Text>
        <div style={{ display: 'flex', gap: theme.spacing.sm }}>
          <button
            onClick={this.handlePreviewToggle}
            style={{
              padding: theme.spacing.sm,
              background: this.state.isPreviewMode ? theme.colors.brand['500'] : 'transparent',
              color: this.state.isPreviewMode ? theme.colors.text.inverse : theme.colors.text.primary,
              border: this.state.isPreviewMode ? 'none' : `1px solid ${theme.colors.border.medium}`,
              borderRadius: theme.radius.md,
              cursor: 'pointer'
            }}
          >
            {this.state.isPreviewMode ? 'Edit' : 'Preview'}
          </button>
          <button
            onClick={this.handleReset}
            style={{
              padding: theme.spacing.sm,
              background: 'transparent',
              color: theme.colors.text.secondary,
              border: `1px solid ${theme.colors.border.medium}`,
              borderRadius: theme.radius.md,
              cursor: 'pointer'
            }}
          >
            Reset
          </button>
        </div>
      </Container>
    );
  }

  /**
   * Renders form content
   * @returns {ReactNode} Form content component
   */
  private renderFormContent(): ReactNode {
    const { theme } = this.props;
    const { title, content, isPreviewMode, characterCount, wordCount } = this.state;

    if (isPreviewMode) {
      return (
        <Container variant="default" style={{ padding: theme.spacing.lg }}>
          <Text variant="h2" size="xl" style={{ marginBottom: theme.spacing.md }}>
            {title || 'Untitled Post'}
          </Text>
          <Text variant="body1" style={{ marginBottom: theme.spacing.lg }}>
            {content || 'No content'}
          </Text>
          {this.state.tags.length > 0 && (
            <div style={{ display: 'flex', gap: theme.spacing.sm, flexWrap: 'wrap', marginBottom: theme.spacing.lg }}>
              {this.state.tags.map((tag, index) => (
                <span
                  key={index}
                  style={{
                    padding: theme.spacing.xs,
                    background: theme.colors.background.secondary,
                    color: theme.colors.text.secondary,
                    borderRadius: theme.radius.sm,
                    fontSize: theme.typography.fontSize.sm
                  }}
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
          <Text variant="caption" color="secondary">
            {characterCount} characters, {wordCount} words
          </Text>
        </Container>
      );
    }

    return (
      <Container variant="default" style={{ padding: theme.spacing.lg }}>
        <form onSubmit={this.handleSubmit}>
          <div style={{ marginBottom: theme.spacing.lg }}>
            <label style={{ display: 'block', marginBottom: theme.spacing.sm, fontWeight: 'bold' }}>
              Title
            </label>
            <input
              type="text"
              value={title}
              onChange={this.handleTitleChange}
              placeholder="Enter post title..."
              style={{
                width: '100%',
                padding: theme.spacing.sm,
                border: `1px solid ${theme.colors.border.medium}`,
                borderRadius: theme.radius.md,
                background: theme.colors.background.secondary,
                color: theme.colors.text.primary
              }}
            />
          </div>

          <div style={{ marginBottom: theme.spacing.lg }}>
            <label style={{ display: 'block', marginBottom: theme.spacing.sm, fontWeight: 'bold' }}>
              Content
            </label>
            <textarea
              value={content}
              onChange={this.handleContentChange}
              placeholder="What's on your mind?"
              rows={6}
              style={{
                width: '100%',
                padding: theme.spacing.sm,
                border: `1px solid ${theme.colors.border.medium}`,
                borderRadius: theme.radius.md,
                background: theme.colors.background.secondary,
                color: theme.colors.text.primary,
                resize: 'vertical'
              }}
            />
          </div>

          {this.state.error && (
            <div style={{
              padding: theme.spacing.sm,
              background: theme.colors.semantic.error,
              color: theme.colors.text.inverse,
              borderRadius: theme.radius.md,
              marginBottom: theme.spacing.lg,
              textAlign: 'center'
            }}>
              <Text variant="body2">
                {this.state.error}
              </Text>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: theme.spacing.lg }}>
            <Text variant="caption" color="secondary">
              {characterCount} characters, {wordCount} words
            </Text>
            <div style={{ display: 'flex', gap: theme.spacing.sm }}>
              <button
                type="button"
                onClick={this.handlePollToggle}
                style={{
                  padding: theme.spacing.sm,
                  background: this.state.isPollEnabled ? theme.colors.brand['500'] : 'transparent',
                  color: this.state.isPollEnabled ? theme.colors.text.inverse : theme.colors.text.primary,
                  border: this.state.isPollEnabled ? 'none' : `1px solid ${theme.colors.border.medium}`,
                  borderRadius: theme.radius.md,
                  cursor: 'pointer'
                }}
              >
                {this.state.isPollEnabled ? 'Remove Poll' : 'Add Poll'}
              </button>
              <button
                type="submit"
                disabled={this.state.isLoading}
                style={{
                  padding: theme.spacing.sm,
                  background: this.state.isLoading ? theme.colors.text.secondary : theme.colors.brand['500'],
                  color: theme.colors.text.inverse,
                  border: 'none',
                  borderRadius: theme.radius.md,
                  cursor: this.state.isLoading ? 'not-allowed' : 'pointer'
                }}
              >
                {this.state.isLoading ? 'Creating...' : 'Create Post'}
              </button>
            </div>
          </div>
        </form>
      </Container>
    );
  }

  /**
   * Renders component content
   * @returns {ReactNode} Rendered component
   */
  public override render(): ReactNode {
    const { theme, className, testId, children } = this.props;
    const { isLoading, isError } = this.state;

    const containerStyles = createCreatePostFormStyles({ theme });

    if (isLoading) {
      return this.renderLoading();
    }

    if (isError) {
      return this.renderError();
    }

    return (
      <div className={cx(containerStyles, className)} data-testid={testId}>
        {this.renderHeader()}
        {this.renderFormContent()}
        {children}
      </div>
    );
  }
}

export default CreatePostForm;
