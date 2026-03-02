/**
 * PresetSelector Molecule - Quick date range selection buttons
 *
 * Provides a set of predefined date range buttons for quick selection,
 * commonly used alongside calendar components.
 *
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../../utils/types';
import type { BaseComponentProps } from '../../utils/types';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';

/**
 * Date range preset interface
 */
export interface IDateRangePreset {
  /** Preset identifier */
  id: string;

  /** Display label */
  label: string;

  /** Date range calculation function */
  getRange: () => { start: Date; end: Date };

  /** Whether preset is disabled */
  disabled?: boolean;

  /** Custom icon */
  icon?: ReactNode;

  /** Tooltip text */
  tooltip?: string;
}

/**
 * Preset selector props interface
 */
export interface IPresetSelectorProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Available presets */
  presets?: IDateRangePreset[];

  /** Selected preset ID */
  selectedPreset?: string;

  /** Layout direction */
  layout?: 'horizontal' | 'vertical' | 'grid';

  /** Component size */
  size?: ComponentSize;

  /** Whether presets are disabled */
  disabled?: boolean;

  /** Whether to show icons */
  showIcons?: boolean;

  /** Grid columns (for grid layout) */
  columns?: number;

  /** Button variant */
  variant?: 'filled' | 'outlined' | 'ghost';

  /** Custom preset renderer */
  renderPreset?: (preset: IDateRangePreset, isSelected: boolean) => ReactNode;

  /** Preset selection handler */
  onPresetSelect?: (preset: IDateRangePreset) => void;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Preset Selector Component - Molecule for quick date range selection
 */
