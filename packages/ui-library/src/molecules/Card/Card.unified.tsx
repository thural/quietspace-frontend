/**
 * Unified Card Component
 * 
 * Revolutionary unified component with most commonly used features
 * for optimal bundle size and developer experience.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Enhanced Tree-Shakable Architecture
 */

import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IBaseCardProps } from './interfaces/ICard.base';
import type { IInteractiveCardProps } from './interfaces/ICard.interactive';

/**
 * Unified Card Component Props - Most Common Features Only
 * Combines Base + Interactive features for optimal bundle size
 */
export interface ICardProps extends
    IBaseCardProps,
    IInteractiveCardProps {
    // Inherits ALL functionality from base interfaces
}

/**
 * Unified Card Component State
 */
export interface ICardState extends IBaseComponentState {
    /** Whether card is currently hovered */
    isHovered?: boolean;

    /** Whether card is currently active (pressed) */
    isActive?: boolean;

    /** Whether card was recently clicked */
    isClicked?: boolean;
}

/**
 * Unified Card Component - Most Common Features
 */
export class Card extends BaseClassComponent<ICardProps, ICardState> {
    static displayName = 'Card';

    /**
     * Get initial state
     */
    protected getInitialState(): Partial<ICardState> {
        return {
            isHovered: false,
            isActive: false,
            isClicked: false
        };
    }

    /**
     * Handle mouse enter
     */
    private handleMouseEnter = (event: React.MouseEvent<HTMLDivElement>): void => {
        this.setState({ isHovered: true });

        // Call hover handler if available
        if (this.props.onCardHoverEnter) {
            this.props.onCardHoverEnter(event);
        }
    };

    /**
     * Handle mouse leave
     */
    private handleMouseLeave = (event: React.MouseEvent<HTMLDivElement>): void => {
        this.setState({ isHovered: false, isActive: false });

        // Call hover handler if available
        if (this.props.onCardHoverLeave) {
            this.props.onCardHoverLeave(event);
        }
    };

    /**
     * Handle mouse down
     */
    private handleMouseDown = (event: React.MouseEvent<HTMLDivElement>): void => {
        this.setState({ isActive: true });
    };

    /**
     * Handle mouse up
     */
    private handleMouseUp = (event: React.MouseEvent<HTMLDivElement>): void => {
        this.setState({ isActive: false });
    };

    /**
     * Handle click
     */
    private handleClick = (event: React.MouseEvent<HTMLDivElement>): void => {
        const { onClick, disabled } = this.props;

        // Prevent clicks if disabled
        if (disabled) {
            return;
        }

        this.setState({ isClicked: true });

        // Reset clicked state after animation
        setTimeout(() => {
            this.setState({ isClicked: false });
        }, 200);

        // Call click handler
        if (onClick) {
            onClick(event);
        }
    };

    /**
     * Handle double click
     */
    private handleDoubleClick = (event: React.MouseEvent<HTMLDivElement>): void => {
        // Note: onDoubleClick is not in unified interface
        // This would be available in combined components
        console.log('Card double clicked');
    };

    /**
     * Handle key down
     */
    private handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>): void => {
        const { onKeyDown } = this.props;

        if (onKeyDown) {
            // For unified card, we'll handle key events without type conversion
            console.log('Key pressed on card:', event.key);
        }

        // Handle Enter key for accessibility
        if (event.key === 'Enter' && this.props.onClick) {
            this.props.onClick(event as any);
        }
    };

    /**
     * Get card CSS classes
     */
    private getCardClasses(): string {
        const {
            cardVariant = 'default',
            size = 'md',
            disabled = false,
            className = '',
            hoverable = true
        } = this.props;

        const { isHovered, isActive, isClicked } = this.state;

        const classes = [
            'card',
            `card-${cardVariant}`,
            `card-${size}`,
            disabled && 'card-disabled',
            hoverable && isHovered && 'card-hovered',
            isActive && 'card-active',
            isClicked && 'card-clicked',
            className
        ].filter(Boolean).join(' ');

        return classes;
    };

    /**
     * Render card content
     */
    private renderCardContent(): ReactNode {
        const { children, title, subtitle, description } = this.props;

        return (
            <>
                {(title || subtitle || description) && (
                    <div className="card-content">
                        {title && (
                            <div className="card-title">
                                {title}
                            </div>
                        )}

                        {subtitle && (
                            <div className="card-subtitle">
                                {subtitle}
                            </div>
                        )}

                        {description && (
                            <div className="card-description">
                                {description}
                            </div>
                        )}
                    </div>
                )}

                {children && (
                    <div className="card-body">
                        {children}
                    </div>
                )}
            </>
        );
    };

    /**
     * Render content
     */
    protected renderContent(): ReactNode {
        const {
            disabled = false,
            testId = 'card',
            ariaLabel,
            role = 'article',
            tabIndex
        } = this.props;

        return (
            <div
                className={this.getCardClasses()}
                onMouseEnter={this.handleMouseEnter}
                onMouseLeave={this.handleMouseLeave}
                onMouseDown={this.handleMouseDown}
                onMouseUp={this.handleMouseUp}
                onClick={this.handleClick}
                onDoubleClick={this.handleDoubleClick}
                onKeyDown={this.handleKeyDown}
                data-testid={testId}
                aria-label={ariaLabel}
                aria-disabled={disabled}
                role={role}
                tabIndex={tabIndex}
            >
                {this.renderCardContent()}
            </div>
        );
    }
}

export default Card;
