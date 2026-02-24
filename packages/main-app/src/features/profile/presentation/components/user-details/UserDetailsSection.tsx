/**
 * User Details Section Component - Enterprise Class-Based Implementation
 * 
 * This component displays user details including their username and bio.
 * It also renders user's avatar. The bio is derived based on type of user data provided.
 * 
 * Converted to class-based component following enterprise patterns with proper state management,
 * lifecycle handling, and @emotion/css styling with direct theme token usage.
 * 
 * @author QuietSpace Frontend Team
 * @version 2.0.0
 * @since 2025-01-01
 */

import React, { PureComponent, ReactNode } from 'react';
import { cx } from '@emotion/css';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { UserProfileResponse, UserResponse } from '@/features/profile/data/models/user';
import { isUserProfile } from '@/shared/utils/typeUtils';

/**
 * Props for UserDetailsSection component
 */
interface IUserDetailsSectionProps {
    /** User data object - either UserResponse or UserProfileResponse */
    user: UserResponse | UserProfileResponse;
    /** Theme tokens for styling - REQUIRED for enterprise consistency */
    theme: ThemeTokens;
    /** Additional CSS classes */
    className?: string;
    /** Test ID for testing infrastructure */
    testId?: string;
    /** Avatar size variant */
    avatarSize?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    /** Whether to show the avatar */
    showAvatar?: boolean;
    /** Maximum number of lines for bio text */
    maxBioLines?: number;
}

/**
 * State for UserDetailsSection component
 */
interface IUserDetailsSectionState {
    /** User bio text */
    bio: string;
    /** Whether bio is expanded */
    isBioExpanded: boolean;
    /** Error state */
    error: Error | null;
}

/**
 * Creates user details section container styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for container styling
 */
const createContainerStyles = (theme: ThemeTokens): string => css`
  padding: ${theme.spacing.md};
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  background: ${theme.colors.background.primary};
  border-radius: ${theme.radius.md};
  border: 1px solid ${theme.colors.border};
`;

/**
 * Creates user details section header styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for header styling
 */
const createHeaderStyles = (theme: ThemeTokens): string => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${theme.spacing.sm};
`;

/**
 * Creates user details section title styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for title styling
 */
const createTitleStyles = (theme: ThemeTokens): string => css`
  font-size: ${theme.typography.fontSize.xl};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text.primary};
  margin: 0;
  line-height: ${theme.typography.lineHeight.tight};
`;

/**
 * Creates user details section content styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for content styling
 */
const createContentStyles = (theme: ThemeTokens): string => css`
  margin-top: ${theme.spacing.sm};
  color: ${theme.colors.text.secondary};
  line-height: ${theme.typography.lineHeight.relaxed};
`;

/**
 * Creates avatar styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {string} size - Avatar size
 * @returns {string} CSS string for avatar styling
 */
const createAvatarStyles = (theme: ThemeTokens, size: string = 'md'): string => css`
  width: ${size === 'xs' ? theme.spacing['3xl'] :
        size === 'sm' ? theme.spacing['4xl'] :
            size === 'md' ? theme.spacing['5xl'] :
                size === 'lg' ? theme.spacing['6xl'] :
                    theme.spacing['7xl']};
  height: ${size === 'xs' ? theme.spacing['3xl'] :
        size === 'sm' ? theme.spacing['4xl'] :
            size === 'md' ? theme.spacing['5xl'] :
                size === 'lg' ? theme.spacing['6xl'] :
                    theme.spacing['7xl']};
  border-radius: 50%;
  background: ${theme.colors.background.tertiary};
  border: 2px solid ${theme.colors.border};
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${theme.typography.fontSize.lg};
  color: ${theme.colors.text.muted};
  transition: all 0.2s ease-in-out;

  &:hover {
    border-color: ${theme.colors.brand?.['500']};
    transform: scale(1.05);
  }