class PresetSelector extends PureComponent<IPresetSelectorProps> {
  /**
   * Generate default presets
   */
  private getDefaultPresets = (): IDateRangePreset[] => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    return [
      {
        id: 'today',
        label: 'Today',
        getRange: () => ({ start: today, end: today }),
        tooltip: 'Select today\'s date'
      },
      {
        id: 'yesterday',
        label: 'Yesterday',
        getRange: () => ({ start: yesterday, end: yesterday }),
        tooltip: 'Select yesterday\'s date'
      },
      {
        id: 'last-7-days',
        label: 'Last 7 Days',
        getRange: () => {
          const start = new Date(today);
          start.setDate(today.getDate() - 6);
          return { start, end: today };
        },
        tooltip: 'Select the last 7 days'
      },
      {
        id: 'this-week',
        label: 'This Week',
        getRange: () => {
          const start = new Date(today);
          start.setDate(today.getDate() - today.getDay());
          return { start, end: today };
        },
        tooltip: 'Select this week (Sunday to today)'
      },
      {
        id: 'last-week',
        label: 'Last Week',
        getRange: () => {
          const end = new Date(today);
          end.setDate(today.getDate() - today.getDay() - 1);
          const start = new Date(end);
          start.setDate(end.getDate() - 6);
          return { start, end };
        },
        tooltip: 'Select last week'
      },
      {
        id: 'this-month',
        label: 'This Month',
        getRange: () => {
          const start = new Date(today.getFullYear(), today.getMonth(), 1);
          return { start, end: today };
        },
        tooltip: 'Select this month'
      },
      {
        id: 'last-month',
        label: 'Last Month',
        getRange: () => {
          const start = new Date(today.getFullYear(), today.getMonth() - 1, 1);
          const end = new Date(today.getFullYear(), today.getMonth(), 0);
          return { start, end };
        },
        tooltip: 'Select last month'
      },
      {
        id: 'last-30-days',
        label: 'Last 30 Days',
        getRange: () => {
          const start = new Date(today);
          start.setDate(today.getDate() - 29);
          return { start, end: today };
        },
        tooltip: 'Select the last 30 days'
      }
    ];
  };

  /**
   * Handle preset selection
   */
  private handlePresetSelect = (preset: IDateRangePreset) => {
    const { disabled, onPresetSelect } = this.props;

    if (disabled || preset.disabled) return;

    if (onPresetSelect) {
      onPresetSelect(preset);
    }
  };

  /**
   * Create preset selector styles
   */
  private createPresetSelectorStyles = (): string => {
    const { theme, layout = 'horizontal', columns = 2 } = this.props;

    return css`
      display: flex;
      gap: 0.5rem;

      /* Layout variations */
      ${layout === 'vertical' && css`
        flex-direction: column;
        align-items: stretch;
      `}

      ${layout === 'horizontal' && css`
        flex-direction: row;
        flex-wrap: wrap;
        align-items: center;
      `}

      ${layout === 'grid' && css`
        display: grid;
        grid-template-columns: repeat(${columns}, 1fr);
        gap: 0.5rem;
      `}
    `;
  };

  /**
   * Create preset button styles
   */
  private createPresetButtonStyles = (isSelected: boolean): string => {
    const { theme, size = 'md', variant = 'outlined', disabled } = this.props;

    let baseStyles = css`
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.375rem;
      padding: 0.5rem 0.75rem;
      border-radius: ${theme.radius.md};
      font-size: ${theme.typography.fontSize.sm};
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s ease-in-out;
      border: 1px solid transparent;
      white-space: nowrap;
      user-select: none;

      /* Size variations */
      ${size === 'sm' && css`
        padding: 0.375rem 0.5rem;
        font-size: ${theme.typography.fontSize.xs};
        gap: 0.25rem;
      `}

      ${size === 'lg' && css`
        padding: 0.625rem 1rem;
        font-size: ${theme.typography.fontSize.base};
        gap: 0.5rem;
      `}

      ${size === 'xl' && css`
        padding: 0.75rem 1.25rem;
        font-size: ${theme.typography.fontSize.lg};
        gap: 0.625rem;
      `}
    `;

    // Variant-specific styles
    switch (variant) {
      case 'filled':
        baseStyles += css`
          background-color: ${isSelected ? theme.colors.brand[500] : theme.colors.background.secondary};
          color: ${isSelected ? '#ffffff' : theme.colors.text};
          border-color: ${isSelected ? theme.colors.brand[500] : theme.colors.border};

          &:hover:not(:disabled) {
            background-color: ${isSelected ? theme.colors.brand[700] : theme.colors.background.tertiary};
            border-color: ${theme.colors.brand[500]};
          }
        `;
        break;

      case 'outlined':
        baseStyles += css`
          background-color: ${isSelected ? theme.colors.brand[300] : 'transparent'};
          color: ${isSelected ? theme.colors.brand[500] : theme.colors.text};
          border-color: ${isSelected ? theme.colors.brand[500] : theme.colors.border};

          &:hover:not(:disabled) {
            background-color: ${theme.colors.background.tertiary};
            border-color: ${theme.colors.brand[500]};
            color: ${theme.colors.brand[500]};
          }
        `;
        break;

      case 'ghost':
        baseStyles += css`
          background-color: ${isSelected ? theme.colors.brand[300] : 'transparent'};
          color: ${isSelected ? theme.colors.brand[500] : theme.colors.text};
          border-color: transparent;

          &:hover:not(:disabled) {
            background-color: ${theme.colors.background.tertiary};
            color: ${theme.colors.brand[500]};
          }
        `;
        break;
    }

    // Disabled state
    if (disabled) {
      baseStyles += css`
        opacity: 0.5;
        cursor: not-allowed;
        pointer-events: none;
      `;
    }

    // Focus styles
    baseStyles += css`
      &:focus-visible {
        outline: 2px solid ${theme.colors.brand[500]};
        outline-offset: 2px;
      }
    `;

    return baseStyles;
  };

  /**
   * Render preset button
   */
  private renderPresetButton = (preset: IDateRangePreset): ReactNode => {
    const { selectedPreset, showIcons = false, renderPreset } = this.props;
    const isSelected = selectedPreset === preset.id;

    if (renderPreset) {
      return renderPreset(preset, isSelected);
    }

    return (
      <Button
        key={preset.id}
        variant={isSelected ? 'primary' : 'ghost'}
        size="sm"
        theme={this.props.theme}
        className={cx('preset-button', {
          'selected': isSelected,
          'disabled': preset.disabled
        })}
        style={this.createPresetButtonStyles(isSelected) as React.CSSProperties}
        onClick={() => this.handlePresetSelect(preset)}
        disabled={preset.disabled}
        title={preset.tooltip}
        aria-pressed={isSelected}
      >
        {showIcons && preset.icon && (
          <Container variant="default" className="preset-icon">
            <Text variant="body2">{preset.icon}</Text>
          </Container>
        )}
        <Text variant="body2" className="preset-label">
          {preset.label}
        </Text>
      </Button>
    );
  };

  public override render(): ReactNode {
    const {
      presets,
      className = '',
      testId
    } = this.props;

    const displayPresets = presets || this.getDefaultPresets();

    return (
      <div
        className={cx('preset-selector', this.createPresetSelectorStyles(), className)}
        data-testid={testId}
        role="group"
        aria-label="Date range presets"
      >
        {displayPresets.map(preset => this.renderPresetButton(preset))}
      </div>
    );
  }
}

export default PresetSelector;
