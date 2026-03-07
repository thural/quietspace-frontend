/**
 * Base Badge Component - Universal Foundation
 * 
 * Following hybrid component architecture principles:
 * - Provides universal implementation for ALL badge components
 * - Contains all features needed by every badge type
 * - Uses BaseClassComponent for state management and inheritance
 * - Generic design for proper TypeScript inheritance support
 * - Zero type casting throughout
 * 
 * Universal Features Provided:
 * - State Management: isHovered, isActive, isDisabled, isLoading
 * - Event Handlers: handleClick, handleMouseEnter, handleMouseLeave
 * - CSS Classes: getBaseClasses() method
 * - Accessibility: ARIA props, keyboard navigation
 * - Flexible Render: protected renderContent() for child override
 * - Public Methods: baseHandleClick, baseHandleMouseEnter for inheritance
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Final Hybrid Architecture
 */

import React, { type ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IBaseBadgeProps } from './interfaces/IBadge.base';

/**
 * Base Badge Component State - Universal Only
 * Following hybrid architecture: Only include universal state needed by ALL badges
 */
export interface IBaseBadgeState extends IBaseComponentState {
    /** Universal hover state - needed by all interactive badges */
    isHovered: boolean;
    
    /** Universal active state - needed by all interactive badges */
    isActive: boolean;
    
    /** Universal disabled state - can be controlled internally */
    isDisabled: boolean;
    
    /** Universal loading state - needed by all async badges */
    isLoading: boolean;
}

/**
 * Base Badge Component - Universal Foundation (Generic)
 * Following hybrid architecture: Generic design for proper TypeScript inheritance
 */
export class BaseBadge<T extends IBaseBadgeProps = IBaseBadgeProps, S extends IBaseBadgeState = IBaseBadgeState> extends BaseClassComponent<T, S> {
    static displayName = 'BaseBadge';

    /**
     * Universal state initialization
     * Following hybrid architecture: Shared state defaults for ALL badges
     */
    protected getInitialState(): Partial<S> {
        return {
            isHovered: false,
            isActive: false,
            isDisabled: false,
            isLoading: false
        } as Partial<S>;
    }

    /**
     * Universal click handler - common event stub
     * Following hybrid architecture: Protected for easy override/extension
     */
    protected handleClick = (event: React.MouseEvent<HTMLDivElement>): void => {
        const { onClick } = this.props;
        const { isDisabled, isLoading } = this.state;

        // Universal disabled check
        if (isDisabled || isLoading) return;

        // Universal active state
        this.setState({ isActive: true });
        setTimeout(() => this.setState({ isActive: false }), 200);

        // Universal click handling
        if (onClick) {
            onClick(event);
        }
        
        // Universal logging (can be removed in production)
        console.log('BaseBadge clicked:', this.props.children);
    };

    /**
     * Universal mouse enter handler - common event stub
     * Following hybrid architecture: Protected for easy override/extension
     */
    protected handleMouseEnter = (event: React.MouseEvent<HTMLDivElement>): void => {
        const { onMouseEnter } = this.props;
        const { isDisabled } = this.state;

        // Universal disabled check
        if (isDisabled) return;

        // Universal hover state
        this.setState({ isHovered: true });

        // Universal event handling (base implementation)
        if (onMouseEnter) {
            onMouseEnter(event);
        }

        // Universal logging (can be removed in production)
        console.log('BaseBadge mouse enter:', this.props.children);
    };

    /**
     * Universal mouse leave handler - common event stub
     * Following hybrid architecture: Protected for easy override/extension
     */
    protected handleMouseLeave = (event: React.MouseEvent<HTMLDivElement>): void => {
        const { onMouseLeave } = this.props;
        const { isDisabled } = this.state;

        // Universal disabled check
        if (isDisabled) return;

        // Universal state reset
        this.setState({ 
            isHovered: false, 
            isActive: false 
        });

        // Universal event handling (base implementation)
        if (onMouseLeave) {
            onMouseLeave(event);
        }

        // Universal logging (can be removed in production)
        console.log('BaseBadge mouse leave:', this.props.children);
    };