`;

/**
 * Creates bio text styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @param {number} maxLines - Maximum number of lines
 * @param {boolean} isExpanded - Whether bio is expanded
 * @returns {string} CSS string for bio styling
 */
const createBioStyles = (theme: ThemeTokens, maxLines: number = 4, isExpanded: boolean = false): string => css`
  white-space: pre-wrap;
  line-height: ${theme.typography.lineHeight.relaxed};
  display: -webkit-box;
  ${!isExpanded ? css`
    -webkit-line-clamp: ${maxLines};
    -webkit-box-orient: vertical;
    overflow: hidden;
  ` : css`
    -webkit-line-clamp: unset;
  `}
`;

/**
 * Creates expand button styles
 * @param {ThemeTokens} theme - Theme tokens object
 * @returns {string} CSS string for expand button styling
 */
const createExpandButtonStyles = (theme: ThemeTokens): string => css`
  background: none;
  border: none;
  color: ${theme.colors.brand?.['500']};
  font-size: ${theme.typography.fontSize.sm};
  cursor: pointer;
  padding: ${theme.spacing.xs} 0;
  margin-top: ${theme.spacing.xs};
  text-decoration: underline;
  transition: color 0.2s ease-in-out;

  &:hover {
    color: ${theme.colors.brand?.['600']};
  }

  &:focus {
    outline: 2px solid ${theme.colors.brand?.['500']};
    outline-offset: 2px;
  }
