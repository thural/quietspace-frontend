import * as React from 'react';
import { PureComponent, ReactNode } from 'react';
import type { ThemeTokens } from '@quiet-space/core-theming';
import Button from '../../../atoms/Button';
import Text from '../../../atoms/Text';
import Container from '../../../atoms/Container';

/**
 * Empty State Props
 */
export interface IEmptyStateProps {
  /** Theme tokens */
  theme: ThemeTokens;

  /** Type of empty state */
  type: 'empty' | 'loading' | 'error';

  /** Icon to display */
  icon?: ReactNode;

  /** Title text */
  title?: string;

  /** Description text */
  description?: string;

  /** Action button text */
  actionText?: string;

  /** Action button handler */
  onAction?: () => void;

  /** Additional className */
  className?: string;

  /** Test ID */
  testId?: string;
}

/**
 * Empty State Organism
 * 
 * Displays empty, loading, or error states with consistent styling.
 * Used across notification center and other components.
 */
export class EmptyState extends PureComponent<IEmptyStateProps> {
  static displayName = 'EmptyState';

  static defaultProps: Partial<IEmptyStateProps> = {
    type: 'empty',
    className: '',
    testId: 'empty-state'
  };

  /**
   * Get container styles
   */
  private getContainerStyles = (): React.CSSProperties => {
    const { theme } = this.props;

    return {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: theme.spacing.xl,
      gap: theme.spacing.md,
      textAlign: 'center' as const,
      minHeight: '200px'
    };
  };

  /**
   * Get icon styles
   */
  private getIconStyles = (): React.CSSProperties => {
    return {
      fontSize: '48px',
      lineHeight: 1,
      opacity: 0.6
    };
  };

  /**
   * Get title styles
   */
  private getTitleStyles = (): React.CSSProperties => {
    const { theme } = this.props;

    return {
      margin: 0,
      fontFamily: 'system-ui, sans-serif',
      fontSize: theme.typography.fontSize.lg,
      fontWeight: theme.typography.fontWeight.semibold,
      color: theme.colors.text.primary,
      lineHeight: theme.typography.lineHeight.tight
    };
  };

  /**
   * Get description styles
   */
  private getDescriptionStyles = (): React.CSSProperties => {
    const { theme } = this.props;

    return {
      margin: 0,
      fontFamily: 'system-ui, sans-serif',
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.text.secondary,
      lineHeight: theme.typography.lineHeight.normal,
      maxWidth: '300px'
    };
  };

  /**
   * Get default icon based on type
   */
  private getDefaultIcon = (): ReactNode => {
    const { type } = this.props;

    switch (type) {
      case 'loading':
        return (
          <div
            style={{
              width: '32px',
              height: '32px',
              border: '3px solid #e0e0e0',
              borderTop: '3px solid #1976d2',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }}
          >
            <style>{`
              @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
              }
            `}</style>
          </div>
        );
      case 'error':
        return <span style={this.getIconStyles()}>⚠️</span>;
      case 'empty':
      default:
        return <span style={this.getIconStyles()}>📭</span>;
    }
  };

  /**
   * Get default title based on type
   */
  private getDefaultTitle = (): string => {
    const { type } = this.props;

    switch (type) {
      case 'loading':
        return 'Loading...';
      case 'error':
        return 'Something went wrong';
      case 'empty':
      default:
        return 'No notifications';
    }
  };

  /**
   * Get default description based on type
   */
  private getDefaultDescription = (): string => {
    const { type } = this.props;

    switch (type) {
      case 'loading':
        return 'Please wait while we load your notifications';
      case 'error':
        return 'We encountered an error while loading notifications';
      case 'empty':
      default:
        return 'You have no notifications at this time';
    }
  };

  /**
   * Get default action text based on type
   */
  private getDefaultActionText = (): string | undefined => {
    const { type } = this.props;

    switch (type) {
      case 'error':
        return 'Retry';
      case 'empty':
        return 'Refresh';
      case 'loading':
      default:
        return undefined;
    }
  };

  /**
   * Render icon
   */
  private renderIcon = (): ReactNode => {
    const { icon } = this.props;

    return icon || this.getDefaultIcon();
  };

  /**
   * Render title
   */
  private renderTitle = (): ReactNode => {
    const { title } = this.props;
    const titleText = title || this.getDefaultTitle();

    return (
      <Text variant="h3" style={this.getTitleStyles()}>
        {titleText}
      </Text>
    );
  };

  /**
   * Render description
   */
  private renderDescription = (): ReactNode => {
    const { description } = this.props;
    const descriptionText = description || this.getDefaultDescription();

    return (
      <Text variant="body2" style={this.getDescriptionStyles()}>
        {descriptionText}
      </Text>
    );
  };

  /**
   * Render action button
   */
  private renderActionButton = (): ReactNode => {
    const { actionText, onAction, theme } = this.props;
    const buttonText = actionText || this.getDefaultActionText();

    if (!buttonText || !onAction) {
      return null;
    }

    return (
      <Button
        variant="primary"
        size="sm"
        onClick={onAction}
        theme={theme}
      >
        {buttonText}
      </Button>
    );
  };

  /**
   * Main render method
   */
  public render(): ReactNode {
    const { testId, className } = this.props;

    return (
      <Container
        variant="default"
        style={this.getContainerStyles()}
        className={className}
        testId={testId}
      >
        {this.renderIcon()}
        {this.renderTitle()}
        {this.renderDescription()}
        {this.renderActionButton()}
      </Container>
    );
  }
}

export default EmptyState;
