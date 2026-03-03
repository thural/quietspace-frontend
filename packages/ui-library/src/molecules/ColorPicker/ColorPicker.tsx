import * as React from 'react';
import type { ReactNode } from 'react';
import { css } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IColorPickerProps, IColorPickerState, IColorPickerInputProps, IColorPickerPaletteProps, IColorPickerSliderProps, IColorPickerWheelProps } from './interfaces/IColorPicker';
import {
  createColorPickerStyles,
  createResponsiveStyles,
  createColorPickerAnimations
} from './styles/ColorPicker.styles';
// Import atoms for atomic composition
import Button from '../../atoms/Button';
import Text from '../../atoms/Text';
import Container from '../../atoms/Container';
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';

/**
 * ColorPicker Component
 * 
 * Enterprise-grade color picker component with theme integration
 * and responsive design. Follows class-based architecture
 * with proper error boundaries and lifecycle management.
 * Refactored to use Container, Text, Button, Image, and StatusIndicator atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 2.0.0 - Enhanced Atomic Design
 */
class ColorPicker extends React.PureComponent<IColorPickerProps, IColorPickerState> {
  static defaultProps: Partial<IColorPickerProps> = {
    variant: 'default',
    size: 'md',
    format: 'hex',
    bordered: false,
    disabled: false,
    readonly: false,
    loading: false,
    loadingMessage: 'Loading color picker...',
    showClear: true,
    showPresets: true,
    showPreview: true,
    showInput: true,
    showSlider: true,
    showWheel: true,
    showAlpha: false,
    showIcon: true,
    placeholder: 'Select color',
    presetColors: [
      '#FF0000', '#FF4500', '#FFA500', '#FFD700',
      '#FFFF00', '#ADFF2F', '#00FF00', '#00FF7F',
      '#00FFFF', '#00BFFF', '#0000FF', '#4B0082',
      '#9400D3', '#FF1493', '#FF69B4', '#FFC0CB',
      '#F0F0F0', '#C0C0C0', '#808080', '#404040',
      '#000000', '#FFFFFF'
    ],
    ariaLive: 'polite'
  };

  private dropdownRef = React.createRef<HTMLDivElement>();
  private inputRef = React.createRef<HTMLInputElement>();

  constructor(props: IColorPickerProps) {
    super(props);

    const defaultColor = props.value || props.defaultValue || null;
    this.state = {
      isMounted: false,
      value: defaultColor,
      inputValue: this.formatColor(defaultColor, props.format),
      isOpen: false,
      isFocused: false,
      loading: false,
      activeTab: 'palette'
    };
  }

  /**
   * Component did mount - set up color picker
   */
  public override componentDidMount(): void {
    this.setState({ isMounted: true });
    document.addEventListener('mousedown', this.handleDocumentClick);
  }

  /**
   * Component did update - handle prop changes
   */
  public override componentDidUpdate(prevProps: IColorPickerProps): void {
    const { value, format } = this.props;
    const { value: stateValue } = this.state;

    if (prevProps.value !== value) {
      this.setState({
        value: value || null,
        inputValue: this.formatColor(value || null, format)
      });
    }

    if (prevProps.format !== format) {
      this.setState({
        inputValue: this.formatColor(stateValue, format)
      });
    }
  }

  /**
   * Component will unmount - clean up color picker
   */
  public override componentWillUnmount(): void {
    document.removeEventListener('mousedown', this.handleDocumentClick);
  }

  /**
   * Handle document click for closing dropdown
   */
  private handleDocumentClick = (e: MouseEvent): void => {
    if (this.dropdownRef.current && !this.dropdownRef.current.contains(e.target as Node)) {
      this.closeDropdown();
    }
  };

  /**
   * Format color to string
   */
  private formatColor = (color: string | null, format?: string | ColorPickerFormat): string => {
    if (!color) return '';

    const { formatFunction } = this.props;

    if (formatFunction) {
      return formatFunction(color);
    }

    const colorFormat = format || this.props.format;

    // Convert color to desired format
    switch (colorFormat) {
      case 'hex':
        return this.rgbToHex(color);
      case 'rgb':
        return this.toRgb(color);
      case 'rgba':
        return this.toRgba(color);
      case 'hsl':
        return this.toHsl(color);
      case 'hsla':
        return this.toHsla(color);
      default:
        return color;
    }
  };

