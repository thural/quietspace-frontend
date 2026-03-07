/**
 * Base Avatar Component - Universal Foundation
 * 
 * Following hybrid component architecture principles:
 * - Provides universal implementation for ALL avatar components
 * - Contains all features needed by every avatar type
 * - Uses BaseClassComponent for state management and inheritance
 * - Generic design for proper TypeScript inheritance support
 * - Zero type casting throughout
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Final Hybrid Architecture
 */

import React, { type ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IBaseAvatarProps } from './interfaces/IAvatar.base';

/**
 * Base Avatar Component State - Universal Only
 */
export interface IBaseAvatarState extends IBaseComponentState {
    isHovered: boolean;
    isActive: boolean;
    isDisabled: boolean;
    isLoading: boolean;
    imageError: boolean;
    imageLoading: boolean;
}

/**
 * Base Avatar Component - Universal Foundation (Generic)
 */
export class BaseAvatar<T extends IBaseAvatarProps = IBaseAvatarProps, S extends IBaseAvatarState = IBaseAvatarState> extends BaseClassComponent<T, S> {
    static displayName = 'BaseAvatar';

    protected getInitialState(): Partial<S> {
        return {
            isHovered: false,
            isActive: false,
            isDisabled: false,
            isLoading: false,
            imageError: false,
            imageLoading: false
        } as Partial<S>;
    }

    protected handleClick = (event: React.MouseEvent<HTMLDivElement>): void => {
        const { onClick } = this.props;
        const { isDisabled, isLoading } = this.state;

        if (isDisabled || isLoading) return;

        this.setState({ isActive: true });
        setTimeout(() => this.setState({ isActive: false }), 200);

        if (onClick) {
            onClick(event);
        }
    };

    protected handleMouseEnter = (event: React.MouseEvent<HTMLDivElement>): void => {
        const { onMouseEnter, onHoverEnter } = this.props;
        const { isDisabled } = this.state;

        if (isDisabled) return;

        this.setState({ isHovered: true });

        if (onMouseEnter) {
            onMouseEnter(event);
        }

        if (onHoverEnter) {
            onHoverEnter();
        }
    };

    protected handleMouseLeave = (event: React.MouseEvent<HTMLDivElement>): void => {
        const { onMouseLeave, onHoverLeave } = this.props;
        const { isDisabled } = this.state;

        if (isDisabled) return;

        this.setState({ 
            isHovered: false, 
            isActive: false 
        });

        if (onMouseLeave) {
            onMouseLeave(event);
        }

        if (onHoverLeave) {
            onHoverLeave();
        }
    };

    protected handleImageLoad = (): void => {
        this.setState({ 
            imageLoading: false, 
            imageError: false 
        });
    };

    protected handleImageError = (): void => {
        this.setState({ 
            imageLoading: false, 
            imageError: true 
        });
    };

    public baseHandleClick = (event: React.MouseEvent<HTMLDivElement>): void => {
        this.handleClick(event);
    };

    public baseHandleMouseEnter = (event: React.MouseEvent<HTMLDivElement>): void => {
        this.handleMouseEnter(event);
    };

    public baseHandleMouseLeave = (event: React.MouseEvent<HTMLDivElement>): void => {
        this.handleMouseLeave(event);
    };

    protected getInitials = (text: string): string => {
        if (!text) return '';
        
        const words = text.trim().split(' ');
        if (words.length >= 2) {
            return words[0][0] + words[words.length - 1][0];
        }
        
        return words[0].substring(0, 2).toUpperCase();
    };

    protected generateBackgroundColor = (text: string): string => {
        if (!text) return '#6b7280';
        
        let hash = 0;
        for (let i = 0; i < text.length; i++) {
            hash = text.charCodeAt(i) + ((hash << 5) - hash);
        }
        
        const colors = [
            '#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16', 
            '#22c55e', '#10b981', '#14b8a6', '#06b6d4', '#0ea5e9',
            '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7', '#d946ef',
            '#ec4899', '#f43f5e'
        ];
        
        return colors[Math.abs(hash) % colors.length];
    };