`;

/**
 * UserDetailsSection class component with enterprise patterns
 */
class UserDetailsSection extends PureComponent<IUserDetailsSectionProps, IUserDetailsSectionState> {

    /**
     * Default props for the component
     */
    static defaultProps: Partial<IUserDetailsSectionProps> = {
        avatarSize: 'md',
        showAvatar: true,
        maxBioLines: 4,
        className: '',
        testId: 'user-details-section'
    };

    /**
     * Constructor with proper initialization
     * @param {IUserDetailsSectionProps} props - Component props
     */
    constructor(props: IUserDetailsSectionProps) {
        super(props);

        const { user } = props;
        const bio = isUserProfile(user) ? user.settings.bio : (user as UserResponse).bio;

        this.state = {
            bio: bio || '',
            isBioExpanded: false,
            error: null
        };

        // Explicit method binding for enterprise patterns
        this.toggleBioExpansion = this.toggleBioExpansion.bind(this);
        this.handleError = this.handleError.bind(this);
    }

    /**
     * Component did mount lifecycle
     */
    public componentDidMount(): void {
        // Validate props
        this.validateProps();
    }

    /**
     * Component did update lifecycle
     * @param {IUserDetailsSectionProps} prevProps - Previous props
     */
    public componentDidUpdate(prevProps: IUserDetailsSectionProps): void {
        const { user } = this.props;
        const { user: prevUser } = prevProps;

        // Update bio if user data changes
        if (user !== prevUser) {
            try {
                const newBio = isUserProfile(user) ? user.settings.bio : (user as UserResponse).bio;
                if (newBio !== this.state.bio) {
                    this.safeSetState({
                        bio: newBio || '',
                        isBioExpanded: false // Reset expansion when bio changes
                    });
                }
            } catch (error) {
                this.handleError(error as Error);
            }
        }
    }

    /**
     * Validates component props
     * @throws {Error} When required props are missing
     */
    private validateProps(): void {
        const { theme, user } = this.props;

        if (!theme) {
            throw new Error('UserDetailsSection: theme prop is required for enterprise consistency');
        }

        if (!user) {
            throw new Error('UserDetailsSection: user prop is required');
        }
    }

    /**
     * Toggles bio expansion state
     */
    private toggleBioExpansion = (): void => {
        this.setState(prevState => ({
            isBioExpanded: !prevState.isBioExpanded
        }));
    };

    /**
     * Handles errors with proper logging
     * @param {Error} error - Error to handle
     */
    private handleError = (error: Error): void => {
        console.error('UserDetailsSection: Error processing user data', error);
        this.setState({ error });
    };

    /**
     * Renders user avatar
     * @returns {ReactNode} Avatar component
     */
    private renderAvatar(): ReactNode {
        const { user, theme, avatarSize, showAvatar } = this.props;

        if (!showAvatar) return null;

        const avatarStyles = createAvatarStyles(theme, avatarSize);
        const userAvatar = isUserProfile(user) ? user.avatar : (user as UserResponse).avatar;
        const userName = isUserProfile(user) ? user.username : (user as UserResponse).username;

        if (userAvatar) {
            return (
                <img
                    className={avatarStyles}
                    src={userAvatar}
                    alt={`${userName} avatar`}
                    onError={(e) => {
                        // Fallback to initials on image error
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        const fallback = target.nextElementSibling as HTMLDivElement;
                        if (fallback) fallback.style.display = 'flex';
                    }}
                />
            );
        }

        // Fallback to initials
        const initials = userName
            .split(' ')
            .map(word => word.charAt(0).toUpperCase())
            .slice(0, 2)
            .join('');

        return (
            <div className={avatarStyles}>
                {initials}
            </div>
        );
    }

    /**
     * Renders bio text with expand/collapse functionality
     * @returns {ReactNode} Bio component
     */
    private renderBio(): ReactNode {
        const { theme, maxBioLines } = this.props;
        const { bio, isBioExpanded } = this.state;

        if (!bio) return null;

        const bioStyles = createBioStyles(theme, maxBioLines, isBioExpanded);
        const shouldShowExpandButton = bio.length > 100; // Arbitrary threshold for showing expand button

        return (
            <div>
                <div className={bioStyles}>
                    {bio}
                </div>
                {shouldShowExpandButton && (
                    <button
                        className={createExpandButtonStyles(theme)}
                        onClick={this.toggleBioExpansion}
                        aria-expanded={isBioExpanded}
                        aria-label={isBioExpanded ? 'Collapse bio' : 'Expand bio'}
                    >
                        {isBioExpanded ? 'Show less' : 'Show more'}
                    </button>
                )}
            </div>
        );
    }

    /**
     * Renders error message if present
     * @returns {ReactNode | null} Error message component
     */
    private renderError(): ReactNode | null {
        const { error } = this.state;

        if (!error) return null;

        return (
            <div
                className={css`
                    color: ${this.props.theme.colors.error?.['500']};
                    font-size: ${this.props.theme.typography.fontSize.sm};
                    padding: ${this.props.theme.spacing.sm};
                    background: ${this.props.theme.colors.error?.['50']};
                    border: 1px solid ${this.props.theme.colors.error?.['200']};
                    border-radius: ${this.props.theme.radius.sm};
                    margin-top: ${this.props.theme.spacing.sm};
                `}
            >
                Error loading user details: {error.message}
            </div>
        );
    }

    /**
     * Renders the component content
     * @returns {ReactNode} Rendered component
     */
    public render(): ReactNode {
        const { user, className, testId, theme } = this.props;
        const { error } = this.state;

        // Create styles using theme
        const containerStyles = createContainerStyles(theme);
        const headerStyles = createHeaderStyles(theme);
        const titleStyles = createTitleStyles(theme);
        const contentStyles = createContentStyles(theme);

        const userName = isUserProfile(user) ? user.username : (user as UserResponse).username;

        return (
            <div
                className={cx(containerStyles, className)}
                data-testid={testId}
                data-username={userName}
            >
                {/* Header with title and avatar */}
                <div className={headerStyles}>
                    <h2 className={titleStyles}>{userName}</h2>
                    {this.renderAvatar()}
                </div>

                {/* Bio content */}
                <div className={contentStyles}>
                    {this.renderBio()}
                </div>

                {/* Error display */}
                {this.renderError()}
            </div>
        );
    }
}

export default UserDetailsSection;