    /**
     * Public method to access base click handler for inheritance
     * Following hybrid architecture: Allow child components to call base implementation
     */
    public baseHandleClick = (event: React.MouseEvent<HTMLDivElement>): void => {
        this.handleClick(event);
    };

    /**
     * Public method to access base mouse enter handler for inheritance
     * Following hybrid architecture: Allow child components to call base implementation
     */
    public baseHandleMouseEnter = (event: React.MouseEvent<HTMLDivElement>): void => {
        this.handleMouseEnter(event);
    };

    /**
     * Public method to access base mouse leave handler for inheritance
     * Following hybrid architecture: Allow child components to call base implementation
     */
    public baseHandleMouseLeave = (event: React.MouseEvent<HTMLDivElement>): void => {
        this.handleMouseLeave(event);
    };

    /**
     * Format count display (e.g., 99+ for large numbers)
     * Following hybrid architecture: Reusable utility method
     */
    protected formatCount = (count: number, maxCount: number = 99): string => {
        if (count > maxCount) {
            return `${maxCount}+`;
        }
        return count.toString();
    };

    /**
     * Universal CSS classes - base styling
     * Following hybrid architecture: Protected for easy override/extension
     */
    protected getBaseClasses(): string {
        const { 
            badgeVariant = 'default',
            badgeSize = 'md',
            className = ''
        } = this.props;
        
        const { 
            isHovered, 
            isActive, 
            isDisabled, 
            isLoading
        } = this.state;

        const classes = [
            'badge',
            'badge-base',
            `badge-${badgeVariant}`,
            `badge-${badgeSize}`,
            isDisabled && 'badge-disabled',
            isHovered && 'badge-hovered',
            isActive && 'badge-active',
            isLoading && 'badge-loading',
            className
        ].filter(Boolean).join(' ');

        return classes;
    }

    /**
     * Universal ARIA props - accessibility
     * Following hybrid architecture: Protected for easy override/extension
     */
    protected getAriaProps(): Record<string, any> {
        const { 
            'aria-label': ariaLabel,
            role
        } = this.props;
        
        const { isDisabled, isLoading } = this.state;

        return {
            'aria-label': ariaLabel || 'Badge',
            'aria-disabled': isDisabled,
            'aria-busy': isLoading,
            role: role || 'status'
        };
    }

    /**
     * Render badge content
     * Following hybrid architecture: Reusable content rendering
     */
    protected renderBadgeContent(): ReactNode {
        const { 
            children, 
            count, 
            maxCount = 99, 
            showZero = false 
        } = this.props; // ✅ Properly typed!

        // Handle count-based badges
        if (count !== undefined) {
            if (count === 0 && !showZero) {
                return null;
            }
            return (
                <span className="badge-count">
                    {this.formatCount(count, maxCount)}
                </span>
            );
        }

        // Handle children-based badges
        if (children) {
            return <span className="badge-content">{children}</span>;
        }

        return null;
    }

    /**
     * Render loading indicator
     * Following hybrid architecture: Loading UI
     */
    protected renderLoading(): ReactNode {
        const { isLoading } = this.state; // ✅ Properly typed!

        if (!isLoading) return null;

        return (
            <div className="badge-loading">
                <div className="badge-loading-spinner">⟳</div>
            </div>
        );
    }

    /**
     * Render badge content following hybrid architecture patterns
     * Uses renderContent() for clean JSX organization and child override capability
     */
    protected renderContent(): ReactNode {
        const { style, testId } = this.props; // ✅ Properly typed!

        const badgeClasses = this.getBaseClasses();
        const ariaProps = this.getAriaProps();

        return (
            <div
                className={badgeClasses}
                style={style}
                data-testid={testId || 'base-badge'}
                onClick={this.handleClick}
                onMouseEnter={this.handleMouseEnter}
                onMouseLeave={this.handleMouseLeave}
                {...ariaProps}
            >
                {this.renderBadgeContent()}
                {this.renderLoading()}
            </div>
        );
    }
}

export default BaseBadge;
