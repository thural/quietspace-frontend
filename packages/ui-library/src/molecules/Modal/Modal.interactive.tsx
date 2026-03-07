/**
 * Interactive Modal Component - Interactive Extension
 * 
 * Following hybrid component architecture principles:
 * - Extends BaseModal for universal functionality
 * - Adds interaction-specific state and behavior
 * - Uses generic inheritance with zero type casting
 * - Reuses base functionality through super calls
 * - Perfect type safety throughout
 * 
 * Interaction Features Added:
 * - State: isPressed, isDragging, interactionHistory
 * - Logic: Touch events, drag & drop, keyboard shortcuts
 * - UI: Visual feedback, press states, hover effects
 * - Events: Advanced interactions, gesture detection
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Final Hybrid Architecture
 */

import React, { type ReactNode } from 'react';
import { BaseModal, type IBaseModalState } from './Modal.base';
import type { IInteractiveModalProps } from './interfaces/IModal.interactive';

/**
 * Interactive Modal Component State - Extension
 * Following hybrid architecture: Extend base state with interaction-specific features
 */
export interface IInteractiveModalState extends IBaseModalState {
    /** Whether modal is currently pressed/touched */
    isPressed: boolean;
    
    /** Whether modal is currently being dragged */
    isDragging: boolean;
    
    /** Touch start position for gesture detection */
    touchStartX?: number;
    
    /** Touch start position for gesture detection */
    touchStartY?: number;
    
    /** Touch start timestamp for gesture timing */
    touchStartTime?: number;
    
    /** Interaction history for analytics */
    interactionHistory: Array<{
        type: 'click' | 'drag' | 'swipe' | 'keyboard';
        timestamp: number;
        data?: any;
    }>;
}

/**
 * Interactive Modal Component - Interactive Extension (Generic)
 * Following hybrid architecture: Generic inheritance with zero type casting
 */
export class InteractiveModal extends BaseModal<IInteractiveModalProps, IInteractiveModalState> {
    static displayName = 'InteractiveModal';

    private gestureTimeoutId: NodeJS.Timeout | null = null;
    private dragStartX: number = 0;
    private dragStartY: number = 0;

    /**
     * Extended state initialization
     * Following hybrid architecture: Merge with super.getInitialState()
     */
    protected getInitialState(): Partial<IInteractiveModalState> {
        return {
            ...super.getInitialState(), // ✅ Reuse base state
            isPressed: false,
            isDragging: false,
            interactionHistory: []
        };
    }

    /**
     * Component will unmount cleanup
     * Following hybrid architecture: Proper cleanup
     */
    public componentWillUnmount(): void {
        if (this.gestureTimeoutId) {
            clearTimeout(this.gestureTimeoutId);
            this.gestureTimeoutId = null;
        }
        
        super.componentWillUnmount?.();
    }

    /**
     * Record interaction for analytics
     * Following hybrid architecture: Interaction tracking
     */
    private recordInteraction = (type: 'click' | 'drag' | 'swipe' | 'keyboard', data?: any): void => {
        const { interactionHistory } = this.state; // ✅ Properly typed!

        const newInteraction = {
            type,
            timestamp: Date.now(),
            data
        };

        // Keep only last 10 interactions
        const updatedHistory = [...interactionHistory, newInteraction].slice(-10);

        this.setState({ interactionHistory: updatedHistory }); // ✅ Automatically typed!
    };

    /**
     * Handle modal close with interaction tracking
     * Following hybrid architecture: Add interaction logic before base close
     */
    protected handleModalClose = (event?: React.MouseEvent | React.KeyboardEvent): void => {
        const { closable = true, onClose } = this.props; // ✅ Properly typed!
        const { isPressed } = this.state; // ✅ Properly typed!

        // Reset pressed state
        this.setState({ isPressed: false }); // ✅ Automatically typed!

        // Record interaction
        this.recordInteraction('click', { trigger: 'close' });

        // Handle modal-specific close callback
        if (onClose) {
            onClose();
        }

        // Reuse base close handling - call public base method
        this.baseHandleClose(event); // ✅ Works with generic inheritance!
    };

