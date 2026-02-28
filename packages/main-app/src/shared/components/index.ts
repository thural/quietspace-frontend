/**
 * Shared Components Index
 * 
 * Exports all shared components from ui-library.
 * NOTE: Components have been moved to packages/ui-library/src/components/shared/
 */

// Export unified consolidated components from built dist
export {
    Modal,
    Toast,
    Tabs,
    Form,
    DateRangePicker
} from '@quiet-space/ui-library';

// Export unified component types from built dist
export type {
    IModalProps,
    IModalState,
    IModalAction,
    ModalSize,
    ModalPosition,
    ModalAnimationState
} from '@quiet-space/ui-library';

export type {
    IToastProps,
    IToastState,
    IToastItem,
    ToastType,
    ToastPosition
} from '@quiet-space/ui-library';

export type {
    ITabsProps,
    ITabsState,
    ITabProps,
    ITabsListProps,
    ITabPanelProps,
    TabColor,
    TabVariant,
    TabJustify
} from '@quiet-space/ui-library';

export type {
    IFormProps,
    IFormState,
    IFormField,
    IFormAction,
    FormLayout,
    FormVariant
} from '@quiet-space/ui-library';

export type {
    IDateRangePickerProps,
    IDateRangePickerState,
    IDateRange,
    IDateRangePreset,
    DateRangePickerVariant
} from '@quiet-space/ui-library';
