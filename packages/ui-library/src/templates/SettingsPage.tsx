/**
 * Settings Page Template - Settings page template with TabContainer and form organisms
 * 
 * Provides a comprehensive settings page layout with tabbed navigation,
 * form sections, and settings management. Composes TabContainer organism
 * with form organisms and additional layout components.
 * 
 * @author QuietSpace UI Library
 * @version 5.0.0 - Atomic Design
 */

import * as React from 'react';
import { PureComponent, forwardRef, ReactNode, RefObject } from 'react';
import { css, cx } from '@emotion/css';
import type { ThemeTokens } from '@quiet-space/core-theming';
import type { ComponentSize } from '../utils/types';
import type { BaseComponentProps } from '../utils/types';
import TabContainer from '../organisms/tabs/TabContainer';
import EnhancedForm from '../organisms/form/EnhancedForm';
import ModalSystem from '../organisms/modal/ModalSystem';
import NotificationSystem from '../organisms/notification/NotificationSystem';
import type { ITabConfig } from '../organisms/tabs/TabContainer';
import type { IFormFieldConfig } from '../organisms/form/EnhancedForm';
import type { IModalConfig } from '../organisms/modal/ModalSystem';
import type { INotificationConfig } from '../organisms/notification/NotificationSystem';

/**
 * Settings section configuration interface
 */
export interface ISettingsSection {
  /** Section unique identifier */
  id: string;

  /** Section title */
  title: string;

  /** Section description */
  description?: string;

  /** Section icon */
  icon?: ReactNode;

  /** Form fields for this section */
  fields: IFormFieldConfig[];

  /** Section content (alternative to form fields) */
  content?: ReactNode;

  /** Whether section is enabled */
  enabled?: boolean;

  /** Whether section has unsaved changes */
  hasChanges?: boolean;

  /** Section loading state */
  loading?: boolean;

  /** Section error state */
  error?: string;
}

/**
 * Settings page configuration interface
 */
export interface ISettingsPageConfig {
  /** Page title */
  title?: ReactNode;

  /** Page subtitle */
  subtitle?: ReactNode;

  /** Header content */
  header?: ReactNode;

  /** Sidebar content */
  sidebar?: ReactNode;

  /** Footer content */
  footer?: ReactNode;

  /** Settings sections */
  sections: ISettingsSection[];

  /** Whether to show sidebar */
  showSidebar?: boolean;

  /** Whether to show header */
  showHeader?: boolean;

  /** Whether to show footer */
  showFooter?: boolean;

  /** Tab orientation */
  tabOrientation?: 'horizontal' | 'vertical';

  /** Tab variant */
  tabVariant?: 'default' | 'outlined' | 'filled' | 'pills';

  /** Whether to show save buttons */
  showSaveButtons?: boolean;

  /** Whether to show reset buttons */
  showResetButtons?: boolean;

  /** Settings layout style */
  layout?: 'single-column' | 'two-column' | 'sidebar';

  /** Page padding */
  padding?: ComponentSize;

  /** Maximum width */
  maxWidth?: string | number;
}

/**
 * Settings page props interface
 */
export interface ISettingsPageProps extends Omit<BaseComponentProps, 'ref' | 'onClick'> {
  /** Settings page configuration */
  config: ISettingsPageConfig;

  /** Modal configurations */
  modals?: IModalConfig[];

  /** Notification configurations */
  notifications?: INotificationConfig[];

  /** Component size */
  size?: ComponentSize;

  /** Whether to show global notifications */
  showNotifications?: boolean;

  /** Whether to show global modals */
  showModals?: boolean;

  /** Maximum number of notifications */
  maxNotifications?: number;

  /** Maximum number of modals */
  maxModals?: number;

  /** Active tab */
  activeTab?: string;

  /** Default active tab */
  defaultActiveTab?: string;

  /** Settings handlers */
  onSave?: (sectionId: string, values: Record<string, any>) => Promise<void> | void;
  onSaveAll?: (values: Record<string, Record<string, any>>) => Promise<void> | void;
  onReset?: (sectionId: string) => void;
  onResetAll?: () => void;
  onTabChange?: (tabId: string) => void;
  onValidate?: (sectionId: string, values: Record<string, any>) => Record<string, string>;

