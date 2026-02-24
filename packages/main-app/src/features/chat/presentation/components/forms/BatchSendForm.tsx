/**
 * BatchSendForm Component - Enterprise Business Logic Container
 * 
 * Business logic container for batch sharing functionality that orchestrates
 * the pure UI batch send form components with chat services.
 * Follows enterprise patterns with proper service injection and state management.
 * 
 * Key characteristics:
 * - Contains all batch sharing business logic
 * - Manages service integration and state
 * - Injects data and handlers into pure UI components
 * - Handles batch sharing flow and error management
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';

import type {
  IBatchSendFormProps,
  IBatchSendFormState,
  IUserData
} from '../interfaces/IBatchSendForm';
import { createBatchSendFormStyles } from '../styles/BatchSendForm.styles';

import { Container } from '@/shared/ui/components';
import { Text } from '@/shared/ui/components';
import { LoadingSpinner } from '@/shared/ui/components';

/**
 * BatchSendForm class component with enterprise patterns
 * 
 * This component contains ALL business logic for batch sharing:
 * - Service integration and batch sharing calls
 * - State management for batch sharing flow
 * - Error handling and validation
 * - Mock batch sharing for development
 */
class BatchSendForm extends PureComponent<IBatchSendFormProps, IBatchSendFormState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IBatchSendFormProps> = {
    showHeader: true,
    showSearch: true,
    showPreview: true,
    layout: 'default',
    className: '',
    testId: 'batch-send-form'
  };

  /**
   * Constructor with proper initialization
   * @param {IBatchSendFormProps} props - Component props
   */
  constructor(props: IBatchSendFormProps) {
    super(props);

    this.state = {
      postId: '',
      selectedUsers: [],
      searchQuery: '',
      availableUsers: [],
      isLoading: false,
      isError: false,
      error: null,
      isSending: false,
      searchResults: [],
      message: '',
      isPreviewMode: false
    };

    // Explicit method binding for enterprise patterns
    this.handleUserSelect = this.handleUserSelect.bind(this);
    this.handleUserDeselect = this.handleUserDeselect.bind(this);
    this.handleSearchChange = this.handleSearchChange.bind(this);
    this.handleMessageChange = this.handleMessageChange.bind(this);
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

    // Load available users
    this.loadAvailableUsers();
  }

  /**
   * Component did update lifecycle
   */
  public override componentDidUpdate(prevProps: IBatchSendFormProps): void {
    // Handle prop changes
    if (prevProps.postId !== this.props.postId) {
      this.setState({ postId: this.props.postId });
      this.loadAvailableUsers();
    }
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme, postId } = this.props;

    if (!theme) {
      throw new Error('BatchSendForm: theme prop is required for enterprise consistency');
    }

    if (!postId) {
      throw new Error('BatchSendForm: postId prop is required for batch sharing');
    }
  }

  /**
   * Loads available users from service or mock
   */
  private loadAvailableUsers = async (): Promise<void> => {
    const { chatService } = this.props;

    this.setState({ isLoading: true, isError: false, error: null });

    try {
      // Load available users
      let usersData: IUserData[];

      if (chatService) {
        usersData = await chatService.getAvailableUsers();
      } else {
        // Mock users for development
        usersData = await this.mockAvailableUsers();
      }

      // Update state
      this.setState({
        availableUsers: usersData,
        isLoading: false
      });

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to load users';
      this.setState({
        isLoading: false,
        isError: true,
        error: errorMessage
      });
    }
  };

  /**
   * Handles user selection
   * @param {string} userId - User ID to select
   */
  private handleUserSelect = (userId: string): void => {
    const user = this.state.availableUsers.find(u => u.id === userId);
    if (user && !this.state.selectedUsers.find(u => u.id === userId)) {
      this.setState((prevState: IBatchSendFormState) => ({
        selectedUsers: [...prevState.selectedUsers, user]
      }));
    }
  };

  /**
   * Handles user deselection
   * @param {string} userId - User ID to deselect
   */
  private handleUserDeselect = (userId: string): void => {
    this.setState((prevState: IBatchSendFormState) => ({
      selectedUsers: prevState.selectedUsers.filter((u: IUserData) => u.id !== userId)
    }));
  };

  /**
   * Handles search query changes
   * @param {React.ChangeEvent<HTMLInputElement>} event - Input change event
   */
  private handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const searchQuery = event.target.value;

    this.setState({ searchQuery });

    // Filter users based on search query
    const filteredUsers = this.state.availableUsers.filter(user =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    this.setState({ searchResults: filteredUsers });
  };

  /**
   * Handles message input changes
   * @param {React.ChangeEvent<HTMLInputElement>} event - Input change event
   */
  private handleMessageChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    this.setState({ message: event.target.value });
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

    const { selectedUsers, message, postId } = this.state;
    const { chatService, onBatchSent, toggleForm } = this.props;

    if (selectedUsers.length === 0) {
      this.setState({ error: 'Please select at least one user to share with' });
      return;
    }

    if (!message.trim()) {
      this.setState({ error: 'Please enter a message' });
      return;
    }

    this.setState({ isSending: true, isError: false, error: null });

    try {
      const batchData = {
        postId,
        message: message.trim(),
        recipientIds: selectedUsers.map(user => user.id)
      };

      if (chatService) {
        await chatService.sendBatchMessage(batchData);
      } else {
        // Mock batch send for development
        await this.mockBatchSend(batchData);
      }

      // Reset form
      this.handleReset();

      // Notify parent
      if (onBatchSent) {
        onBatchSent(batchData);
      }

      // Close form
      if (toggleForm) {
        toggleForm();
      }

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to send batch message';
      this.setState({
        isSending: false,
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
      selectedUsers: [],
      searchQuery: '',
      searchResults: [],
      message: '',
      isPreviewMode: false
    });
  };

  /**
   * Mock available users for development
   * @returns {Promise<IUserData[]>} Promise that resolves with users data
   */
  private mockAvailableUsers = async (): Promise<IUserData[]> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return [
      {
        id: 'user-1',
        name: 'Alice Smith',
        email: 'alice.smith@example.com',
        avatar: 'https://i.pravatar.cc/150?u=alice',
        isOnline: true,
        status: 'active'
      },
      {
        id: 'user-2',
        name: 'Bob Johnson',
        email: 'bob.johnson@example.com',
        avatar: 'https://i.pravatar.cc/150?u=bob',
        isOnline: true,
        status: 'active'
      },
      {
        id: 'user-3',
        name: 'Carol Davis',
        email: 'carol.davis@example.com',
        avatar: 'https://i.pravatar.cc/150?u=carol',
        isOnline: false,
        status: 'away'
      },
      {
        id: 'user-4',
        name: 'David Wilson',
        email: 'david.wilson@example.com',
        avatar: 'https://i.pravatar.cc/150?u=david',
        isOnline: false,
        status: 'offline'
      },
      {
        id: 'user-5',
        name: 'Emma Brown',
        email: 'emma.brown@example.com',
        avatar: 'https://i.pravatar.cc/150?u=emma',
        isOnline: true,
        status: 'active'
      }
    ];
  };

  /**
   * Mock batch send for development
   * @param {Object} batchData - Batch data to send
   * @returns {Promise<void>} Promise that resolves on successful send
   */
  private mockBatchSend = async (batchData: any): Promise<void> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Mock batch send:', batchData);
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
          Batch Send Error
        </Text>
        <Text variant="body2" color="secondary">
          {this.state.error || 'Failed to send batch message. Please try again later.'}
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
          {title || 'Share Post'}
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
   * Renders search section
   * @returns {ReactNode} Search component
   */
  private renderSearch(): ReactNode {
    const { theme, showSearch } = this.props;
    const { searchQuery } = this.state;

    if (!showSearch) return null;

    return (
      <Container variant="default" style={{
        padding: theme.spacing.lg,
        borderBottom: `1px solid ${theme.colors.border.light}`
      }}>
        <input
          type="text"
          value={searchQuery}
          onChange={this.handleSearchChange}
          placeholder="Search users..."
          style={{
            width: '100%',
            padding: theme.spacing.sm,
            border: `1px solid ${theme.colors.border.medium}`,
            borderRadius: theme.radius.md,
            background: theme.colors.background.secondary,
            color: theme.colors.text.primary
          }}
        />
      </Container>
    );
  }

  /**
   * Renders user selection section
   * @returns {ReactNode} User selection component
   */
  private renderUserSelection(): ReactNode {
    const { theme } = this.props;
    const { selectedUsers, searchQuery } = this.state;
    const usersToShow = searchQuery ? this.state.searchResults : this.state.availableUsers;

    return (
      <Container variant="default" style={{ padding: theme.spacing.lg }}>
        <div style={{ marginBottom: theme.spacing.md }}>
          <Text variant="h4" size="md">
            Select Recipients ({selectedUsers.length} selected)
          </Text>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: theme.spacing.sm,
          maxHeight: '300px',
          overflowY: 'auto'
        }}>
          {usersToShow.map((user) => (
            <div
              key={user.id}
              style={{
                padding: theme.spacing.sm,
                border: `1px solid ${theme.colors.border.light}`,
                borderRadius: theme.radius.md,
                background: selectedUsers.find(u => u.id === user.id)
                  ? theme.colors.background.secondary
                  : 'transparent',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: theme.spacing.sm
              }}
              onClick={() => {
                if (selectedUsers.find(u => u.id === user.id)) {
                  this.handleUserDeselect(user.id);
                } else {
                  this.handleUserSelect(user.id);
                }
              }}
            >
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: user.avatar ? `url(${user.avatar}) center/cover` : theme.colors.background.secondary,
                flexShrink: 0
              }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <Text variant="body1" weight="medium">
                  {user.name}
                </Text>
                <Text variant="caption" color="secondary">
                  {user.email}
                </Text>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: theme.spacing.xs
                }}>
                  <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: user.isOnline ? theme.colors.semantic.success : theme.colors.text.secondary,
                    flexShrink: 0
                  }} />
                  <Text variant="caption" color="secondary">
                    {user.status}
                  </Text>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    );
  }

  /**
   * Renders message section
   * @returns {ReactNode} Message component
   */
  private renderMessageSection(): ReactNode {
    const { theme } = this.props;
    const { message, isPreviewMode } = this.state;

    if (isPreviewMode) {
      return (
        <Container variant="default" style={{ padding: theme.spacing.lg }}>
          <Text variant="h4" size="md" style={{ marginBottom: theme.spacing.md }}>
            Preview Message
          </Text>
          <div style={{
            padding: theme.spacing.sm,
            background: theme.colors.background.secondary,
            borderRadius: theme.radius.md,
            border: `1px solid ${theme.colors.border.light}`
          }}>
            <Text variant="body1">
              {message || 'No message'}
            </Text>
          </div>
        </Container>
      );
    }

    return (
      <Container variant="default" style={{ padding: theme.spacing.lg }}>
        <div style={{ marginBottom: theme.spacing.md }}>
          <label style={{ display: 'block', marginBottom: theme.spacing.sm, fontWeight: 'bold' }}>
            Message
          </label>
          <textarea
            value={message}
            onChange={this.handleMessageChange}
            placeholder="Add a message for the recipients..."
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
      </Container>
    );
  }

  /**
   * Renders form content
   * @returns {ReactNode} Form content component
   */
  private renderFormContent(): ReactNode {
    const { theme } = this.props;
    const { selectedUsers, isSending } = this.state;

    return (
      <Container variant="default" style={{ padding: theme.spacing.lg }}>
        {this.renderSearch()}
        {this.renderUserSelection()}
        {this.renderMessageSection()}

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginTop: theme.spacing.lg
        }}>
          <button
            type="submit"
            disabled={isSending || selectedUsers.length === 0}
            style={{
              padding: theme.spacing.sm,
              background: isSending || selectedUsers.length === 0
                ? theme.colors.text.secondary
                : theme.colors.brand['500'],
              color: theme.colors.text.inverse,
              border: 'none',
              borderRadius: theme.radius.md,
              cursor: isSending || selectedUsers.length === 0 ? 'not-allowed' : 'pointer',
              minWidth: '120px'
            }}
          >
            {isSending ? 'Sending...' : `Send to ${selectedUsers.length} User${selectedUsers.length > 1 ? 's' : ''}`}
          </button>
        </div>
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

    const containerStyles = createBatchSendFormStyles({ theme });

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

export default BatchSendForm;
