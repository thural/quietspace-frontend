/**
 * PostMenu Component Interfaces
 * 
 * Defines TypeScript interfaces for the PostMenu component
 * following enterprise architecture patterns with comprehensive type safety.
 */

import { ConsumerFn } from "@/shared/types/genericTypes";
import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";

export interface IPostMenuProps extends ISharedComponentProps {
    postId: string | number;
    isMutable?: boolean;
    isRepost?: boolean;
    handleDeletePost?: ConsumerFn;
    toggleEditForm?: ConsumerFn;
    handleSavePost?: ConsumerFn;
    handleReportPost?: ConsumerFn;
    isOpen?: boolean;
    onToggle?: (open: boolean) => void;
}

export interface IPostMenuState {
    isMounted: boolean;
    hasError: boolean;
    error: Error | null;
    menuOpen: boolean;
}

export interface IPostMenuService {
    handleMenuToggle(currentOpen: boolean, onToggle?: (open: boolean) => void): boolean;
    handleMenuItemClick(handler?: ConsumerFn, onToggle?: (open: boolean) => void): void;
    handleDeleteAction(handleDeletePost?: ConsumerFn, onToggle?: (open: boolean) => void): void;
    handleEditAction(toggleEditForm?: ConsumerFn, onToggle?: (open: boolean) => void): void;
    handleSaveAction(handleSavePost?: ConsumerFn, onToggle?: (open: boolean) => void): void;
    handleReportAction(handleReportPost?: ConsumerFn, onToggle?: (open: boolean) => void): void;
    validatePostId(postId: string | number): boolean;
    handleError(error: Error): void;
}
