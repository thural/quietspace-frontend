import React from 'react';
import { BaseClassComponent, IBaseComponentProps } from '../../base/BaseClassComponent';
import { IConsolidatedUserAvatarProps, IConsolidatedUserAvatarState } from './interfaces/IConsolidatedUserAvatar';
import {
    createUserAvatarContainerStyles,
    createUserAvatarImageStyles,
    createUserAvatarTextStyles,
    createUserAvatarStatusStyles,
    createUserAvatarResponsiveStyles
} from './styles/ConsolidatedUserAvatar.styles';

/**
 * Consolidated User Avatar Component
 * 
 * Enterprise-grade avatar component that combines the best features from multiple avatar implementations.
 * 
 * Features:
 * - Photo display with fallback to initials
 * - Multiple size options (xs, sm, md, lg, xl)
 * - Shape variants (circle, square, rounded)
 * - Online status indicators
 * - Click interactions and hover effects
 * - Responsive design
 * - Accessibility features
 * - Theme integration with Emotion CSS
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */
export class ConsolidatedUserAvatar extends BaseClassComponent<IConsolidatedUserAvatarProps, IConsolidatedUserAvatarState> {

    protected override getInitialState(): Partial<IConsolidatedUserAvatarState> {
        return {
            isImageLoading: false,
            isImageError: false,
            isHovered: false,
        };
    }

    /**
     * Get user initials for fallback display
     */
    private getUserInitials = (): string => {
        const { user } = this.props;
        if (!user) return '?';

        // Try different name fields in order of preference
        if (user.firstName && user.lastName) {
            return `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
        }
        if (user.username) {
            return user.username.slice(0, 2).toUpperCase();
        }
        if (user.email) {
            return user.email.slice(0, 2).toUpperCase();
        }
        return '??';
    };

    /**
     * Handle mouse enter
     */
    private handleMouseEnter = (): void => {
        this.safeSetState({ isHovered: true });
    };

    /**
     * Handle mouse leave
     */
    private handleMouseLeave = (): void => {
        this.safeSetState({ isHovered: false });
    };

    /**
     * Handle image load success
     */
    private handleImageLoad = (): void => {
        this.safeSetState({ isImageLoading: false, isImageError: false });
    };

    /**
     * Handle image load error
     */
    private handleImageError = (): void => {
        this.safeSetState({ isImageLoading: false, isImageError: true });
    };

    /**
     * Handle click
     */
    private handleClick = (): void => {
        const { onClick } = this.props;
        if (onClick) {
            onClick();
        }
    };

    protected override renderContent(): React.ReactNode {
        const {
            user,
            size = 'md',
            shape = 'circle',
            showStatus = false,
            showName = true,
            showUsername = false,
            className = '',
            testId,
            onClick,
            style
        } = this.props;

        const { isImageLoading, isImageError, isHovered } = this.state;
        const hasImage = !!user?.avatar;
        const initials = this.getUserInitials();

        return (
            <div
                css={[
                    createUserAvatarContainerStyles(this.getTheme(), size, shape, hasImage),
                    createUserAvatarResponsiveStyles(this.getTheme())
                ]}
                className={className}
                data-testid={testId}
                onMouseEnter={this.handleMouseEnter}
                onMouseLeave={this.handleMouseLeave}
                onClick={this.handleClick}
                style={style}
                role="button"
                tabIndex={onClick ? 0 : -1}
                aria-label={`${user?.username || user?.email || 'User'} avatar`}
            >
                {/* Avatar Image */}
                {hasImage ? (
                    <img
                        src={user.avatar}
                        alt={`${user?.username || user?.email || 'User'} avatar`}
                        css={createUserAvatarImageStyles(this.getTheme(), size)}
                        onLoad={this.handleImageLoad}
                        onError={this.handleImageError}
                    />
                ) : (
                    <div
                        css={createUserAvatarTextStyles(this.getTheme(), size)}
                    >
                        {initials}
                    </div>
                )}

                {/* Status Indicator */}
                {showStatus && user?.status && (
                    <div css={createUserAvatarStatusStyles(this.getTheme())}>
                        <div css={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: this.getStatusColor(user.status) }} />
                    </div>
                )}

                {/* User Info */}
                {(showName || showUsername) && (
                    <div css={{ marginLeft: this.getTheme().spacing.md }}>
                        {showName && (
                            <div css={{ fontSize: this.getTheme().typography.fontSize.sm, color: this.getTheme().colors.text.primary, fontWeight: this.getTheme().typography.fontWeight.medium }}>
                                {user.firstName && user.lastName ? `${user.firstName} ${user.lastName}` : user.username || user.email}
                            </div>
                        )}
                        {showUsername && user.username && (
                            <div css={{ fontSize: this.getTheme().typography.fontSize.xs, color: this.getTheme().colors.text.secondary }}>
                                @{user.username}
                            </div>
                        )}
                    </div>
                )}
            </div>
        );
    }

    /**
     * Get theme object with fallback
     */
    private getTheme = (): any => {
        try {
            return (this as any).useTheme?.() || {
                colors: { primary: '#000' },
                typography: { fontFamily: { primary: 'Arial, sans-serif' } },
                animation: { duration: { fast: '0.15s' }, easing: { ease: 'ease' } },
                spacing: { md: '16px' },
                radius: { md: '8px' },
                shadows: { md: '0 4px 12px rgba(0,0,0,0.1)' },
                breakpoints: { md: '768px' }
            };
        } catch {
            // Fallback theme if useTheme is not available
            return {
                colors: { primary: '#000' },
                typography: { fontFamily: { primary: 'Arial, sans-serif' } },
                animation: { duration: { fast: '0.15s' }, easing: { ease: 'ease' } },
                spacing: { md: '16px' },
                radius: { md: '8px' },
                shadows: { md: '0 4px 12px rgba(0,0,0,0.1)' },
                breakpoints: { md: '768px' }
            };
        }
    };

    /**
     * Get status color based on user status
     */
    private getStatusColor = (status: string): string => {
        const statusColors = {
            online: '#10b981',
            offline: '#6b7280',
            away: '#f59e0b',
            busy: '#ef4444',
            invisible: 'transparent'
        };
        return statusColors[status as keyof typeof statusColors] || statusColors.offline;
    };
}

export default ConsolidatedUserAvatar;