  /**
   * Parse string to color
   */
  private parseColor = (value: string): string | null => {
    const { parseFunction } = this.props;

    if (parseFunction) {
      return parseFunction(value);
    }

    // Try to parse as hex
    if (value.startsWith('#')) {
      return this.validateHex(value);
    }

    // Try to parse as rgb/rgba
    if (value.startsWith('rgb')) {
      return this.validateRgb(value);
    }

    // Try to parse as hsl/hsla
    if (value.startsWith('hsl')) {
      return this.validateHsl(value);
    }

    // Try to parse as color name
    return this.validateColorName(value);
  };

  /**
   * Validate hex color
   */
  private validateHex = (hex: string): string | null => {
    const hexRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
    return hexRegex.test(hex) ? hex : null;
  };

  /**
   * Validate rgb color
   */
  private validateRgb = (rgb: string): string | null => {
    const rgbRegex = /^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/;
    const match = rgb.match(rgbRegex);

    if (match) {
      const r = parseInt(match[1]);
      const g = parseInt(match[2]);
      const b = parseInt(match[3]);

      if (r >= 0 && r <= 255 && g >= 0 && g <= 255 && b >= 0 && b <= 255) {
        return rgb;
      }
    }

    return null;
  };

  /**
   * Validate rgba color
   */
  private validateRgba = (rgba: string): string | null => {
    const rgbaRegex = /^rgba\((\d+),\s*(\d+),\s*(\d+),\s*([01]?\.?\d*)\)$/;
    const match = rgba.match(rgbaRegex);

    if (match) {
      const r = parseInt(match[1]);
      const g = parseInt(match[2]);
      const b = parseInt(match[3]);
      const a = parseFloat(match[4]);

      if (r >= 0 && r <= 255 && g >= 0 && g <= 255 && b >= 0 && b <= 255 && a >= 0 && a <= 1) {
        return rgba;
      }
    }

    return null;
  };

  /**
   * Validate hsl color
   */
  private validateHsl = (hsl: string): string | null => {
    const hslRegex = /^hsl\((\d+),\s*(\d+)%,\s*(\d+)%\)$/;
    const match = hsl.match(hslRegex);

    if (match) {
      const h = parseInt(match[1]);
      const s = parseInt(match[2]);
      const l = parseInt(match[3]);

      if (h >= 0 && h <= 360 && s >= 0 && s <= 100 && l >= 0 && l <= 100) {
        return hsl;
      }
    }

    return null;
  };

  /**
   * Validate color name
   */
  private validateColorName = (name: string): string | null => {
    const colorNames = [
      'red', 'green', 'blue', 'yellow', 'orange', 'purple', 'pink',
      'brown', 'black', 'white', 'gray', 'cyan', 'magenta', 'lime'
    ];

    return colorNames.includes(name.toLowerCase()) ? name : null;
  };

  /**
   * Convert rgb to hex
   */
  private rgbToHex = (color: string): string => {
    const rgb = this.parseRgb(color);
    if (!rgb) return color;

    const toHex = (n: number) => n.toString(16).padStart(2, '0');
    return `#${toHex(rgb.r)}${toHex(rgb.g)}${toHex(rgb.b)}`;
  };

