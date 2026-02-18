import { ResId } from "@/shared/api/models/commonNative";
import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";

/**
 * Props for the PostLoader component.
 * 
 * @interface IPostLoaderProps
 * @property {ResId} postId - The ID of the post to load.
 * @property {boolean} [isMenuHidden] - Optional flag to control the visibility of the post menu.
 */
export interface IPostLoaderProps extends ISharedComponentProps {
    postId: ResId;
    isMenuHidden?: boolean;
}
