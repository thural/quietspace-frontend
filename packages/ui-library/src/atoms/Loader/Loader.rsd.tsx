/**
 * Loader RSD Implementation
 *
 * RSD version of the Loader component using React Strict DOM with css.create styling.
 * Maintains the same interface as the unified Loader for compatibility.
 * Uses library-agnostic token system for consistent theming.
 *
 * @author QuietSpace UI Library
 * @version 4.0.0 - RSD Multiplatform Architecture
 */

import { css, html } from 'react-strict-dom';
import { BaseClassComponent, IBaseComponentState } from '../../shared/base/BaseClassComponent';
import type { IBaseLoaderProps } from './interfaces/Loader.base';
import type { IInteractiveLoaderProps } from './interfaces/Loader.interactive';
import { createRsdStyles, createRsdDynamicStyles } from './Loader.rsd.styles';

/**
 * RSD Loader Component Props - Same as unified for compatibility
 * Combines Base + Interactive features for RSD platform
 */
export interface ILoaderProps extends
    IBaseLoaderProps,
    IInteractiveLoaderProps {
    // Inherits ALL functionality from base interfaces
    // Additional RSD-specific props
    variant?: 'spinner' | 'dots' | 'bars' | 'pulse' | 'wave' | 'progress';
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
    color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
    speed?: 'slow' | 'normal' | 'fast';
    text?: string;
    centered?: boolean;
    fullscreen?: boolean;
    className?: string;
    testId?: string;
    id?: string;
    style?: any;
    // Override onClick to match interface compatibility
    onClick?: (event: React.MouseEvent<Element, MouseEvent>) => void;
    onMouseEnter?: (event: React.MouseEvent<HTMLDivElement>) => void;
    onMouseLeave?: (event: React.MouseEvent<HTMLDivElement>) => void;
    onFocus?: (event: React.FocusEvent<HTMLDivElement>) => void;
    onBlur?: (event: React.FocusEvent<HTMLDivElement>) => void;
}

/**
 * RSD Loader Component State
 */
export interface ILoaderState extends IBaseComponentState {
    /** Whether loader is currently hovered */
    isHovered?: boolean;

    /** Whether loader is currently focused */
    isFocused?: boolean;
}

/**
 * RSD Loader Component
 * 
 * Multiplatform loader component using React Strict DOM
 * with css.create styling for universal compatibility.
 */
export class Loader extends BaseClassComponent<ILoaderProps, ILoaderState> {
    static displayName = 'Loader';

    // RSD styles created at module level for static analysis
    private styles = createRsdStyles();
    private dynamicStyles = createRsdDynamicStyles();

    protected getInitialState(): Partial<ILoaderState> {
        return {
            isHovered: false,
            isFocused: false,
        };
    }

    /**
     * Handle mouse enter
     */
    private handleMouseEnter = (event: React.MouseEvent<HTMLDivElement>): void => {
        this.setState({ isHovered: true });

        if (this.props.onMouseEnter) {
            this.props.onMouseEnter(event);
        }
    };

    /**
     * Handle mouse leave
     */
    private handleMouseLeave = (event: React.MouseEvent<HTMLDivElement>): void => {
        this.setState({ isHovered: false });

        if (this.props.onMouseLeave) {
            this.props.onMouseLeave(event);
        }
    };

    /**
     * Handle focus
     */
    private handleFocus = (event: React.FocusEvent<HTMLDivElement>): void => {
        this.setState({ isFocused: true });

        if (this.props.onFocus) {
            this.props.onFocus(event);
        }
    };

    /**
     * Handle blur
     */
    private handleBlur = (event: React.FocusEvent<HTMLDivElement>): void => {
        this.setState({ isFocused: false });

        if (this.props.onBlur) {
            this.props.onBlur(event);
        }
    };

    /**
     * Handle click
     */
    private handleClick = (event: React.MouseEvent<HTMLDivElement>): void => {
        if (this.props.onClick) {
            this.props.onClick(event);
        }
    };

    /**
     * Get loader container styles
     */
    private getLoaderStyles(): any {
        const {
            variant = 'spinner',
            size = 'md',
            color = 'primary',
            speed = 'normal',
            centered,
            fullscreen,
            style
        } = this.props;

        const styles = [this.styles.container];

        // Apply base styles
        if (this.styles[size as keyof typeof this.styles]) {
            styles.push(this.styles[size as keyof typeof this.styles]);
        }

        if (this.styles[color as keyof typeof this.styles]) {
            styles.push(this.styles[color as keyof typeof this.styles]);
        }

        if (this.styles[speed as keyof typeof this.styles]) {
            styles.push(this.styles[speed as keyof typeof this.styles]);
        }

        // Apply positioning styles
        if (centered && this.styles.centered) {
            styles.push(this.styles.centered);
        }

        if (fullscreen && this.styles.fullscreen) {
            styles.push(this.styles.fullscreen);
        }

        // Apply custom styles
        if (style) {
            styles.push(style);
        }

        return styles;
    }