  /** Modal system handlers */
  onModalAdd?: (modal: IModalConfig) => void;
  onModalRemove?: (key: string) => void;
  onModalClearAll?: () => void;

  /** Notification system handlers */
  onNotificationAdd?: (notification: INotificationConfig) => void;
  onNotificationRemove?: (key: string) => void;
  onNotificationClearAll?: () => void;

  /** Theme tokens */
  theme: ThemeTokens;
}

/**
 * Settings Page Template - Template for settings pages
 */
class SettingsPage extends PureComponent<ISettingsPageProps> {
  /**
   * Handle section save
   */
  private handleSectionSave = async (sectionId: string, values: Record<string, any>) => {
    if (this.props.onSave) {
      try {
        await this.props.onSave(sectionId, values);
      } catch (error) {
        console.error('Settings save error:', error);
      }
    }
  };

  /**
   * Handle save all
   */
  private handleSaveAll = async (allValues: Record<string, Record<string, any>>) => {
    if (this.props.onSaveAll) {
      try {
        await this.props.onSaveAll(allValues);
      } catch (error) {
        console.error('Settings save all error:', error);
      }
    }
  };

  /**
   * Handle section reset
   */
  private handleSectionReset = (sectionId: string) => {
    if (this.props.onReset) {
      this.props.onReset(sectionId);
    }
  };

  /**
   * Handle reset all
   */
  private handleResetAll = () => {
    if (this.props.onResetAll) {
      this.props.onResetAll();
    }
  };

  /**
   * Handle tab change
   */
  private handleTabChange = (tabId: string) => {
    if (this.props.onTabChange) {
      this.props.onTabChange(tabId);
    }
  };

  /**
   * Handle section validation
   */
  private handleSectionValidate = (sectionId: string, values: Record<string, any>) => {
    if (this.props.onValidate) {
      return this.props.onValidate(sectionId, values);
    }
    return {};
  };

  /**
   * Get spacing value
   */
  private getSpacingValue = (spacing?: ComponentSize): string => {
    const { theme } = this.props;

    switch (spacing) {
      case 'xs':
        return theme.spacing.xs;
      case 'sm':
        return theme.spacing.sm;
      case 'md':
        return theme.spacing.md;
      case 'lg':
        return theme.spacing.lg;
      case 'xl':
        return theme.spacing.xl;
      default:
        return theme.spacing.lg;
    }
  };

  /**
   * Get max width value
   */
  private getMaxWidthValue = (): string => {
    const { config } = this.props;
    const { maxWidth = '1000px' } = config;
    return typeof maxWidth === 'number' ? `${maxWidth}px` : maxWidth;
  };

