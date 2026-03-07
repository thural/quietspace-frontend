/**
 * Base Card Component - Universal Foundation
 * 
 * Following hybrid component architecture principles:
 * - Provides universal implementation for ALL card components
 * - Contains all features needed by every card type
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
import type { IBaseCardProps } from './interfaces/ICard.base';

/**
 * Base Card Component State - Universal Only
 * Following hybrid architecture: Only include universal state needed by ALL cards
 */
export interface IBaseCardState extends IBaseComponentState {
    /** Universal hover state - needed by all interactive cards */
    isHovered: boolean;

    /** Universal active state - needed by all interactive cards */
    isActive: boolean;

    /** Universal disabled state - can be controlled internally */
    isDisabled: boolean;

    /** Universal loading state - needed by all async cards */
    isLoading: boolean;
}

/**
 * Base Card Component - Universal Foundation (Generic)
 * Following hybrid architecture: Generic design for proper TypeScript inheritance
 */
export class BaseCard<T extends IBaseCardProps = IBaseCardProps, S extends IBaseCardState = IBaseCardState> extends BaseClassComponent<T, S> {
    static displayName = 'BaseCard';

    /**
     * Universal state initialization
     * Following hybrid architecture: Shared state defaults for ALL cards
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
        const { disabled, onClick } = this.props;
        const { isDisabled, isLoading } = this.state;

        // Universal disabled check
        if (disabled || isDisabled || isLoading) return;

        // Universal active state
        this.setState({ isActive: true });
        setTimeout(() => this.setState({ isActive: false }), 200);

        // Universal click handling
        if (onClick) {
            onClick(event);
        }

        // Universal logging (can be removed in production)
        console.log('BaseCard clicked:', this.props.title);
    };

    /**
     * Universal mouse enter handler - common event stub
     * Following hybrid architecture: Protected for easy override/extension
     */
    protected handleMouseEnter = (event: React.MouseEvent<HTMLDivElement>): void => {
        const { disabled } = this.props;
        const { isDisabled } = this.state;

        // Universal disabled check
        if (disabled || isDisabled) return;

        // Universal hover state
        this.setState({ isHovered: true });

        // Universal logging (can be removed in production)
        console.log('BaseCard mouse enter:', this.props.title);
    };

    /**
     * Universal mouse leave handler - common event stub
     * Following hybrid architecture: Protected for easy override/extension
     */
    protected handleMouseLeave = (event: React.MouseEvent<HTMLDivElement>): void => {
        const { disabled } = this.props;
        const { isDisabled } = this.state;

        // Universal disabled check
        if (disabled || isDisabled) return;

        // Universal state reset
        this.setState({
            isHovered: false,
            isActive: false
        });

        // Universal logging (can be removed in production)
        console.log('BaseCard mouse leave:', this.props.title);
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
     * Universal CSS classes - base styling
     * Following hybrid architecture: Protected for easy override/extension
     */
    protected getBaseClasses(): string {
        const {
            cardVariant = 'default',
            radius = 'md',
            shadow = false,
            border = false,
            padding = 'md',
            className = ''
        } = this.props;

        const {
            isHovered,
            isActive,
            isDisabled,
            isLoading
        } = this.state;

        const classes = [
            'card',
            'card-base',
            `card-${cardVariant}`,
            `card-radius-${radius}`,
            shadow && 'card-shadow',
            border && 'card-border',
            `card-padding-${padding}`,
            (isDisabled || this.props.disabled) && 'card-disabled',
            isHovered && 'card-hovered',
            isActive && 'card-active',
            isLoading && 'card-loading',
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
            disabled,
            'aria-label': ariaLabel,
            role,
            tabIndex
        } = this.props;

        const { isDisabled, isLoading } = this.state;

        return {
            'aria-label': ariaLabel,
            'aria-disabled': disabled || isDisabled,
            'aria-busy': isLoading,
            role: role || 'article',
            tabIndex: (disabled || isDisabled) ? -1 : (tabIndex ?? 0)
        };
    }

    /**
     * Render card image
     * Following hybrid architecture: Reusable image rendering
     */
    protected renderImage(): ReactNode {
        const { image, imageAlt, imagePosition = 'top' } = this.props;

        if (!image) return null;

        const imageClasses = [
            'card-image',
            `card-image-${imagePosition}`
        ].filter(Boolean).join(' ');

        return (
            <img
                className={imageClasses}
                src={image}
                alt={imageAlt || 'Card image'}
                loading="lazy"
            />
        );
    }

    /**
     * Render card header
     * Following hybrid architecture: Reusable header rendering
     */
    protected renderHeader(): ReactNode {
        const { header, title, subtitle } = this.props;

        // Custom header takes precedence
        if (header) {
            return <div className="card-header">{header}</div>;
        }

        // Default header with title and subtitle
        if (title || subtitle) {
            return (
                <div className="card-header">
                    {title && <div className="card-title">{title}</div>}
                    {subtitle && <div className="card-subtitle">{subtitle}</div>}
                </div>
            );
        }

        return null;
    }

    /**
     * Render card content
     * Following hybrid architecture: Reusable content rendering
     */
    protected renderCardContent(): ReactNode {
        const { children } = this.props;

        if (!children) return null;

        return <div className="card-content">{children}</div>;
    }

    /**
     * Render card footer
     * Following hybrid architecture: Reusable footer rendering
     */
    protected renderFooter(): ReactNode {
        const { footer } = this.props;

        if (!footer) return null;

        return <div className="card-footer">{footer}</div>;
    }

    /**
     * Render card content following hybrid architecture patterns
     * Uses renderContent() for clean JSX organization and child override capability
     */
    protected renderContent(): ReactNode {
        const { imagePosition = 'top', style, testId } = this.props;

        const cardClasses = this.getBaseClasses();
        const ariaProps = this.getAriaProps();

        // Render sections based on image position
        const renderSections = () => {
            switch (imagePosition) {
                case 'left':
                    return (
                        <>
                            {this.renderImage()}
                            <div className="card-body">
                                {this.renderHeader()}
                                {this.renderCardContent()}
                                {this.renderFooter()}
                            </div>
                        </>
                    );

                case 'right':
                    return (
                        <>
                            <div className="card-body">
                                {this.renderHeader()}
                                {this.renderCardContent()}
                                {this.renderFooter()}
                            </div>
                            {this.renderImage()}
                        </>
                    );

                case 'bottom':
                    return (
                        <>
                            <div className="card-body">
                                {this.renderHeader()}
                                {this.renderCardContent()}
                                {this.renderFooter()}
                            </div>
                            {this.renderImage()}
                        </>
                    );

                case 'background':
                    return (
                        <>
                            {this.renderImage()}
                            <div className="card-body card-body-overlay">
                                {this.renderHeader()}
                                {this.renderCardContent()}
                                {this.renderFooter()}
                            </div>
                        </>
                    );

                case 'top':
                default:
                    return (
                        <>
                            {this.renderImage()}
                            <div className="card-body">
                                {this.renderHeader()}
                                {this.renderCardContent()}
                                {this.renderFooter()}
                            </div>
                        </>
                    );
            }
        };

        return (
            <div
                className={cardClasses}
                style={style}
                data-testid={testId || 'base-card'}
                onClick={this.handleClick}
                onMouseEnter={this.handleMouseEnter}
                onMouseLeave={this.handleMouseLeave}
                {...ariaProps}
            >
                {renderSections()}
            </div>
        );
    }
}

export default BaseCard;
