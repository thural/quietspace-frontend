/**
 * Unified AnalyticsDashboard Component
 * 
 * Complete AnalyticsDashboard with all atomic capabilities.
 * Combines base and interactive functionality for enterprise use.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import React, { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import InteractiveAnalyticsDashboard from './AnalyticsDashboard.interactive';
import type { IAnalyticsDashboardProps } from './interfaces/IAnalyticsDashboard';

/**
 * Unified AnalyticsDashboard class component
 * Complete analytics dashboard functionality with all features
 */
class AnalyticsDashboard extends PureComponent<IAnalyticsDashboardProps> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<IAnalyticsDashboardProps> = {
        timeframe: 'last_7_days',
        layout: 'grid',
        showHeader: true,
        showFooter: true,
        className: '',
        testId: 'analytics-dashboard'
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
                    <div>Loading analytics dashboard...</div>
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
                    <div>❌ Error loading analytics dashboard</div>
                    <div>{error}</div>
                    <button className={retryButtonStyles}>
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    /**
     * Renders empty state
     * @returns {ReactNode} Empty component
     */
    private renderEmpty(): ReactNode {
        const { theme, className, testId } = this.props;

        const emptyContainerStyles = css`
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 16px;
            padding: 40px;
            background: #ffffff;
            border-radius: 8px;
            color: #6c757d;
        `;

        return (
            <div className={className} data-testid={testId}>
                <div className={emptyContainerStyles}>
                    <div style={{ fontSize: '48px' }}>📊</div>
                    <div style={{ fontSize: '18px', fontWeight: 'bold' }}>No Analytics Data</div>
                    <div>Start tracking metrics to see your analytics dashboard.</div>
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
                    <h1 className={titleStyles}>{title || 'Analytics Dashboard'}</h1>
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
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public override render(): ReactNode {
        const { dashboardState, isLoading, error, className, testId } = this.props;

        // Show state-specific UI
        switch (dashboardState) {
            case 'loading':
                return this.renderLoading();
            case 'error':
                return this.renderError(error || 'Unknown error occurred');
            case 'empty':
                return this.renderEmpty();
            case 'success':
            default:
                // Show interactive dashboard with all functionality
                return (
                    <div className={className} data-testid={testId}>
                        {this.renderHeader()}
                        <InteractiveAnalyticsDashboard
                            {...this.props}
                        />
                        {this.renderFooter()}
                    </div>
                );
        }
    }
}

export default AnalyticsDashboard;
