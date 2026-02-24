/**
 * CommentContainer Component - Enterprise Business Logic Container
 * 
 * Business logic container for comment functionality that orchestrates
 * the pure UI CommentForm component with comment services.
 * Follows enterprise patterns with proper service injection and state management.
 * 
 * Key characteristics:
 * - Contains all comment business logic
 * - Manages service integration and state
 * - Injects data and handlers into pure UI component
 * - Handles comment flow and error management
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  ICommentContainerProps,
  ICommentContainerState,
  IFormData,
  IValidationErrors
} from './interfaces/ICommentContainer';
import { createCommentContainerStyles } from './styles/CommentContainer.styles';

import { PureCommentForm } from '@quiet-space/ui-library';

/**
 * CommentContainer class component with enterprise patterns
 * 
 * This component contains ALL business logic for comments:
 * - Service integration and comment calls
 * - State management for comment flow
 * - Error handling and validation
 * - Mock comment for development
 */
class CommentContainer extends PureComponent<ICommentContainerProps, ICommentContainerState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<ICommentContainerProps> = {
    showCancelButton: false,
    className: '',
    testId: 'comment-container'
  };

  /**
   * Constructor with proper initialization
   * @param {ICommentContainerProps} props - Component props
   */
  constructor(props: ICommentContainerProps) {
    super(props);

    this.state = {
      formData: { text: props.initialData?.text || '' },
      isLoading: false,
      isError: false,
      error: null,
      validationErrors: {}
    };

    // Explicit method binding for enterprise patterns
    this.handleCommentSubmit = this.handleCommentSubmit.bind(this);
    this.handleInputChange = this.handleInputChange.bind(this);
    this.handleCancel = this.handleCancel.bind(this);
  }

  /**
   * Component did mount lifecycle
   */
  public override componentDidMount(): void {
    // Validate props
    this.validateProps();
  }

  /**
   * Component did update lifecycle
   */
  public override componentDidUpdate(prevProps: ICommentContainerProps): void {
    // Handle prop changes
    if (prevProps.isLoading !== this.props.isLoading) {
      this.setState({ isLoading: this.props.isLoading || false });
    }

    if (prevProps.error !== this.props.error) {
      this.setState({
        error: this.props.error || null,
        isError: !!this.props.error
      });
    }

    if (prevProps.validationErrors !== this.props.validationErrors) {
      this.setState({ validationErrors: this.props.validationErrors || {} });
    }
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme } = this.props;

    if (!theme) {
      throw new Error('CommentContainer: theme prop is required for enterprise consistency');
    }
  }

  /**
   * Handles form submission with comment
   * @param {IFormData} formData - Form data from pure UI component
   */
  private handleCommentSubmit = async (formData: IFormData): Promise<void> => {
    const { commentService, onSubmitSuccess, onSubmitError, postId } = this.props;

    // Mark as submitted
    this.setState({ isLoading: true, isError: false, error: null });

    try {
      // Call custom submit handler if provided
      if (this.props.onSubmit) {
        await this.props.onSubmit(formData);

        // Success callback
        if (onSubmitSuccess) {
          onSubmitSuccess({
            text: formData.text,
            postId: postId || '',
            authorId: this.props.authorId || '',
            createdAt: new Date().toISOString(),
            timestamp: new Date().toISOString()
          });
        }

        // Reset form on success
        this.setState({
          formData: { text: '' },
          isLoading: false
        });
        return;
      }

      // Create comment data with postId
      const commentData = {
        text: formData.text,
        postId: postId || '',
        authorId: this.props.authorId || '',
        createdAt: new Date().toISOString()
      };

      // Submit using service or mock
      if (commentService) {
        await commentService.createComment(commentData);
      } else {
        // Mock comment for development
        await this.mockComment(commentData);
      }

      // Success callback
      if (onSubmitSuccess) {
        onSubmitSuccess({
          text: formData.text,
          postId: postId || '',
          authorId: this.props.authorId || '',
          createdAt: new Date().toISOString(),
          timestamp: new Date().toISOString()
        });
      }

      // Reset form on success
      this.setState({
        formData: { text: '' },
        isLoading: false
      });

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Comment submission failed';
      this.setState({
        isLoading: false,
        isError: true,
        error: errorMessage
      });

      // Error callback
      if (onSubmitError && error instanceof Error) {
        onSubmitError(error);
      }
    }
  };

  /**
   * Handles input changes with state management
   * @param {IFormData} formData - Updated form data
   */
  private handleInputChange = (formData: IFormData): void => {
    this.setState({
      formData: formData,
      isError: false,
      error: null,
      validationErrors: {}
    });

    // Notify parent of change
    if (this.props.onChange) {
      this.props.onChange(formData);
    }
  };

  /**
   * Handles validation errors from pure UI component
   * @param {IValidationErrors} errors - Validation errors
   */
  private handleValidationError = (errors: IValidationErrors): void => {
    this.setState({ validationErrors: errors });
  };

  /**
   * Handles cancel button click
   */
  private handleCancel = (): void => {
    const { onCancel } = this.props;

    if (onCancel) {
      onCancel();
    }

    // Reset form
    this.setState({
      formData: { text: '' },
      validationErrors: {}
    });
  };

  /**
   * Mock comment for development
   * @param {any} commentData - Comment data
   */
  private mockComment = async (commentData: any): Promise<void> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Mock validation
    if (commentData.text.includes('spam')) {
      throw new Error('Comment contains inappropriate content');
    }

    return Promise.resolve();
  };

  /**
   * Renders component content
   * @returns {ReactNode} Rendered component
   */
  public override render(): ReactNode {
    const { theme, className, testId, showCancelButton, onCancel, children } = this.props;
    const { isLoading, isError, error, validationErrors } = this.state;

    const containerStyles = createCommentContainerStyles({ theme });

    return (
      <div className={cx(containerStyles, className)} data-testid={testId}>
        <PureCommentForm
          theme={theme}
          isLoading={isLoading}
          isError={isError}
          error={error}
          validationErrors={validationErrors}
          showCancelButton={showCancelButton}
          onCancel={onCancel}
          onSubmit={this.handleCommentSubmit}
          onInputChange={this.handleInputChange}
          onValidationError={this.handleValidationError}
        >
          {children}
        </PureCommentForm>
      </div>
    );
  }
}

export default CommentContainer;