  /**
   * Create settings page styles
   */
  private createSettingsPageStyles = (): string => {
    const { theme, className = '' } = this.props;
    const { config } = this.props;

    return css`
      .settings-page {
        display: flex;
        flex-direction: column;
        min-height: 100vh;
        background-color: ${theme.colors.background.primary};
        color: ${theme.colors.text.primary};
        padding: ${this.getSpacingValue(config.padding)};
        
        /* Header styles */
        .settings-header {
          flex-shrink: 0;
          background-color: ${theme.colors.background.secondary};
          border-bottom: 1px solid ${theme.colors.border.light};
          padding: ${theme.spacing.lg} ${theme.spacing.xl};
          
          ${!config.showHeader && css`
            display: none;
          `}
          
          .settings-title {
            font-size: ${theme.typography.fontSize['2xl']};
            font-weight: ${theme.typography.fontWeight.bold};
            color: ${theme.colors.text.primary};
            margin-bottom: ${theme.spacing.xs};
          }
          
          .settings-subtitle {
            font-size: ${theme.typography.fontSize.base};
            color: ${theme.colors.text.secondary};
          }
        }
        
        /* Main content wrapper */
        .settings-content-wrapper {
          display: flex;
          flex: 1;
          gap: ${theme.spacing.xl};
          overflow: hidden;
          
          ${config.layout === 'single-column' && css`
            flex-direction: column;
            max-width: ${this.getMaxWidthValue()};
            margin: 0 auto;
          `}
          
          ${config.layout === 'two-column' && css`
            flex-direction: row;
            max-width: ${this.getMaxWidthValue()};
            margin: 0 auto;
            
            @media (max-width: 768px) {
              flex-direction: column;
            }
          `}
          
          ${config.layout === 'sidebar' && css`
            position: relative;
          `}
        }
        
        /* Sidebar */
        .settings-sidebar {
          width: 280px;
          flex-shrink: 0;
          background-color: ${theme.colors.background.secondary};
          border-right: 1px solid ${theme.colors.border.light};
          overflow-y: auto;
          
          ${config.layout === 'sidebar' && css`
            position: sticky;
            top: ${theme.spacing.lg};
            height: fit-content;
          `}
          
          ${!config.showSidebar && css`
            display: none;
          `}
          
          @media (max-width: 768px) {
            width: 100%;
          }
        }
        
        /* Main settings area */
        .settings-main {
          flex: 1;
          display: flex;
          flex-direction: column;
          overflow-y: auto;
          
          ${config.layout === 'sidebar' && css`
            max-width: ${this.getMaxWidthValue()};
          `}
        }
        
        /* Settings content */
        .settings-content {
          flex: 1;
          
          .section-header {
            margin-bottom: ${theme.spacing.lg};
            
            .section-title {
              font-size: ${theme.typography.fontSize.xl};
              font-weight: ${theme.typography.fontWeight.semibold};
              color: ${theme.colors.text.primary};
              margin-bottom: ${theme.spacing.sm};
            }
            
            .section-description {
              font-size: ${theme.typography.fontSize.base};
              color: ${theme.colors.text.secondary};
              line-height: ${theme.typography.lineHeight.relaxed};
            }
          }
          
          .section-form {
            background-color: ${theme.colors.background.secondary};
            border: 1px solid ${theme.colors.border.light};
            border-radius: ${theme.radius.lg};
            padding: ${theme.spacing.xl};
            margin-bottom: ${theme.spacing.xl};
            
            .section-actions {
              display: flex;
              gap: ${theme.spacing.md};
              justify-content: flex-end;
              margin-top: ${theme.spacing.xl};
              padding-top: ${theme.spacing.lg};
              border-top: 1px solid ${theme.colors.border.light};
            }
          }
          
          .section-content {
            background-color: ${theme.colors.background.secondary};
            border: 1px solid ${theme.colors.border.light};
            border-radius: ${theme.radius.lg};
            padding: ${theme.spacing.xl};
            margin-bottom: ${theme.spacing.xl};
          }
        }
        
        /* Footer */
        .settings-footer {
          flex-shrink: 0;
          background-color: ${theme.colors.background.secondary};
          border-top: 1px solid ${theme.colors.border.light};
          padding: ${theme.spacing.lg} ${theme.spacing.xl};
          
          ${!config.showFooter && css`
            display: none;
          `}
          
          .footer-actions {
            display: flex;
            gap: ${theme.spacing.md};
            justify-content: space-between;
            align-items: center;
          }
        }
        
        /* Loading and error states */
        .section-loading {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 200px;
          color: ${theme.colors.text.secondary};
        }
        
        .section-error {
          background-color: #fef2f2;
          border: 1px solid #fee2e2;
          border-radius: ${theme.radius.md};
          padding: ${theme.spacing.md};
          margin-bottom: ${theme.spacing.lg};
          color: #991b1b;
        }
        
        /* Responsive design */
        @media (max-width: 768px) {
          padding: ${theme.spacing.md};
          
          .settings-content-wrapper {
            gap: ${theme.spacing.lg};
          }
          
          .section-form,
          .section-content {
            padding: ${theme.spacing.lg};
          }
          
          .section-actions {
            flex-direction: column;
            
            button {
              width: 100%;
            }
          }
        }
      }
    `;
  };

  /**
   * Convert sections to tab configuration
   */
  private sectionsToTabs = (): ITabConfig[] => {
    const { sections } = this.props.config;

    return sections.map((section) => ({
      value: section.id,
      label: section.title,
      leftSection: section.icon,
      content: this.renderSectionContent(section)
    }));
  };

