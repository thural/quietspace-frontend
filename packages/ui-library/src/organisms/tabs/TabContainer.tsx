/**
 * Tab Container Organism - Complete tab system composed of TabList and TabPanel molecules
 * 
 * Composes TabList and TabPanel molecules into a complete tab system with
 * state management, keyboard navigation, and comprehensive accessibility.
 * Refactored to use Text, Button, Image, and StatusIndicator atoms for better
 * separation of concerns and reusability.
 * 
 * @author QuietSpace UI Library
 * @version 6.0.0 - Enhanced Atomic Design
 */

import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import { forwardRef, KeyboardEvent, PureComponent, ReactNode } from 'react';
import TabList from '../../molecules/tabs/TabList';
import TabPanel from '../../molecules/tabs/TabPanel';
import type { BaseComponentProps, ComponentSize } from '../../utils/types';
// Import atoms for atomic composition
import Container from '../../atoms/Container';
import Text from '../../atoms/Text';
import Button from '../../atoms/Button';
import Image from '../../atoms/Image';
import StatusIndicator from '../../atoms/StatusIndicator';

/**
 * Tab configuration interface
 */
export interface ITabConfig {
  /** Tab unique identifier */
  value: string;

  /** Tab label */
  label: string;

  /** Tab content */
  content: ReactNode;

  /** Whether tab is disabled */
  disabled?: boolean;

  /** Left section content */
  leftSection?: ReactNode;

  /** Right section content */
  rightSection?: ReactNode;
}

/**
 * Tab container props interface
 */
export interface ITabContainerProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Tab configurations */
  tabs: ITabConfig[];

  /** Active tab value */
  activeValue?: string;

  /** Default active tab value */
  defaultActiveValue?: string;

  /** Component size */
  size?: ComponentSize;

  /** Tab orientation */
  orientation?: 'horizontal' | 'vertical';

  /** Tab variant */
  variant?: 'default' | 'outlined' | 'filled' | 'pills';

  /** Tab color */
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';

  /** Whether to show indicators */
  showIndicators?: boolean;

  /** Whether tabs are animated */
  animated?: boolean;

  /** Tab panel padding */
  panelPadding?: ComponentSize | 'none';

  /** Whether panels are scrollable */
  scrollable?: boolean;

  /** Maximum height for panels */
  maxHeight?: string | number;

  /** Change handler */
  onChange?: (value: string) => void;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Tab container state interface
 */
export interface ITabContainerState {
  /** Active tab value */
  activeValue: string;
}

/**
 * Tab Container Component - Organism for complete tab systems
 */
class TabContainer extends PureComponent<ITabContainerProps, ITabContainerState> {
  constructor(props: ITabContainerProps) {
    super(props);

    const defaultActive = props.defaultActiveValue || (props.tabs.length > 0 ? props.tabs[0].value : '');

    this.state = {
      activeValue: props.activeValue || defaultActive
    };
  }

  /**
   * Handle tab change
   */
  private handleTabChange = (value: string) => {
    this.setState({ activeValue: value });

    if (this.props.onChange) {
      this.props.onChange(value);
    }
  };

  /**
   * Handle keyboard navigation
   */
  private handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const { activeValue, tabs } = this.props;
    const { activeValue: stateActiveValue } = this.state;

    const currentActiveValue = activeValue || stateActiveValue;
    const currentIndex = tabs.findIndex(tab => tab.value === currentActiveValue);

    if (currentIndex === -1) return;

    let nextIndex = currentIndex;

    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        nextIndex = (currentIndex + 1) % tabs.length;
        break;

      case 'ArrowLeft':
      case 'ArrowUp':
        nextIndex = currentIndex === 0 ? tabs.length - 1 : currentIndex - 1;
        break;

      case 'Home':
        nextIndex = 0;
        break;

      case 'End':
        nextIndex = tabs.length - 1;
        break;

