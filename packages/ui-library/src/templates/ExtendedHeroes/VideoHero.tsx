/**
 * Video Hero Component
 * 
 * Enterprise-grade video hero with background video,
 * overlay content, and comprehensive theming.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

import * as React from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { 
  IVideoHeroProps, 
  HeroContent,
  HeroAction,
  ExtendedHeroVariant,
  ExtendedHeroSize,
  ExtendedHeroAlignment
} from '../interfaces/ExtendedHeroes.types';
import {
  createExtendedHeroStyles,
  createHeroContentStyles
} from '../styles/ExtendedHeroes.styles';

// Import atoms for composition
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';

/**
 * Video Hero Component
 * 
 * A comprehensive video hero that provides background video,
 * overlay content, and flexible configuration for enterprise applications.
 * Follows atomic design principles as a template component.
 */
export class VideoHero extends React.PureComponent<IVideoHeroProps> {
  private videoRef = React.createRef<HTMLVideoElement>();

  static defaultProps: Partial<IVideoHeroProps> = {
    variant: 'primary',
    size: 'md',
    alignment: 'center',
    autoplay: true,
    muted: true,
    loop: true,
    controls: false,
    overlayOpacity: 0.4,
    testId: 'video-hero'
  };

  /**
   * Component did mount - initialize video
   */
  public componentDidMount(): void {
    this.initializeVideo();
  }

  /**
   * Initialize video playback
   */
  private initializeVideo = (): void => {
    const { autoplay, muted } = this.props;
    const video = this.videoRef.current;
    
    if (video) {
      video.muted = muted || true;
      
      if (autoplay) {
        video.play().catch(error => {
          console.warn('Video autoplay failed:', error);
        });
      }
    }
  };

  /**
   * Handle action click
   */
  private handleActionClick = (action: HeroAction): void => {
    const { onActionClick } = this.props;
    
    if (onActionClick) {
      onActionClick(action);
    }
    
    if (action.onClick) {
      action.onClick();
    }
    
    if (action.url) {
      window.location.href = action.url;
    }
  };

  /**
   * Handle video play/pause
   */
  private handleVideoToggle = (): void => {
    const video = this.videoRef.current;
    
    if (video) {
      if (video.paused) {
        video.play();
      } else {
        video.pause();
      }
    }
  };

  /**
   * Validates component props
   */
  private validateProps = (props: IVideoHeroProps): boolean => {
    if (!props.content || !props.content.title) {
      console.warn('VideoHero: content.title is required');
      return false;
    }
    
    if (!props.videoUrl) {
      console.warn('VideoHero: videoUrl is required');
      return false;
    }
    
    return true;
  };

  /**
   * Validates theme prop presence
   */
  private validateTheme = (): void => {
    if (!this.props.theme) {
      throw new Error('VideoHero component requires a theme prop');
    }
  };

  /**
   * Get theme for styling
   */
  private getTheme = (): ThemeTokens => {
    this.validateTheme();
    return this.props.theme!;
  };

  /**
   * Render hero content
   */
  private renderHeroContent = (): React.ReactNode => {
    const { theme, content, alignment } = this.props;
    
    const contentStyles = createHeroContentStyles(theme, {
      alignment,
      maxWidth: '800px'
    });
    
    return (
      <div className={contentStyles}>
        {/* Title */}
        <Text
          theme={theme}
          variant="h1"
          weight="bold"
          color="inherit"
          className="hero-title"
        >
          {content.title}
        </Text>
        
        {/* Subtitle */}
        {content.subtitle && (
          <Text
            theme={theme}
            variant="h3"
            weight="medium"
            color="inherit"
            className="hero-subtitle"
          >
            {content.subtitle}
          </Text>
        )}
        
        {/* Description */}
        {content.description && (
          <Text
            theme={theme}
            variant="body1"
            color="inherit"
            className="hero-description"
          >
            {content.description}
          </Text>
        )}
        
        {/* Actions */}
        {content.actions && content.actions.length > 0 && (
          <div className="hero-actions">
            {content.actions.map(action => (
              <Button
                key={action.id}
                theme={theme}
                variant={action.variant || 'primary'}
                size={action.size || 'md'}
                onClick={() => this.handleActionClick(action)}
                disabled={action.disabled}
                style={{ 
                  background: action.variant === 'outline' ? 'transparent' : undefined,
                  border: action.variant === 'outline' ? `2px solid ${theme.colors.text.inverse || '#ffffff'}` : undefined,
                  color: action.variant === 'outline' ? theme.colors.text.inverse || '#ffffff' : undefined
                }}
              >
                {action.icon && <span style={{ marginRight: theme.spacing.xs }}>{action.icon}</span>}
                {action.label}
              </Button>
            ))}
          </div>
        )}
        
        {/* Custom Content */}
        {content.customContent}
      </div>
    );
  };

  /**
   * Main render method
   */
  public override render(): React.ReactNode {
    const {
      theme,
      content,
      videoUrl,
      posterImage,
      autoplay = true,
      muted = true,
      loop = true,
      controls = false,
      variant = 'primary',
      size = 'md',
      alignment = 'center',
      overlayOpacity = 0.4,
      className,
      testId
    } = this.props;

    // Validate props
    if (!this.validateProps(this.props)) {
      return null;
    }

    // Get theme
    const heroTheme = this.getTheme();

    // Generate styles
    const heroStyles = createExtendedHeroStyles(heroTheme, {
      type: 'video',
      variant,
      size,
      alignment,
      overlayOpacity,
      fullHeight: true
    });

    // Combine class names
    const combinedClassName = [
      heroStyles,
      className
    ].filter(Boolean).join(' ');

    return (
      <section
        className={combinedClassName}
        data-testid={testId}
        role="banner"
        aria-label="Video hero section"
      >
        {/* Background Video */}
        <video
          ref={this.videoRef}
          className="hero-video"
          src={videoUrl}
          poster={posterImage}
          autoPlay={autoplay}
          muted={muted}
          loop={loop}
          controls={controls}
          playsInline
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 0
          }}
        />
        
        {/* Video Overlay */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `rgba(0, 0, 0, ${overlayOpacity})`,
            zIndex: 1
          }}
        />
        
        {/* Hero Content */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            width: '100%',
            maxWidth: '1200px',
            margin: '0 auto',
            padding: heroTheme.spacing.xl
          }}
        >
          {this.renderHeroContent()}
        </div>
        
        {/* Video Controls (if enabled) */}
        {controls && (
          <div
            style={{
              position: 'absolute',
              bottom: heroTheme.spacing.lg,
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 3
            }}
          >
            <Button
              theme={heroTheme}
              variant="secondary"
              size="sm"
              onClick={this.handleVideoToggle}
              style={{
                background: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                color: heroTheme.colors.text.inverse || '#ffffff'
              }}
            >
              ⏯️ Play/Pause
            </Button>
          </div>
        )}
      </section>
    );
  }
}

export default VideoHero;
