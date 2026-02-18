import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";
import { ConsumerFn } from "@/shared/types/genericTypes";

/**
 * Props for the PostMenu component.
 * 
 * @interface IPostMenuProps
 * @property {string | number} postId - The post identifier.
 * @property {boolean} [isMutable] - Whether the post can be edited/deleted by current user.
 * @property {boolean} [isRepost] - Whether this is a repost.
 * @property {ConsumerFn} [handleDeletePost] - Function to handle post deletion.
 * @property {ConsumerFn} [toggleEditForm] - Function to toggle edit form visibility.
 * @property {ConsumerFn} [handleSavePost] - Function to handle post saving.
 * @property {ConsumerFn} [handleReportPost] - Function to handle post reporting.
 * @property {boolean} [isOpen] - Whether the menu is currently open.
 * @property {(open: boolean) => void} [onToggle] - Function to handle menu toggle.
 */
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
