/**
 * Unified SessionTimeoutModals Component
 * 
 * Complete SessionTimeoutModals with all atomic capabilities.
 * Combines base and interactive functionality for enterprise use.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import React, { PureComponent, ReactNode } from 'react';
import { css } from '@emotion/css';
import InteractiveSessionTimeoutModals from './SessionTimeoutModals.interactive';
import type { ISessionTimeoutModalsProps, SessionTimeoutModalType } from './interfaces/ISessionTimeoutModals';

/**
 * Unified SessionTimeoutModals class component
 * Complete session management functionality with all features
 */
class SessionTimeoutModals extends PureComponent<ISessionTimeoutModalsProps> {

    /**
     * Default props for component
     */
    static defaultProps: Partial<ISessionTimeoutModalsProps> = {
        showCountdown: true,
        canExtend: true,
        remainingExtensions: 3,
        position: 'center',
        className: '',
        testId: 'session-timeout-modals'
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
            min-height: 200px;
            background: #ffffff;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            max-width: 400px;
            margin: 0 auto;
        `;

        return (
            <div className={className} data-testid={testId}>
                <div className={loadingContainerStyles}>
                    <div>Loading session timeout...</div>
                </div>
            </div>
        );
    }

    /**
     * Renders component content
     * @returns {ReactNode} Rendered component
     */
    public override render(): ReactNode {
        const { isLoading, isModalOpen } = this.props;

        // Show loading spinner if loading
        if (isLoading) {
            return this.renderLoading();
        }

        // Show interactive modals with all functionality
        return (
            <InteractiveSessionTimeoutModals
                {...this.props}
                isVisible={isModalOpen !== false}
            />
        );
    }
}

export default SessionTimeoutModals;