  /**
   * Render section content
   */
  private renderSectionContent = (section: ISettingsSection): ReactNode => {
    if (section.loading) {
      return (
        <div className="section-loading">
          Loading settings...
        </div>
      );
    }

    if (section.error) {
      return (
        <div className="section-error">
          {section.error}
        </div>
      );
    }

    if (section.content) {
      return (
        <div className="section-content">
          {section.content}
        </div>
      );
    }

    return (
      <div className="section-form">
        <EnhancedForm
          id={section.id}
          fields={section.fields}
          onSubmit={(values) => this.handleSectionSave(section.id, values)}
          submitText="Save Changes"
          onCancel={this.props.config.showResetButtons ? () => this.handleSectionReset(section.id) : undefined}
          theme={this.props.theme}
        />
      </div>
    );
  };

  public override render(): ReactNode {
    const {
      config,
      modals = [],
      notifications = [],
      size = 'md',
      showNotifications = true,
      showModals = true,
      maxNotifications = 5,
      maxModals = 3,
      activeTab,
      defaultActiveTab,
      className = '',
      testId
    } = this.props;

    const tabs = this.sectionsToTabs();

    return (
      <div
        className={cx('settings-page', this.createSettingsPageStyles(), className)}
        data-testid={testId}
      >
        {/* Header */}
        {config.showHeader && (
          <header className="settings-header">
            {config.header || (
              <div>
                {config.title && (
                  <h1 className="settings-title">{config.title}</h1>
                )}
                {config.subtitle && (
                  <p className="settings-subtitle">{config.subtitle}</p>
                )}
              </div>
            )}
          </header>
        )}

        {/* Main content wrapper */}
        <div className="settings-content-wrapper">
          {/* Sidebar */}
          {config.showSidebar && config.sidebar && (
            <aside className="settings-sidebar">
              {config.sidebar}
            </aside>
          )}

          {/* Main settings area */}
          <main className="settings-main">
            <div className="settings-content">
              {/* Tab Container */}
              <TabContainer
                tabs={tabs}
                activeValue={activeTab}
                defaultActiveValue={defaultActiveTab || (tabs.length > 0 ? tabs[0].value : '')}
                orientation={config.tabOrientation || 'horizontal'}
                variant={config.tabVariant || 'default'}
                onChange={this.handleTabChange}
                theme={this.props.theme}
              />
            </div>
          </main>
        </div>

        {/* Footer */}
        {config.showFooter && (
          <footer className="settings-footer">
            {config.footer || (
              <div className="footer-actions">
                <div>
                  {config.showResetButtons && (
                    <button onClick={this.handleResetAll}>
                      Reset All
                    </button>
                  )}
                </div>
                <div>
                  {config.showSaveButtons && (
                    <button onClick={() => this.handleSaveAll({})}>
                      Save All Changes
                    </button>
                  )}
                </div>
              </div>
            )}
          </footer>
        )}

        {/* Modal System */}
        {showModals && modals.length > 0 && (
          <ModalSystem
            modals={modals}
            maxModals={maxModals}
            onAdd={this.props.onModalAdd}
            onRemove={this.props.onModalRemove}
            onClearAll={this.props.onModalClearAll}
            theme={this.props.theme}
          />
        )}

        {/* Notification System */}
        {showNotifications && notifications.length > 0 && (
          <NotificationSystem
            notifications={notifications}
            maxNotifications={maxNotifications}
            onAdd={this.props.onNotificationAdd}
            onRemove={this.props.onNotificationRemove}
            onClearAll={this.props.onNotificationClearAll}
            theme={this.props.theme}
          />
        )}
      </div>
    );
  }
}

/**
 * Forward ref wrapper for SettingsPage
 */
const SettingsPageWithRef = forwardRef<HTMLDivElement, ISettingsPageProps>(
  (props, ref) => {
    return <SettingsPage {...props} ref={ref as any} />;
  }
);

SettingsPageWithRef.displayName = 'SettingsPage';

export default SettingsPageWithRef;
