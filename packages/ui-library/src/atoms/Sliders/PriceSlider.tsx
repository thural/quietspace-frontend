/**
 * Price Slider Component
 * 
 * Specialized slider for price selection with currency support,
 * price formatting, and range display.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IPriceSliderProps, RangeValue } from './interfaces/Sliders.types';
import Slider from './Slider';

/**
 * Price Slider Component
 * 
 * A specialized slider component designed for price selection
 * with currency support, price formatting, and range display.
 */
export class PriceSlider extends React.PureComponent<IPriceSliderProps> {
  static defaultProps: Partial<IPriceSliderProps> = {
    config: {
      currency: '$',
      priceFormat: 'full',
      showRange: false,
      min: 0,
      max: 1000,
      step: 1
    },
    defaultValue: { min: 0, max: 500, values: [0, 500] },
    testId: 'price-slider'
  };

  /**
   * Handle price change
   */
  private handlePriceChange = (value: number | RangeValue): void => {
    const { onPriceChange } = this.props;
    
    if (onPriceChange) {
      onPriceChange(value);
    }
  };

  /**
   * Handle currency change
   */
  private handleCurrencyChange = (currency: string): void => {
    const { onCurrencyChange } = this.props;
    
    if (onCurrencyChange) {
      onCurrencyChange(currency);
    }
  };

  /**
   * Format price value
   */
  private formatPriceValue = (value: number | number[] | RangeValue): string => {
    const { config, formatter } = this.props;
    
    if (formatter) {
      return formatter(value);
    }
    
    const currency = config?.currency || '$';
    const format = config?.priceFormat || 'full';
    
    const formatSinglePrice = (price: number): string => {
      switch (format) {
        case 'compact':
          return `${currency}${Math.round(price).toLocaleString()}`;
        case 'symbol':
          return `${currency}`;
        case 'full':
        default:
          return `${currency}${price.toFixed(2)}`;
      }
    };
    
    if (Array.isArray(value)) {
      return value.map(formatSinglePrice).join(' - ');
    }
    
    if (typeof value === 'object' && 'values' in value) {
      return value.values.map(formatSinglePrice).join(' - ');
    }
    
    return formatSinglePrice(value as number);
  };

  /**
   * Get currency selector
   */
  private renderCurrencySelector = (): React.ReactNode => {
    const { config, testId } = this.props;
    
    if (!config?.currency) return null;
    
    const currencies = ['$', '€', '£', '¥', '₹'];
    
    return (
      <select
        value={config.currency}
        onChange={(e) => this.handleCurrencyChange(e.target.value)}
        style={{
          marginLeft: '8px',
          padding: '4px 8px',
          border: `1px solid ${this.props.theme.colors.border.primary}`,
          borderRadius: this.props.theme.radius.md,
          background: this.props.theme.colors.background.primary,
          color: this.props.theme.colors.text.primary,
          fontSize: this.props.theme.typography.fontSize.sm
        }}
        data-testid={`${testId}-currency-selector`}
      >
        {currencies.map(currency => (
          <option key={currency} value={currency}>
            {currency}
          </option>
        ))}
      </select>
    );
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      value,
      config,
      className,
      testId,
      onChange,
      onChangeStart,
      onChangeEnd
    } = this.props;

    const formatter = this.formatPriceValue;
    const showRange = config?.showRange && typeof value === 'object' && 'values' in value;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.sm }}>
        {/* Currency Selector */}
        {this.renderCurrencySelector()}

        {/* Price Slider */}
        <Slider
          theme={theme}
          type={showRange ? 'range' : 'single'}
          value={value}
          min={config?.min}
          max={config?.max}
          step={config?.step}
          size="lg"
          variant="primary"
          showValue={true}
          showTooltip={true}
          formatter={formatter}
          className={className}
          testId={testId}
          onChange={this.handlePriceChange}
          onChangeStart={onChangeStart}
          onChangeEnd={onChangeEnd}
        />

        {/* Range Display */}
        {showRange && (
          <div style={{
            textAlign: 'center',
            fontSize: theme.typography.fontSize.sm,
            color: theme.colors.text.secondary,
            marginTop: theme.spacing.sm
          }}>
            Range: {this.formatPriceValue((value as RangeValue).min)} - {this.formatPriceValue((value as RangeValue).max)}
          </div>
        )}
      </div>
    );
  }
}

export default PriceSlider;
