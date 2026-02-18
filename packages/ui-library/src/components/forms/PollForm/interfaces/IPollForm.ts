import { ISharedComponentProps } from "@/shared/ui/interfaces/ISharedComponents";

/**
 * Props for PollForm component.
 * 
 * @interface IPollFormProps
 * @property {any} postData - The post data containing poll options.
 * @property {(field: string, value: string) => void} handleChange - Handler for field changes.
 * @property {() => void} togglePoll - Handler for toggling poll visibility.
 * @property {any} pollView - Poll view state with enabled flag.
 * @property {number} [maxOptions] - Maximum number of poll options.
 * @property {boolean} [showValidation] - Whether to show validation errors.
 */
export interface IPollFormProps extends ISharedComponentProps {
    postData: any;
    handleChange: (field: string, value: string) => void;
    togglePoll: () => void;
    pollView: any;
    maxOptions?: number;
    showValidation?: boolean;
}
