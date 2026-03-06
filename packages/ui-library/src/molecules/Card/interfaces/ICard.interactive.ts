/**
 * Interactive Card Component Interface
 * 
 * Revolutionary atomic interface with complete generalized patterns
 * for maximum code reuse and SOLID compliance.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

import type { ReactNode } from 'react';
import type {
    IInteractionConfig
} from '../../../shared/interfaces/component-patterns';
import type { IBaseCardProps } from './ICard.base';

/**
 * Interactive Card Component Props - Single Responsibility: Interactive Display
 * Uses complete generalized interfaces for maximum code reuse
 * 
 * REVOLUTIONARY: Extends BaseCardProps with interaction capabilities
 * - IBaseCardProps: All display functionality including state, accessibility, and icon config
 * - IInteractionConfig: enabled, disabled, isLoading, tooltip, keyboardShortcut
 * - Component-specific: Card-specific interaction extensions
 */
export interface IInteractiveCardProps extends
    IBaseCardProps,
    IInteractionConfig {
    // Inherits ALL display functionality from IBaseCardProps
    // Inherits ALL interaction functionality from IInteractionConfig

    // Card-specific interaction extensions
    /** Whether card is hoverable */
    hoverable?: boolean;

    /** Whether card is clickable */
    clickable?: boolean;

    /** Whether card is selectable */
    selectable?: boolean;

    /** Whether card is selected */
    selected?: boolean;

    /** Whether card is draggable */
    draggable?: boolean;

    /** Card click handler (in addition to base onClick) */
    onCardClick?: (event: React.MouseEvent<HTMLDivElement>) => void;

    /** Card double click handler */
    onCardDoubleClick?: (event: React.MouseEvent<HTMLDivElement>) => void;

    /** Card right click handler */
    onCardRightClick?: (event: React.MouseEvent<HTMLDivElement>) => void;

    /** Card selection handler */
    onSelectionChange?: (selected: boolean) => void;

    /** Card drag start handler */
    onDragStart?: (event: React.DragEvent<HTMLDivElement>) => void;

    /** Card drag end handler */
    onDragEnd?: (event: React.DragEvent<HTMLDivElement>) => void;

    /** Card drop handler */
    onDrop?: (event: React.DragEvent<HTMLDivElement>) => void;

    /** Card drag over handler */
    onDragOver?: (event: React.DragEvent<HTMLDivElement>) => void;

    /** Card hover enter handler */
    onCardHoverEnter?: (event: React.MouseEvent<HTMLDivElement>) => void;

    /** Card hover leave handler */
    onCardHoverLeave?: (event: React.MouseEvent<HTMLDivElement>) => void;

    /** Card focus handler */
    onCardFocus?: (event: React.FocusEvent<HTMLDivElement>) => void;

    /** Card blur handler */
    onCardBlur?: (event: React.FocusEvent<HTMLDivElement>) => void;

    /** Card key down handler */
    onCardKeyDown?: (event: React.KeyboardEvent<HTMLDivElement>) => void;

    /** Card key up handler */
    onCardKeyUp?: (event: React.KeyboardEvent<HTMLDivElement>) => void;

    /** Card touch start handler (mobile) */
    onCardTouchStart?: (event: React.TouchEvent<HTMLDivElement>) => void;

    /** Card touch end handler (mobile) */
    onCardTouchEnd?: (event: React.TouchEvent<HTMLDivElement>) => void;

    /** Card long press handler for mobile */
    onCardLongPress?: () => void;

    /** Card swipe handler (mobile) */
    onCardSwipe?: (direction: 'left' | 'right' | 'up' | 'down') => void;

    /** Card pinch handler (mobile) */
    onCardPinch?: (scale: number) => void;

    /** Custom interaction animation */
    interactionAnimation?: 'scale' | 'lift' | 'glow' | 'pulse' | 'none';

    /** Interaction animation duration in milliseconds */
    interactionAnimationDuration?: number;

    /** Whether to show interaction feedback */
    showInteractionFeedback?: boolean;

    /** Custom interaction feedback component */
    interactionFeedback?: ReactNode;

    /** Whether to prevent default interaction behavior */
    preventDefaultInteraction?: boolean;

    /** Custom interaction data */
    interactionData?: any;
}
