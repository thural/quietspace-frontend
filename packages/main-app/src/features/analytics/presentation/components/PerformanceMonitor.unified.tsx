/**
 * Unified PerformanceMonitor Component
 * 
 * Complete PerformanceMonitor with all atomic capabilities.
 * Combines base and interactive functionality for enterprise use.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import React, { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import InteractivePerformanceMonitor from './PerformanceMonitor.interactive';
import type { IPerformanceMonitorProps } from './interfaces/IPerformanceMonitor';

/**
 * Unified PerformanceMonitor class component
 * Complete performance monitoring functionality with all features
 */
class PerformanceMonitor extends PureComponent<IPerformanceMonitorProps> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<IPerformanceMonitorProps> = {
        monitorState: 'idle',
        showHeader: true,
        showFooter: true,
        showSidebar: true,
        showToolbar: true,
        className: '',
        testId: 'performance-monitor'
    };

    /**
     * Renders loading state
     * @returns {ReactNode} Loading component
     */
    private renderLoading(): ReactNode {
        const { theme, className, testId } = this.props;

        const loadingContainerStyles = css`
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 400px;
            background: #ffffff;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        `;

        return (
            <div className={className} data-testid={testId}>
                <div className={loadingContainerStyles}>
                    <div>Loading performance monitor...</div>
                </div>
            </div>
        );
    }

    /**
     * Renders error state
     * @param {string} error - Error message
     * @returns {ReactNode} Error component
     */
    private renderError(error: string): ReactNode {
        const { theme, className, testId } = this.props;

        const errorContainerStyles = css`
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 16px;
            padding: 40px;
            background: #f8d7da;
            border-radius: 8px;
            color: #721c24;
        `;

        const retryButtonStyles = css`
            background: #dc3545;
            color: #ffffff;
            border: none;
            padding: 8px 16px;
            border-radius: 4px;
            cursor: pointer;
            transition: all 0.2s ease;

            &:hover {
                background: #c82333;
            }
        `;

        return (
            <div className={className} data-testid={testId}>
                <div className={errorContainerStyles}>
                    <div>❌ Error loading performance monitor</div>
                    <div>{error}</div>
                    <button className={retryButtonStyles}>
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    /**
     * Renders header
     * @returns {ReactNode} Header component
     */
    private renderHeader(): ReactNode {
        const { title, subtitle, showHeader, headerContent } = this.props;
        
        if (!showHeader) {
            return null;
        }

        const headerStyles = css`
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20px 0;
            border-bottom: 1px solid #e9ecef;
            margin-bottom: 24px;
        `;

        const titleStyles = css`
            font-size: 24px;
            font-weight: bold;
            color: #1a1a1a;
            margin: 0;
        `;

        const subtitleStyles = css`
            font-size: 14px;
            color: #6c757d;
            margin: 4px 0 0 0;
        `;

        return (
            <div className={headerStyles}>
                <div>
                    <h1 className={titleStyles}>{title || 'Performance Monitor'}</h1>
                    {subtitle && <p className={subtitleStyles}>{subtitle}</p>}
                </div>
                {headerContent}
            </div>
        );
    }

    /**
     * Renders footer
     * @returns {ReactNode} Footer component
     */
    private renderFooter(): ReactNode {
        const { showFooter, footerContent } = this.props;
        
        if (!showFooter) {
            return null;
        }

        const footerStyles = css`
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px 0;
            border-top: 1px solid #e9ecef;
            margin-top: 24px;
            color: #6c757d;
            font-size: 12px;
        `;

        return (
            <div className={footerStyles}>
                {footerContent || <div>Last updated: {new Date().toLocaleString()}</div>}
            </div>
        );
    }

    /**
     * Renders sidebar
     * @returns {ReactNode} Sidebar component
     */
    private renderSidebar(): ReactNode {
        const { showSidebar, sidebarContent } = this.props;
        
        if (!showSidebar) {
            return null;
        }

        const sidebarStyles = css`
            width: 250px;
            background: #ffffff;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            padding: 20px;
            margin-right: 24px;
        `;

        return (
            <div className={sidebarStyles}>
                {sidebarContent || (
                    <div>
                        <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '16px' }}>
                            Quick Actions
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <button
                                style={{
                                    padding: '8px 12px',
                                    border: '1px solid #e9ecef',
                                    borderRadius: '4px',
                                    background: '#ffffff',
                                    cursor: 'pointer',
                                    fontSize: '12px'
                                }}
                                type="button"
                            >
                                📊 Dashboard
                            </button>
                            <button
                                style={{
                                    padding: '8px 12px',
                                    border: '1px solid #e9ecef',
                                    borderRadius: '4px',
                                    background: '#ffffff',
                                    cursor: 'pointer',
                                    fontSize: '12px'
                                }}
                                type="button"
                            >
                                ⚙️ Settings
                            </button>
                            <button
                                style={{
                                    padding: '8px 12px',
                                    border: '1px solid #e9ecef',
                                    borderRadius: '4px',
                                    background: '#ffffff',
                                    cursor: 'pointer',
                                    fontSize: '12px'
                                }}
                                type="button"
                            >
                                📥 Export
                            </button>
                        </div>
                    </div>
                )}
            </div>
        );
    }

    /**
     * Renders toolbar
     * @returns {ReactNode} Toolbar component
     */
    private renderToolbar(): ReactNode {
        const { showToolbar, toolbarContent } = this.props;
        
        if (!showToolbar) {
            return null;
        }

        const toolbarStyles = css`
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 16px;
            background: #ffffff;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            margin-bottom: 16px;
        `;

        return (
            <div className={toolbarStyles}>
                {toolbarContent || (
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                            style={{
                                padding: '8px 16px',
                                border: '1px solid #007bff',
                                borderRadius: '4px',
                                background: '#ffffff',
                                color: '#007bff',
                                cursor: 'pointer',
                                fontSize: '12px'
                            }}
                            type="button"
                        >
                            ← Back
                        </button>
                        <button
                            style={{
                                padding: '8px 16px',
                                border: '1px solid #6c757d',
                                borderRadius: '4px',
                                background: '#ffffff',
                                color: '#6c757d',
                                cursor: 'pointer',
                                fontSize: '12px'
                            }}
                            type="button"
                        >
                            ↻ Refresh
                        </button>
                        <button
                            style={{
                                padding: '8px 16px',
                                border: '1px solid #28a745',
                                borderRadius: '4px',
                                background: '#ffffff',
                                color: '#28a745',
                                cursor: 'pointer',
                                fontSize: '12px'
                            }}
                            type="button"
                        >
                            💾 Save
                        </button>
                        <button
                            style={{
                                padding: '8px 16px',
                                border: '1px solid #007bff',
                                borderRadius: '4px',
                                background: '#007bff',
                                color: '#ffffff',
                                cursor: 'pointer',
                                fontSize: '12px'
                            }}
                            type="button"
                        >
                            ⚙️ Settings
                        </button>
                    </div>
                )}
            </div>
        );
    }

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public override render(): ReactNode {
        const { monitorState, className, testId, showSidebar } = this.props;

        // Show state-specific UI
        switch (monitorState) {
            case 'loading':
                return this.renderLoading();
            case 'error':
                return this.renderError('Unknown error occurred');
            case 'monitoring':
            case 'paused':
            case 'idle':
            default:
                // Show interactive monitor with all functionality
                const mainContentStyles = css`
                    display: flex;
                    gap: 24px;
                    flex: 1;
                `;

                const contentStyles = css`
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                `;

                return (
                    <div className={className} data-testid={testId}>
                        {this.renderHeader()}
                        
                        <div className={mainContentStyles}>
                            {showSidebar && this.renderSidebar()}
                            
                            <div className={contentStyles}>
                                {this.renderToolbar()}
                                <InteractivePerformanceMonitor
                                    {...this.props}
                                />
                                {this.renderFooter()}
                            </div>
                        </div>
                    </div>
                );
        }
    }
}

export default PerformanceMonitor;