    /**
     * Render spinner variant
     */
    private renderSpinner(): React.ReactNode {
        return html`
            <div class="spinner" style=${this.styles.spinner}></div>
        `;
    }

    /**
     * Render dots variant
     */
    private renderDots(): React.ReactNode {
        return html`
            <div class="dotsContainer" style=${this.styles.dotsContainer}>
                <div class="dot dot1" style=${[this.styles.dot, this.styles.dot1]}></div>
                <div class="dot dot2" style=${[this.styles.dot, this.styles.dot2]}></div>
                <div class="dot dot3" style=${[this.styles.dot, this.styles.dot3]}></div>
            </div>
        `;
    }

    /**
     * Render bars variant
     */
    private renderBars(): React.ReactNode {
        return html`
            <div class="barsContainer" style=${this.styles.barsContainer}>
                <div class="bar bar1" style=${[this.styles.bar, this.styles.bar1]}></div>
                <div class="bar bar2" style=${[this.styles.bar, this.styles.bar2]}></div>
                <div class="bar bar3" style=${[this.styles.bar, this.styles.bar3]}></div>
                <div class="bar bar4" style=${[this.styles.bar, this.styles.bar4]}></div>
                <div class="bar bar5" style=${[this.styles.bar, this.styles.bar5]}></div>
            </div>
        `;
    }

    /**
     * Render pulse variant
     */
    private renderPulse(): React.ReactNode {
        return html`
            <div class="pulse" style=${this.styles.pulse}></div>
        `;
    }

    /**
     * Render wave variant
     */
    private renderWave(): React.ReactNode {
        return html`
            <div class="waveContainer" style=${this.styles.waveContainer}>
                <div class="wave wave1" style=${[this.styles.wave, this.styles.wave1]}></div>
                <div class="wave wave2" style=${[this.styles.wave, this.styles.wave2]}></div>
                <div class="wave wave3" style=${[this.styles.wave, this.styles.wave3]}></div>
                <div class="wave wave4" style=${[this.styles.wave, this.styles.wave4]}></div>
                <div class="wave wave5" style=${[this.styles.wave, this.styles.wave5]}></div>
            </div>
        `;
    }

    /**
     * Render progress variant
     */
    private renderProgress(): React.ReactNode {
        return html`
            <div class="progressContainer" style=${this.styles.progressContainer}>
                <div class="progressBar" style=${this.styles.progressBar}></div>
            </div>
        `;
    }

    /**
     * Render loader variant
     */
    private renderLoaderVariant(): React.ReactNode {
        const { variant = 'spinner' } = this.props;

        switch (variant) {
            case 'dots':
                return this.renderDots();
            case 'bars':
                return this.renderBars();
            case 'pulse':
                return this.renderPulse();
            case 'wave':
                return this.renderWave();
            case 'progress':
                return this.renderProgress();
            case 'spinner':
            default:
                return this.renderSpinner();
        }
    }

    /**
     * Render loader text
     */
    private renderLoaderText(): React.ReactNode {
        const { text } = this.props;

        if (!text) return null;

        return html`
            <div class="text" style=${this.styles.text}>${text}</div>
        `;
    }

    /**
     * Render loader content
     */
    protected renderContent(): React.ReactNode {
        const {
            text,
            className,
            testId,
            id,
            // Event handlers are handled separately
            onMouseEnter,
            onMouseLeave,
            onFocus,
            onBlur,
            // Style props are handled separately
            variant,
            size,
            color,
            speed,
            ...restProps
        } = this.props;

        return html`
            <div
                class=${className}
                data-testid=${testId}
                id=${id}
                style=${this.getLoaderStyles()}
                onMouseEnter=${this.handleMouseEnter}
                onMouseLeave=${this.handleMouseLeave}
                onFocus=${this.handleFocus}
                onBlur=${this.handleBlur}
                onClick=${this.handleClick}
                role="status"
                aria-label="Loading"
                ...${restProps}
            >
                ${this.renderLoaderVariant()}
                ${this.renderLoaderText()}
            </div>
        `;
    }
}