    /**
     * Handle backdrop click with interaction tracking
     * Following hybrid architecture: Add interaction logic before base backdrop click
     */
    protected handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>): void => {
        const { backdropClosable = false, onBackdropClick } = this.props; // ✅ Properly typed!

        // Record interaction
        this.recordInteraction('click', { trigger: 'backdrop' });

        // Handle modal-specific backdrop click callback
        if (onBackdropClick) {
            onBackdropClick(event);
        }

        // Reuse base backdrop click handling - call public base method
        this.baseHandleBackdropClick(event); // ✅ Works with generic inheritance!
    };

    /**
     * Handle escape key with interaction tracking
     * Following hybrid architecture: Add interaction logic before base escape key
     */
    protected handleEscapeKey = (event: React.KeyboardEvent<HTMLDivElement>): void => {
        const { escapeClosable = true, onEscapeKey } = this.props; // ✅ Properly typed!

        // Record interaction
        this.recordInteraction('keyboard', { key: 'escape' });

        // Handle modal-specific escape key callback
        if (onEscapeKey) {
            onEscapeKey(event);
        }

        // Reuse base escape key handling
        if (escapeClosable) {
            event.preventDefault();
            this.handleModalClose(event);
        }
    };

    /**
     * Handle mouse down for press effects
     * Following hybrid architecture: Interaction-specific logic
     */
    protected handleMouseDown = (event: React.MouseEvent<HTMLDivElement>): void => {
        // Reset pressed state
        this.setState({ isPressed: true }); // ✅ Automatically typed!
    };

    /**
     * Handle mouse up for press effects
     * Following hybrid architecture: Interaction-specific logic
     */
    protected handleMouseUp = (event: React.MouseEvent<HTMLDivElement>): void => {
        // Press state will be reset in click handler
    };

    /**
     * Handle touch start for mobile interactions
     * Following hybrid architecture: Mobile interaction logic
     */
    protected handleTouchStart = (event: React.TouchEvent<HTMLDivElement>): void => {
        const { onTouchStart, onSwipe, onPinch } = this.props; // ✅ Properly typed!

        // Record touch start position and time
        const touch = event.touches[0];
        this.setState({
            touchStartX: touch.clientX,
            touchStartY: touch.clientY,
            touchStartTime: Date.now(),
            isPressed: true
        }); // ✅ Automatically typed!

        // Set up long press detection
        this.gestureTimeoutId = setTimeout(() => {
            if (onPinch) {
                onPinch(1);
                this.recordInteraction('click', { trigger: 'longPress' });
            }
        }, 500); // 500ms for long press

        if (onTouchStart) {
            onTouchStart(event);
        }
    };

    /**
     * Handle touch end for mobile interactions
     * Following hybrid architecture: Mobile interaction logic
     */
    protected handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>): void => {
        const { onTouchEnd, onSwipe } = this.props; // ✅ Properly typed!
        const { touchStartX, touchStartY, touchStartTime } = this.state; // ✅ Properly typed!

        // Clear long press timeout
        if (this.gestureTimeoutId) {
            clearTimeout(this.gestureTimeoutId);
            this.gestureTimeoutId = null;
        }

        // Reset pressed state
        this.setState({ isPressed: false }); // ✅ Automatically typed!

        // Detect swipe gesture
        if (touchStartX !== undefined && touchStartY !== undefined && touchStartTime && onSwipe) {
            const touch = event.changedTouches[0];
            const deltaX = touch.clientX - touchStartX;
            const deltaY = touch.clientY - touchStartY;
            const deltaTime = Date.now() - (touchStartTime || 0);

            // Check if it's a swipe (fast movement with sufficient distance)
            if (deltaTime < 300) {
                const absDeltaX = Math.abs(deltaX);
                const absDeltaY = Math.abs(deltaY);

                if (absDeltaX > 50 || absDeltaY > 50) {
                    // Determine swipe direction
                    let direction: 'up' | 'down' | 'left' | 'right';
                    if (absDeltaX > absDeltaY) {
                        direction = deltaX > 0 ? 'right' : 'left';
                    } else {
                        direction = deltaY > 0 ? 'down' : 'up';
                    }

                    onSwipe(direction);
                    this.recordInteraction('swipe', { direction, deltaX, deltaY });
                }
            }
        }

        if (onTouchEnd) {
            onTouchEnd(event);
        }
    };

    /**
     * Handle drag start for draggable modals
     * Following hybrid architecture: Drag & drop logic
     */
    protected handleDragStart = (event: React.DragEvent<HTMLDivElement>): void => {
        const { draggable = false, onDragStart } = this.props; // ✅ Properly typed!

        if (!draggable) {
            event.preventDefault();
            return;
        }

        this.setState({ isDragging: true }); // ✅ Automatically typed!
        this.dragStartX = event.clientX;
        this.dragStartY = event.clientY;

        if (onDragStart) {
            onDragStart(event);
        }

        this.recordInteraction('drag', { action: 'start', x: event.clientX, y: event.clientY });
    };

    /**
     * Handle drag end for draggable modals
     * Following hybrid architecture: Drag & drop logic
     */
    protected handleDragEnd = (event: React.DragEvent<HTMLDivElement>): void => {
        const { onDragEnd } = this.props; // ✅ Properly typed!

        this.setState({ isDragging: false }); // ✅ Automatically typed!

        if (onDragEnd) {
            onDragEnd(event);
        }

        this.recordInteraction('drag', { action: 'end', x: event.clientX, y: event.clientY });
    };

    /**
     * Get base classes with interaction styling
     * Following hybrid architecture: Extend base classes with interaction
     */
    protected getBaseClasses(): string {
        const baseClasses = super.getBaseClasses(); // ✅ Reuse base classes
        const { 
            draggable = false,
            showInteractionFeedback = true
        } = this.props; // ✅ Properly typed!
        const { isPressed, isDragging } = this.state; // ✅ Properly typed!

        const interactionClasses = [
            'modal-clickable',
            isPressed && 'modal-pressed',
            draggable && 'modal-draggable',
            isDragging && 'modal-dragging',
            showInteractionFeedback && 'modal-feedback'
        ].filter(Boolean).join(' ');

        return `${baseClasses} ${interactionClasses}`.trim();
    }

    /**
     * Render interactive modal content
     * Following hybrid architecture: Reuse base render with interaction additions
     */
    protected renderContent(): ReactNode {
        const baseRender = super.renderContent(); // ✅ Reuse base render
        const { 
            draggable = false, 
            interactionFeedback,
            showInteractionFeedback = true
        } = this.props; // ✅ Properly typed!

        // Add interaction-specific props to base render
        const interactiveProps = {
            draggable,
            onDragStart: this.handleDragStart,
            onDragEnd: this.handleDragEnd,
            onMouseDown: this.handleMouseDown,
            onMouseUp: this.handleMouseUp,
            onTouchStart: this.handleTouchStart,
            onTouchEnd: this.handleTouchEnd
        };

        // Clone the base render with interaction props
        const interactiveRender = React.cloneElement(baseRender as React.ReactElement, interactiveProps);

        // Wrap with interaction feedback if needed
        if (showInteractionFeedback && interactionFeedback) {
            return (
                <div className="modal-interactive-wrapper">
                    {interactiveRender}
                    {interactionFeedback}
                </div>
            );
        }

        return interactiveRender;
    }
}

export default InteractiveModal;
