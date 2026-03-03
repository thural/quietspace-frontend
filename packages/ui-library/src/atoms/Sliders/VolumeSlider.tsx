/**
 * Volume Slider Component
 * 
 * Specialized slider for volume control with mute functionality,
 * volume icons, and percentage display.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { IVolumeSliderProps } from './interfaces/Sliders.types';
import Slider from './Slider';

/**
 * Volume Slider Component
 * 
 * A specialized slider component designed for volume control
 * with mute functionality, volume icons, and percentage display.
 */
export class VolumeSlider extends React.PureComponent<IVolumeSliderProps> {
  static defaultProps: Partial<IVolumeSliderProps> = {
    config: {
      showIcon: true,
      muteOnZero: true,
      volumeLevels: [0, 25, 50, 75, 100],
      showPercentage: true,
      min: 0,
      max: 100,
      step: 1
    },
    defaultValue: 50,
    testId: 'volume-slider'
  };

  private previousVolume = 50;

  /**
   * Handle volume change
   */
  private handleVolumeChange = (value: number): void => {
    const { onVolumeChange, config } = this.props;
    const isMuted = config?.muteOnZero ? value === 0 : false;
    
    this.previousVolume = value;
    
    if (onVolumeChange) {
      onVolumeChange(value, isMuted);
    }
  };

  /**
   * Handle mute toggle
   */
  private handleMuteToggle = (): void => {
    const { value, onMuteToggle, config } = this.props;
    const currentVolume = value as number;
    const isMuted = config?.muteOnZero ? currentVolume === 0 : false;
    
    if (onMuteToggle) {
      if (isMuted) {
        // Unmute to previous volume
        onMuteToggle(false);
        if (this.props.onChange) {
          this.props.onChange(this.previousVolume);
        }
      } else {
        // Mute
        onMuteToggle(true);
        if (this.props.onChange) {
          this.props.onChange(0);
        }
      }
    }
  };

  /**
   * Get volume icon
   */
  private getVolumeIcon = (volume: number, isMuted: boolean): string => {
    if (isMuted || volume === 0) return '🔇';
    if (volume <= 25) return '🔈';
    if (volume <= 50) return '🔉';
    if (volume <= 75) return '🔊';
    return '🔊';
  };

  /**
   * Format volume value
   */
  private formatVolumeValue = (value: number): string => {
    return `${value}%`;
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

    const isMuted = config?.muteOnZero ? (value as number) === 0 : false;
    const volumeIcon = config?.showIcon ? this.getVolumeIcon(value as number, isMuted) : undefined;
    const formatter = config?.showPercentage ? this.formatVolumeValue : undefined;

    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing.md }}>
        {/* Volume Icon */}
        {config?.showIcon && (
          <button
            type="button"
            onClick={this.handleMuteToggle}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '1.5rem',
              cursor: 'pointer',
              padding: theme.spacing.sm,
              borderRadius: theme.radius.md,
              transition: 'all 0.2s ease'
            }}
            data-testid={`${testId}-mute-button`}
          >
            {volumeIcon}
          </button>
        )}

        {/* Volume Slider */}
        <Slider
          theme={theme}
          type="single"
          value={value}
          min={config?.min}
          max={config?.max}
          step={config?.step}
          size="md"
          variant={isMuted ? 'secondary' : 'primary'}
          showValue={config?.showPercentage}
          formatter={formatter}
          className={className}
          testId={testId}
          onChange={this.handleVolumeChange}
          onChangeStart={onChangeStart}
          onChangeEnd={onChangeEnd}
        />
      </div>
    );
  }
}

export default VolumeSlider;