    protected getBaseClasses(): string {
        const { 
            avatarVariant = 'circle',
            avatarSize = 'md',
            showStatus = false,
            className = ''
        } = this.props;
        
        const { 
            isHovered, 
            isActive, 
            isDisabled, 
            isLoading,
            imageError
        } = this.state;

        const classes = [
            'avatar',
            'avatar-base',
            `avatar-${avatarVariant}`,
            `avatar-${avatarSize}`,
            showStatus && 'avatar-with-status',
            isDisabled && 'avatar-disabled',
            isHovered && 'avatar-hovered',
            isActive && 'avatar-active',
            isLoading && 'avatar-loading',
            imageError && 'avatar-error',
            className
        ].filter(Boolean).join(' ');

        return classes;
    }

    protected getAriaProps(): Record<string, any> {
        const { 
            'aria-label': ariaLabel,
            role
        } = this.props;
        
        const { isDisabled, isLoading } = this.state;

        return {
            'aria-label': ariaLabel || this.props.alt || 'Avatar',
            'aria-disabled': isDisabled,
            'aria-busy': isLoading,
            role: role || 'img',
            tabIndex: isDisabled ? -1 : 0
        };
    }

    protected renderImage(): ReactNode {
        const { src, alt } = this.props;
        const { imageError, imageLoading } = this.state;

        if (!src || imageError) return null;

        return (
            <img
                className="avatar-image"
                src={src}
                alt={alt || 'Avatar'}
                onLoad={this.handleImageLoad}
                onError={this.handleImageError}
                style={{ display: imageLoading ? 'none' : 'block' }}
            />
        );
    }

    protected renderFallback(): ReactNode {
        const { 
            fallback = 'initials', 
            fallbackText, 
            backgroundColor,
            textColor
        } = this.props;
        const { imageError } = this.state;

        if (!imageError && this.props.src && !this.state.imageError) return null;

        const bgColor = backgroundColor || this.generateBackgroundColor(fallbackText || '');
        const txtColor = textColor || '#ffffff';

        switch (fallback) {
            case 'initials':
                const initials = this.getInitials(fallbackText || '');
                return (
                    <div 
                        className="avatar-fallback avatar-initials"
                        style={{ backgroundColor: bgColor, color: txtColor }}
                    >
                        {initials}
                    </div>
                );
            
            case 'icon':
                return (
                    <div 
                        className="avatar-fallback avatar-icon"
                        style={{ backgroundColor: bgColor, color: txtColor }}
                    >
                        👤
                    </div>
                );
            
            case 'placeholder':
            default:
                return (
                    <div 
                        className="avatar-fallback avatar-placeholder"
                        style={{ backgroundColor: bgColor, color: txtColor }}
                    >
                        <div className="avatar-placeholder-icon">👤</div>
                    </div>
                );
        }
    }

    protected renderStatus(): ReactNode {
        const { 
            showStatus = false, 
            statusColor = '#10b981', 
            statusPosition = 'bottom-right' 
        } = this.props;

        if (!showStatus) return null;

        const statusClasses = [
            'avatar-status',
            `avatar-status-${statusPosition}`
        ].filter(Boolean).join(' ');

        return (
            <div 
                className={statusClasses}
                style={{ backgroundColor: statusColor }}
            />
        );
    }

    protected renderLoading(): ReactNode {
        const { isLoading } = this.state;

        if (!isLoading) return null;

        return (
            <div className="avatar-loading">
                <div className="avatar-loading-spinner">⟳</div>
            </div>
        );
    }

    protected renderContent(): ReactNode {
        const { style, testId } = this.props;

        const avatarClasses = this.getBaseClasses();
        const ariaProps = this.getAriaProps();

        return (
            <div
                className={avatarClasses}
                style={style}
                data-testid={testId || 'base-avatar'}
                onClick={this.handleClick}
                onMouseEnter={this.handleMouseEnter}
                onMouseLeave={this.handleMouseLeave}
                {...ariaProps}
            >
                {this.renderImage()}
                {this.renderFallback()}
                {this.renderStatus()}
                {this.renderLoading()}
            </div>
        );
    }
}

export default BaseAvatar;
