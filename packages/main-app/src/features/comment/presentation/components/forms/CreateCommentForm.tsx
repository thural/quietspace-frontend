/**
 * CreateCommentForm Component - Enterprise Business Logic Container
 * 
 * Business logic container for comment creation functionality that orchestrates
 * the pure UI comment form components with comment services.
 * Follows enterprise patterns with proper service injection and state management.
 * 
 * Key characteristics:
 * - Contains all comment creation business logic
 * - Manages service integration and state
 * - Injects data and handlers into pure UI components
 * - Handles comment creation flow and error management
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  ICreateCommentFormProps,
  ICreateCommentFormState,
  ICommentData
} from '../interfaces/ICreateCommentForm';
import { createCreateCommentFormStyles } from '../styles/CreateCommentForm.styles';

import { Container } from '@/shared/ui/components';
import { Text } from '@/shared/ui/components';
import { LoadingSpinner } from '@/shared/ui/components';

/**
 * CreateCommentForm class component with enterprise patterns
 * 
 * This component contains ALL business logic for comment creation:
 * - Service integration and comment creation calls
 * - State management for comment creation flow
 * - Error handling and validation
 * - Mock comment creation for development
 */
class CreateCommentForm extends PureComponent<ICreateCommentFormProps, ICreateCommentFormState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<ICreateCommentFormProps> = {
    showHeader: true,
    showCharacterCount: true,
    showPreview: true,
    layout: 'default',
    className: '',
    testId: 'create-comment-form'
  };

  /**
   * Constructor with proper initialization
   * @param {ICreateCommentFormProps} props - Component props
   */
  constructor(props: ICreateCommentFormProps) {
    super(props);

    this.state = {
      content: '',
      isLoading: false,
      isError: false,
      error: null,
      isPreviewMode: false,
      characterCount: 0,
      wordCount: 0,
      isReply: false,
      parentCommentId: null
    };

    // Explicit method binding for enterprise patterns
    this.handleContentChange = this.handleContentChange.bind(this);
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

    // Set reply mode if applicable
    if (this.props.isReplyMode) {
      this.setState({ isReply: true });
    }
  }

  /**
   * Component did update lifecycle
   */
  public override componentDidUpdate(prevProps: ICreateCommentFormProps): void {
    // Handle prop changes
    if (prevProps.isReplyMode !== this.props.isReplyMode) {
      this.setState({ isReply: this.props.isReplyMode || false });
    }
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme, postItem } = this.props;

    if (!theme) {
      throw new Error('CreateCommentForm: theme prop is required for enterprise consistency');
    }

    if (!postItem) {
      throw new Error('CreateCommentForm: postItem prop is required for comment creation');
    }
  }

  /**
   * Handles content textarea changes
   * @param {React.ChangeEvent<HTMLTextAreaElement>} event - Textarea change event
   */
  private handleContentChange = (event: React.ChangeEvent<HTMLTextAreaElement>): void => {
    const content = event.target.value;
    this.setState({ content });
    this.updateCounts(content);
  };

  /**
   * Updates character and word counts
   * @param {string} content - Comment content
   */
  private updateCounts = (content: string): void => {
    const characterCount = content.length;
    const wordCount = content.trim().split(/\s+/).filter(word => word.length > 0).length;

    this.setState({ characterCount, wordCount });
  };

  /**
   * Handles preview toggle
   */
  private handlePreviewToggle = (): void => {
    this.setState((prevState: ICreateCommentFormState) => ({
      isPreviewMode: !prevState.isPreviewMode
    }));
  };

  /**
   * Handles form submission
   * @param {React.FormEvent} event - Form submit event
   */
  private handleSubmit = async (event: React.FormEvent): Promise<void> => {
    event.preventDefault();

    const { content, isReply, parentCommentId } = this.state;
    const { postItem, commentService, onCommentCreated, handleClose } = this.props;

    if (!content.trim()) {
      this.setState({ error: 'Please enter a comment' });
      return;
    }

    this.setState({ isLoading: true, isError: false, error: null });

    try {
      const commentData: ICommentData = {
        content: content.trim(),
        postId: postItem.id,
        parentId: isReply ? parentCommentId : undefined,
        isReply
      };

      let createdComment: ICommentData;

      if (commentService) {
        createdComment = await commentService.createComment(commentData);
      } else {
        // Mock comment creation for development
        createdComment = await this.mockCreateComment(commentData);
      }

      // Reset form
      this.handleReset();

      // Notify parent
      if (onCommentCreated) {
        onCommentCreated(createdComment);
      }

      // Close form if in reply mode
      if (isReply && handleClose) {
        handleClose();
      }

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create comment';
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
      content: '',
      isLoading: false,
      isError: false,
      error: null,
      isPreviewMode: false,
      characterCount: 0,
      wordCount: 0
    });
  };

  /**
   * Mock comment creation for development
   * @param {ICommentData} commentData - Comment data to create
   * @returns {Promise<ICommentData>} Promise that resolves with created comment
   */
  private mockCreateComment = async (commentData: ICommentData): Promise<ICommentData> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return {
      ...commentData,
      id: `comment-${Date.now()}`,
      author: {
        id: 'user-1',
        name: 'John Doe',
        avatar: 'https://i.pravatar.cc/150?u=johndoe'
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      likeCount: 0,
      replyCount: 0,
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
        height: '200px',
        background: theme.colors.background.primary
      }}>
        <LoadingSpinner size="md" />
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
        height: '200px',
        padding: theme.spacing.lg,
        flexDirection: 'column',
        gap: theme.spacing.md
      }}>
        <Text variant="h4" color="error">
          Comment Creation Error
        </Text>
        <Text variant="body2" color="secondary">
          {this.state.error || 'Failed to create comment. Please try again later.'}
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
    const { isReply } = this.state;

    if (!showHeader) return null;

    return (
      <Container variant="default" style={{
        padding: theme.spacing.lg,
        borderBottom: `1px solid ${theme.colors.border.light}`,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Text variant="h4" size="md">
          {title || (isReply ? 'Reply to Comment' : 'Add Comment')}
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
    const { content, isPreviewMode, characterCount, wordCount } = this.state;

    if (isPreviewMode) {
      return (
        <Container variant="default" style={{ padding: theme.spacing.lg }}>
          <Text variant="body1" style={{ marginBottom: theme.spacing.md }}>
            {content || 'No content'}
          </Text>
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
              {this.state.isReply ? 'Reply' : 'Comment'}
            </label>
            <textarea
              value={content}
              onChange={this.handleContentChange}
              placeholder={this.state.isReply ? 'Write a reply...' : 'What are your thoughts?'}
              rows={4}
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
              {this.state.isLoading ? 'Posting...' : 'Post Comment'}
            </button>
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

    const containerStyles = createCreateCommentFormStyles({ theme });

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

export default CreateCommentForm;