      default:
        return;
    }

    if (nextIndex !== currentIndex) {
      event.preventDefault();
      const nextTab = tabs[nextIndex];
      this.handleTabChange(nextTab.value);
    }
  };

  /**
   * Get active tab content
   */
  private getActiveTabContent = (): ReactNode => {
    const { activeValue, tabs } = this.props;
    const { activeValue: stateActiveValue } = this.state;

    const currentActiveValue = activeValue || stateActiveValue;
    const activeTab = tabs.find(tab => tab.value === currentActiveValue);

    return activeTab ? activeTab.content : null;
  };

  /**
   * Create tab container styles
   */
  private createTabContainerStyles = (): string => {
    const { theme, orientation = 'horizontal', className = '' } = this.props;

    return css`
      .tab-container {
        display: flex;
        flex-direction: column;
        width: 100%;
        
        ${orientation === 'horizontal' && css`
          /* Horizontal layout */
        `}
        
        ${orientation === 'vertical' && css`
          flex-direction: row;
          min-height: 400px;
        `}
        
        /* Tab panels wrapper */
        .tab-panels-wrapper {
          flex: 1;
          position: relative;
          
          ${orientation === 'vertical' && css`
            margin-left: ${theme.spacing.md};
            border-left: 1px solid ${theme.colors.border.light};
          `}
        }
        
        /* Focus management */
        &:focus-within {
          outline: 2px solid ${theme.colors.brand[300]};
          outline-offset: 2px;
          border-radius: ${theme.radius.md};
        }
        
        /* Responsive design */
        @media (max-width: 768px) {
          ${orientation === 'vertical' && css`
            flex-direction: column;
            min-height: auto;
            
            .tab-panels-wrapper {
              margin-left: 0;
              margin-top: ${theme.spacing.md};
              border-left: none;
              border-top: 1px solid ${theme.colors.border.light};
            }
          `}
        }
      }
    `;
  };

  public override componentDidUpdate(prevProps: ITabContainerProps): void {
    // Update active value if prop changes
    if (prevProps.activeValue !== this.props.activeValue && this.props.activeValue) {
      this.setState({ activeValue: this.props.activeValue });
    }
  }

  public override render(): ReactNode {
    const {
      tabs,
      activeValue,
      size = 'md',
      orientation = 'horizontal',
      variant = 'default',
      color = 'primary',
      showIndicators = false,
      animated = false,
      panelPadding = 'lg',
      scrollable = false,
      maxHeight,
      className = '',
      testId
    } = this.props;

    const { activeValue: stateActiveValue } = this.state;
    const currentActiveValue = activeValue || stateActiveValue;

    return (
      <Container
        variant="default"
        className={cx('tab-container', this.createTabContainerStyles(), className)}
        testId={testId}
        role="application"
        aria-label="Tab container"
        onKeyDown={this.handleKeyDown}
      >
        {/* Tab list */}
        <TabList
          activeValue={currentActiveValue}
          tabs={tabs.map(tab => ({
            value: tab.value,
            label: tab.label,
            leftSection: tab.leftSection,
            rightSection: tab.rightSection,
            disabled: tab.disabled
          }))}
          orientation={orientation}
          size={size}
          variant={variant}
          color={color}
          showIndicators={showIndicators}
          animated={animated}
          onChange={this.handleTabChange}
          theme={this.props.theme}
        />

        {/* Tab panels wrapper */}
        <Container variant="default" className="tab-panels-wrapper">
          {tabs.map((tab) => (
            <TabPanel
              key={tab.value}
              value={tab.value}
              active={tab.value === currentActiveValue}
              size={size}
              padding={panelPadding}
              // scrollable={scrollable}
              // maxHeight={maxHeight}
              animated={animated}
              theme={this.props.theme}
            >
              {tab.content}
            </TabPanel>
          ))}
        </Container>
      </Container>
    );
  }
}

/**
 * Forward ref wrapper for TabContainer
 */
const TabContainerWithRef = forwardRef<HTMLDivElement, ITabContainerProps>(
  (props, ref) => {
    return <TabContainer {...props} ref={ref as any} />;
  }
);

TabContainerWithRef.displayName = 'TabContainer';

export default TabContainerWithRef;