  /**
   * Parse rgb color
   */
  private parseRgb = (color: string): { r: number; g: number; b: number; a?: number } | null => {
    const rgbRegex = /^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([01]?\.?\d*))?\)$/;
    const match = color.match(rgbRegex);

    if (match) {
      const r = parseInt(match[1]);
      const g = parseInt(match[2]);
      const b = parseInt(match[3]);
      const a = match[4] ? parseFloat(match[4]) : undefined;

      return { r, g, b, a };
    }

    return null;
  };

  /**
   * Convert to rgb
   */
  private toRgb = (color: string): string => {
    const rgb = this.parseRgb(color);
    if (!rgb) return color;

    return `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
  };

  /**
   * Convert to rgba
   */
  private toRgba = (color: string): string => {
    const rgb = this.parseRgb(color);
    if (!rgb) return color;

    const a = rgb.a !== undefined ? rgb.a : 1;
    return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${a})`;
  };

  /**
   * Convert to hsl
   */
  private toHsl = (color: string): string => {
    const rgb = this.parseRgb(color);
    if (!rgb) return color;

    const r = rgb.r / 255;
    const g = rgb.g / 255;
    const b = rgb.b / 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

      switch (max) {
        case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
        case g: h = ((b - r) / d + 2) / 6; break;
        case b: h = ((r - g) / d + 4) / 6; break;
      }
    }

    return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
  };

  /**
   * Convert to hsla
   */
  private toHsla = (color: string): string => {
    const hsl = this.toHsl(color);
    const rgb = this.parseRgb(color);
    if (!rgb) return color;

    const a = rgb.a !== undefined ? rgb.a : 1;
    return hsl.replace('hsl', 'hsla').replace(')', `, ${a})`);
  };

  /**
   * Open dropdown
   */
  private openDropdown = (): void => {
    const { disabled, readonly, onOpen } = this.props;

    if (disabled || readonly) return;

    this.setState({ isOpen: true });
    onOpen?.();
  };

  /**
   * Close dropdown
   */
  private closeDropdown = (): void => {
    const { onClose } = this.props;

    this.setState({ isOpen: false });
    onClose?.();
  };

  /**
   * Handle input change
   */
  private handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { disabled, readonly, onChange, format } = this.props;
    const value = e.target.value;

    if (disabled || readonly) return;

    this.setState({ inputValue: value });

    const parsedColor = this.parseColor(value);
    if (parsedColor) {
      this.setState({ value: parsedColor });
      onChange?.(parsedColor);
    }
  };

  /**
   * Handle input focus
   */
  private handleInputFocus = (e: React.FocusEvent<HTMLInputElement>): void => {
    const { disabled, readonly, onFocus } = this.props;

    if (disabled || readonly) return;

    this.setState({ isFocused: true });
    onFocus?.(e);
    this.openDropdown();
  };

  /**
   * Handle input blur
   */
  private handleInputBlur = (e: React.FocusEvent<HTMLInputElement>): void => {
    const { onBlur } = this.props;

    this.setState({ isFocused: false });
    onBlur?.(e);
  };

  /**
   * Handle clear
   */
  private handleClear = (): void => {
    const { disabled, readonly, onClear, onChange } = this.props;

    if (disabled || readonly) return;

    this.setState({
      value: null,
      inputValue: ''
    });

    onClear?.();
    onChange?.(null);
  };

  /**
   * Handle icon click
   */
  private handleIconClick = (): void => {
    const { disabled, readonly } = this.props;

    if (disabled || readonly) return;

    if (this.state.isOpen) {
      this.closeDropdown();
    } else {
      this.openDropdown();
    }
  };

  /**
   * Handle tab change
   */
  private handleTabChange = (tab: 'palette' | 'slider' | 'wheel'): void => {
    this.setState({ activeTab: tab });
  };

  /**
   * Handle palette color change
   */
  private handlePaletteChange = (color: string | null): void => {
    const { onChange, format } = this.props;

    this.setState({
      value: color,
      inputValue: this.formatColor(color, format)
    });

    onChange?.(color);
    this.closeDropdown();
  };

  /**
   * Handle slider color change
   */
  private handleSliderChange = (color: string | null): void => {
    const { onChange, format } = this.props;

    this.setState({
      value: color,
      inputValue: this.formatColor(color, format)
    });

    onChange?.(color);
  };

  /**
   * Handle wheel color change
   */
  private handleWheelChange = (color: string | null): void => {
    const { onChange, format } = this.props;

    this.setState({
      value: color,
      inputValue: this.formatColor(color, format)
    });

    onChange?.(color);
  };

  /**
   * Render input
   */
  private renderInput = (): ReactNode => {
    const { inputRender, disabled, readonly, placeholder, showClear, showPreview, showIcon } = this.props;
    const { inputValue, value } = this.state;

    const inputProps: IColorPickerInputProps = {
      value: inputValue,
      placeholder,
      disabled,
      readonly,
      onChange: this.handleInputChange,
      onFocus: this.handleInputFocus,
      onBlur: this.handleInputBlur,
      onClear: this.handleClear,
      showClear: showClear && value !== null,
      showIcon
    };

    if (inputRender) {
      return inputRender(inputProps);
    }

    return (
      <Container variant="default" className="color-picker-wrapper">
        <input
          ref={this.inputRef}
          type="text"
          className="color-picker-input"
          value={inputValue}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readonly}
          onChange={this.handleInputChange}
          onFocus={this.handleInputFocus}
          onBlur={this.handleInputBlur}
        />

        {showPreview && (
          <Container variant="default" className="color-picker-preview">
            <Container variant="default" className="color-preview-swatch" />
          </Container>
        )}

        {showClear && value !== null && !disabled && !readonly && (
          <Button
            variant="ghost"
            size="sm"
            type="button"
            className="color-picker-clear"
            onClick={this.handleClear}
            theme={this.props.theme}
          >
            <Text variant="body2">✕</Text>
          </Button>
        )}

        {showIcon && (
          <Button
            variant="ghost"
            size="sm"
            type="button"
            className="color-picker-icon"
            onClick={this.handleIconClick}
            theme={this.props.theme}
          >
            <Text variant="body2">🎨</Text>
          </Button>
        )}
      </Container>
    );
  };

  /**
   * Render palette
   */
  private renderPalette = (): ReactNode => {
    const { paletteRender, presetColors, showInput } = this.props;
    const { value } = this.state;

    const paletteProps: IColorPickerPaletteProps = {
      value,
      presetColors,
      onChange: this.handlePaletteChange,
      onClose: this.closeDropdown,
      className: 'color-picker-palette'
    };

    if (paletteRender) {
      return paletteRender(paletteProps);
    }

    const colors = presetColors || [];

    return (
      <Container variant="default" className="color-picker-palette">
        <Container variant="default" className="palette-header">
          <Container variant="default" className="palette-title">
            <Text variant="body1">Color Palette</Text>
          </Container>
        </Container>

        <Container variant="default" className="preset-colors">
          {colors.map((color, index) => (
            <Button
              key={index}
              variant="ghost"
              size="sm"
              className={`preset-color ${value === color ? 'selected' : ''}`}
              style={{ backgroundColor: color }}
              onClick={() => this.handlePaletteChange(color)}
              theme={this.props.theme}
            />
          ))}
        </Container>

        {showInput && (
          <Container variant="default" className="custom-colors">
            <Container variant="default" className="color-input-group">
              <input
                type="text"
                className="color-input"
                value={value || ''}
                placeholder="#000000"
                onChange={(e) => {
                  const color = this.parseColor(e.target.value);
                  if (color) {
                    this.handlePaletteChange(color);
                  }
                }}
              />
              <Text variant="body2" className="color-label">HEX</Text>
            </Container>
          </Container>
        )}
      </Container>
    );
  };

  /**
   * Render slider
   */
  private renderSlider = (): ReactNode => {
    const { sliderRender, showAlpha } = this.props;
    const { value } = this.state;

    const sliderProps: IColorPickerSliderProps = {
      value,
      showAlpha,
      onChange: this.handleSliderChange,
      onClose: this.closeDropdown,
      className: 'color-picker-slider'
    };

    if (sliderRender) {
      return sliderProps(sliderProps);
    }

    const rgb = value ? this.parseRgb(value) : { r: 0, g: 0, b: 0, a: 1 };

    return (
      <div className="color-picker-slider">
        <div className="slider-header">
          <div className="slider-title">
            Color Sliders
          </div>
        </div>

        <div className="color-sliders">
          <div className="color-slider">
            <span className="slider-label">Red</span>
            <div className="slider-track" style={{ background: `linear-gradient(to right, rgb(0, ${rgb.g}, ${rgb.b}), rgb(255, ${rgb.g}, ${rgb.b}))` }}>
              <div className="slider-thumb" style={{ left: `${(rgb.r / 255) * 100}%` }} />
            </div>
            <span className="slider-value">{rgb.r}</span>
          </div>

          <div className="color-slider">
            <span className="slider-label">Green</span>
            <div className="slider-track" style={{ background: `linear-gradient(to right, rgb(${rgb.r}, 0, ${rgb.b}), rgb(${rgb.r}, 255, ${rgb.b}))` }}>
              <div className="slider-thumb" style={{ left: `${(rgb.g / 255) * 100}%` }} />
            </div>
            <span className="slider-value">{rgb.g}</span>
          </div>

          <div className="color-slider">
            <span className="slider-label">Blue</span>
            <div className="slider-track" style={{ background: `linear-gradient(to right, rgb(${rgb.r}, ${rgb.g}, 0), rgb(${rgb.r}, ${rgb.g}, 255))` }}>
              <div className="slider-thumb" style={{ left: `${(rgb.b / 255) * 100}%` }} />
            </div>
            <span className="slider-value">{rgb.b}</span>
          </div>

          {showAlpha && (
            <div className="color-slider alpha-slider">
              <span className="slider-label">Alpha</span>
              <div className="slider-track">
                <div className="slider-thumb" style={{ left: `${((rgb.a || 1) * 100)}%` }} />
              </div>
              <span className="slider-value">{Math.round((rgb.a || 1) * 100)}%</span>
            </div>
          )}
        </div>
      </div>
    );
  };

  /**
   * Render wheel
   */
  private renderWheel = (): ReactNode => {
    const { wheelRender, showAlpha } = this.props;
    const { value } = this.state;

    const wheelProps: IColorPickerWheelProps = {
      value,
      showAlpha,
      onChange: this.handleWheelChange,
      onClose: this.closeDropdown,
      className: 'color-picker-wheel'
    };

    if (wheelRender) {
      return wheelProps(wheelProps);
    }

    return (
      <div className="color-picker-wheel">
        <div className="wheel-header">
          <div className="wheel-title">
            Color Wheel
          </div>
        </div>

        <div className="color-wheel">
          <div className="wheel-container">
            <div className="wheel-pointer" />
          </div>

          <div className="brightness-slider">
            <div className="slider-track">
              <div className="slider-thumb" style={{ top: '50%' }} />
            </div>
          </div>
        </div>

        {showAlpha && (
          <div className="alpha-wheel">
            <div className="alpha-track">
              <div className="alpha-thumb" style={{ left: '50%' }} />
            </div>
          </div>
        )}
      </div>
    );
  };

  /**
   * Render loading state
   */
  private renderLoading = (): ReactNode => {
    const { loadingMessage } = this.props;

    return (
      <Container variant="default" className="color-picker-loading">
        <StatusIndicator
          theme={this.props.theme}
          status="loading"
          size="sm"
          variant="subtle"
        />
        <Text variant="body2">{loadingMessage}</Text>
      </Container>
    );
  };

  /**
   * Render error state
   */
  private renderError = (error: Error): ReactNode => {
    const { theme } = this.props;

    return (
      <Container variant="default" className={css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `}>
        <Container variant="default" className={css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `}>
          <Text variant="h3">🚨 ColorPicker Error</Text>
        </Container>

        <Text variant="body2" className={css`margin: 0 0 ${theme.spacing.md} 0; font-size: ${theme.typography.fontSize.base};`}>
          {error.message}
        </Text>

        <Button
          variant="primary"
          size="sm"
          onClick={this.handleRetry}
          theme={theme}
        >
          <Text variant="body2">Retry</Text>
        </Button>
      </Container>
    );
  };

  public override render(): ReactNode {
    const {
      theme,
      variant = 'default',
      size = 'md',
      format = 'hex',
      bordered = false,
      disabled = false,
      readonly = false,
      loading = false,
      showPresets = true,
      showSlider = true,
      showWheel = true,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = 'polite'
    } = this.props;

    const { isMounted, isOpen, activeTab, value } = this.state;

    if (!isMounted) {
      return null;
    }

    if (loading) {
      return this.renderLoading();
    }

    const colorPickerStyles = createColorPickerStyles(theme, {
      variant,
      size,
      format,
      bordered,
      disabled,
      loading,
      showClear: this.props.showClear,
      showPresets,
      showPreview: this.props.showPreview,
      showInput: this.props.showInput,
      showSlider,
      showWheel,
      showAlpha: this.props.showAlpha,
      showIcon: this.props.showIcon,
      isOpen,
      activeTab,
      value
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createColorPickerAnimations();

    return (
      <Container
        variant="default"
        className={css`${colorPickerStyles} ${responsiveStyles} ${animations}`}
        ref={this.dropdownRef}
        role="group"
        aria-label={ariaLabel || 'Color Picker'}
        aria-live={ariaLive}
        testId={testId}
        id={id}
      >
        {this.renderInput()}

        <Container variant="default" className="color-picker-dropdown">
          {(showPresets || showSlider || showWheel) && (
            <Container variant="default" className="color-picker-tabs">
              {showPresets && (
                <Button
                  variant={activeTab === 'palette' ? 'primary' : 'ghost'}
                  size="sm"
                  className={`color-picker-tab ${activeTab === 'palette' ? 'active' : ''}`}
                  onClick={() => this.handleTabChange('palette')}
                  theme={theme}
                >
                  <Text variant="body2">Palette</Text>
                </Button>
              )}
              {showSlider && (
                <Button
                  variant={activeTab === 'slider' ? 'primary' : 'ghost'}
                  size="sm"
                  className={`color-picker-tab ${activeTab === 'slider' ? 'active' : ''}`}
                  onClick={() => this.handleTabChange('slider')}
                  theme={theme}
                >
                  <Text variant="body2">Slider</Text>
                </Button>
              )}
              {showWheel && (
                <Button
                  variant={activeTab === 'wheel' ? 'primary' : 'ghost'}
                  size="sm"
                  className={`color-picker-tab ${activeTab === 'wheel' ? 'active' : ''}`}
                  onClick={() => this.handleTabChange('wheel')}
                  theme={theme}
                >
                  <Text variant="body2">Wheel</Text>
                </Button>
              )}
            </Container>
          )}

          <Container variant="default" className="color-picker-content">
            {this.renderPalette()}
            {this.renderSlider()}
            {this.renderWheel()}
          </Container>
        </Container>
      </Container>
    );
  }
}

export default ColorPicker;
