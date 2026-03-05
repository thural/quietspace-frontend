/**
 * Stat Group Component
 * 
 * Enterprise-grade stat group molecule that provides consistent
 * stat group display patterns across the UI library.
 * Eliminates duplicate stat group rendering implementations.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import type { ReactNode } from 'react';
import { BaseClassComponent, IBaseComponentState } from '../../../shared/base/BaseClassComponent';
import StatItem from '../StatItem';
import type { IStatConfig, IStatGroupProps } from './interfaces';
import { createAdvancedGridStyles, createStatGroupBorderedStyles, createStatGroupStyles, getStatGroupHighlightedStyles, getStatGroupResponsiveStyles } from './styles/StatGroup.styles';

/**
 * Stat Group Component State
 */
interface IStatGroupState extends IBaseComponentState {
    hasError?: boolean;
    error?: Error | null;
    isMounted?: boolean;
}

/**
 * Stat Group Component
 * 
 * A reusable stat group molecule that provides consistent
 * stat group display across the UI library. Follows atomic
 * design principles as a molecule component.
 */
export class StatGroup extends BaseClassComponent<IStatGroupProps, IStatGroupState> {
    static displayName = 'StatGroup';

    /**
     * Default props for the component
     */
    static defaultProps: Partial<IStatGroupProps> = {
        layout: 'horizontal',
        spacing: 'md',
        showBorders: false,
        className: '',
        testId: 'stat-group',
        highlighted: false
    };

    /**
     * Get initial state for component
     */
    protected override getInitialState(): Partial<IStatGroupState> {
        return {
            hasError: false,
            error: null,
            isMounted: false
        };
    }

    /**
     * Component did mount
     */
    public override componentDidMount(): void {
        this.setState({ isMounted: true });
    }

    /**
     * Component will unmount
     */
    public override componentWillUnmount(): void {
        this.setState({ isMounted: false });
    }

    /**
     * Handle group click event
     */
    private handleGroupClick = (): void => {
        const { onGroupClick } = this.props;

        if (onGroupClick) {
            onGroupClick();
        }
    };

    /**
     * Render individual stat item
     */
    private renderStatItem = (config: IStatConfig, index: number): ReactNode => {
        const { renderStat } = this.props;

        if (renderStat) {
            return renderStat(config, index);
        }

        return (
            <StatItem
                key={index}
                theme={this.props.theme}
                value={config.value}
                label={config.label}
                icon={config.icon}
                variant={config.variant}
                highlighted={config.highlighted}
                formatValue={config.formatValue}
                showZeros={config.showZeros}
                onClick={config.onClick}
                ariaLabel={config.ariaLabel}
            />
        );
    };

    /**
     * Render stat content
     */
    private renderStatContent = (): ReactNode => {
        const { stats } = this.props;
        const { isMounted } = this.state;

        if (!isMounted || !stats || stats.length === 0) {
            return null;
        }

        return stats.map((config, index) => this.renderStatItem(config, index));
    };

    /**
     * Main render method
     */
    protected override renderContent(): ReactNode {
        const {
            layout = 'horizontal',
            stats,
            showBorders = false,
            className = '',
            testId,
            highlighted = false,
            ariaLabel,
            gridConfig
        } = this.props;

        const theme = this.props.theme;
        const baseStyles = createStatGroupStyles(theme, layout);
        const advancedGridStyles = (layout === 'grid' || layout === 'grid-responsive' || layout === 'grid-2x2' || layout === 'grid-3x3') && gridConfig
            ? createAdvancedGridStyles(theme, gridConfig)
            : '';
        const borderedStyles = showBorders ? createStatGroupBorderedStyles(theme, layout) : '';
        const highlightedStyles = highlighted ? getStatGroupHighlightedStyles() : '';
        const responsiveStyles = getStatGroupResponsiveStyles();

        const containerClasses = [
            'stat-group',
            `stat-group-${layout}`,
            className,
            showBorders ? 'bordered' : '',
            highlighted ? 'highlighted' : '',
            baseStyles,
            advancedGridStyles,
            borderedStyles,
            highlightedStyles,
            responsiveStyles
        ].filter(Boolean).join(' ');

        return (
            <div
                className={containerClasses}
                onClick={this.handleGroupClick}
                data-testid={testId}
                role="group"
                aria-label={ariaLabel}
            >
                {this.renderStatContent()}
            </div>
        );
    }
}

export default StatGroup;
