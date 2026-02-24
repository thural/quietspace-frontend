/**
 * PureUserList Component - Enterprise Class-Based Implementation
 * 
 * Pure UI component for user list with no business logic.
 * Follows enterprise patterns with theme integration and prop injection.
 * 
 * Key characteristics:
 * - No business logic or service imports
 * - All data and handlers injected via props
 * - Theme tokens required for styling
 * - Pure UI rendering only
 * 
 * @author QuietSpace Frontend Team
 * @version 1.0.0
 * @since 2026-02-24
 */

import { cx } from '@emotion/css';
import React, { PureComponent, ReactNode } from 'react';

import type {
  IPureUserListProps,
  IPureUserListState,
  IUserItem
} from './interfaces/IPureUserList';
import {
  createUserListStyles,
  emptyState,
  header,
  list,
  loadingOverlay,
  searchContainer,
  searchInput,
  userItem
} from './styles/PureUserList.styles';

import { LoadingSpinner } from '../../feedback/LoadingSpinner';
import { Text } from '../../typography/Text';
import { PureUserCard } from '../PureUserCard';

/**
 * PureUserList class component with enterprise patterns
 * 
 * This component contains NO business logic - only UI rendering.
 * All user list logic is handled by the parent container.
 */
class PureUserList extends PureComponent<IPureUserListProps, IPureUserListState> {

  /**
   * Default props for the component
   */
  static defaultProps: Partial<IPureUserListProps> = {
    showHeader: true,
    showSearch: true,
    showAvatars: true,
    layout: 'default',
    className: '',
    testId: 'pure-user-list'
  };

  /**
   * Constructor with proper initialization
   * @param {IPureUserListProps} props - Component props
   */
  constructor(props: IPureUserListProps) {
    super(props);

    this.state = {
      searchQuery: '',
      selectedUserId: this.props.selectedUserId || null
    };

    // Explicit method binding for enterprise patterns
    this.handleSearchChange = this.handleSearchChange.bind(this);
    this.handleSearchSubmit = this.handleSearchSubmit.bind(this);
    this.handleUserSelect = this.handleUserSelect.bind(this);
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
  public override componentDidUpdate(prevProps: IPureUserListProps): void {
    // Handle prop changes
    if (prevProps.selectedUserId !== this.props.selectedUserId) {
      this.setState({ selectedUserId: this.props.selectedUserId || null });
    }
  }

  /**
   * Validates component props
   * @throws {Error} When required props are missing
   */
  private validateProps(): void {
    const { theme } = this.props;

    if (!theme) {
      throw new Error('PureUserList: theme prop is required for enterprise consistency');
    }
  }

  /**
   * Handles search input changes
   * @param {React.ChangeEvent<HTMLInputElement>} event - Input change event
   */
  private handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const searchQuery = event.target.value;
    this.setState({ searchQuery });

    // Notify parent of search change
    if (this.props.onSearchChange) {
      this.props.onSearchChange(searchQuery);
    }
  };

  /**
   * Handles search form submission
   * @param {React.FormEvent} event - Form submit event
   */
  private handleSearchSubmit = (event: React.FormEvent): void => {
    event.preventDefault();

    // Notify parent of search submit
    if (this.props.onSearchSubmit) {
      this.props.onSearchSubmit(this.state.searchQuery);
    }
  };

  /**
   * Handles user selection
   * @param {string} userId - User ID
   */
  private handleUserSelect = (userId: string): void => {
    this.setState({ selectedUserId: userId });

    // Notify parent of user selection
    if (this.props.onUserSelect) {
      this.props.onUserSelect(userId);
    }
  };

  /**
   * Filters users based on search query
   * @returns {IUserItem[]} Filtered user list
   */
  private getFilteredUsers = (): IUserItem[] => {
    const { users } = this.props;
    const { searchQuery } = this.state;

    if (!searchQuery.trim()) {
      return users || [];
    }

    return (users || []).filter((user: IUserItem) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.bio?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.location?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  /**
   * Renders loading state
   * @returns {ReactNode} Loading component
   */
  private renderLoading(): ReactNode {
    const { theme } = this.props;
    const loadingStyles = loadingOverlay({ theme });

    return (
      <div className={loadingStyles}>
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  /**
   * Renders empty state
   * @returns {ReactNode} Empty state component
   */
  private renderEmpty(): ReactNode {
    const { theme, emptyMessage } = this.props;
    const emptyStyles = emptyState({ theme });

    return (
      <div className={emptyStyles}>
        <Text variant="body2" color="secondary">
          {emptyMessage || 'No users found'}
        </Text>
      </div>
    );
  }

  /**
   * Renders header section
   * @returns {ReactNode} Header component
   */
  private renderHeader(): ReactNode {
    const { theme, title, showHeader, userCount } = this.props;

    if (!showHeader) return null;

    const headerStyles = header({ theme });
    const titleStyles = title({ theme });

    return (
      <div className={headerStyles}>
        <div className={titleStyles}>
          <Text variant="h3" size="lg">
            {title || 'Users'}
            {userCount !== undefined && ` (${userCount})`}
          </Text>
        </div>
      </div>
    );
  }

  /**
   * Renders search input
   * @returns {ReactNode} Search component
   */
  private renderSearch(): ReactNode {
    const { theme, showSearch, placeholder } = this.props;
    const { searchQuery } = this.state;

    if (!showSearch) return null;

    const searchContainerStyles = searchContainer({ theme });
    const searchInputStyles = searchInput({ theme });

    return (
      <div className={searchContainerStyles}>
        <form onSubmit={this.handleSearchSubmit}>
          <input
            type="text"
            value={searchQuery}
            onChange={this.handleSearchChange}
            placeholder={placeholder || 'Search users...'}
            className={searchInputStyles}
            aria-label="Search users"
          />
        </form>
      </div>
    );
  }

  /**
   * Renders user list
   * @returns {ReactNode} User list component
   */
  private renderUserList(): ReactNode {
    const { theme, userCardProps, layout } = this.props;
    const { selectedUserId } = this.state;
    const filteredUsers = this.getFilteredUsers();

    if (filteredUsers.length === 0) {
      return this.renderEmpty();
    }

    const listStyles = list({ theme, layout });

    return (
      <div className={listStyles}>
        {filteredUsers.map((user) => (
          <div key={user.id} className={userItem({ theme })}>
            <PureUserCard
              theme={theme}
              user={user}
              variant={userCardProps?.variant}
              showAvatar={userCardProps?.showAvatar}
              showBio={userCardProps?.showBio}
              showStatus={userCardProps?.showStatus}
              showActions={userCardProps?.showActions}
              avatarSize={userCardProps?.avatarSize}
              onUserClick={this.handleUserSelect}
              onFollow={userCardProps?.onFollow}
              onUnfollow={userCardProps?.onUnfollow}
              onMessage={userCardProps?.onMessage}
            />
          </div>
        ))}
      </div>
    );
  };

  /**
   * Renders component content
   * @returns {ReactNode} Rendered component
   */
  public override render(): ReactNode {
    const { theme, className, testId, isLoading, children } = this.props;

    const listStyles = createUserListStyles({ theme });

    if (isLoading) {
      return this.renderLoading();
    }

    return (
      <div className={cx(listStyles, className)} data-testid={testId}>
        {this.renderHeader()}
        {this.renderSearch()}
        {this.renderUserList()}
        {children}
      </div>
    );
  }
}

export default PureUserList;
