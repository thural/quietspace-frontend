/**
 * Molecules - Combinations of atoms
 */

// Refactored LoadingButton (moved from atoms)
export { LoadingButton, type ILoadingButtonProps } from './LoadingButton';

// Authentication Forms
export * from './AuthenticationForms';

// Drag & Drop System
export * from './DragDropSystem';

// Dropzones
export * from './Dropzones';

// Blog Article Cards
export * from './BlogArticleCards';

// Table of Contents
export * from './TableOfContents';

// FAQ Components
export * from './FAQComponents';

// Banner System
export * from './BannerSystem';

// ErrorAlert molecule
export { default as ErrorAlert } from './ErrorAlert';
export type {
    ErrorData,
    IErrorAlertProps,
    IErrorAlertStyleConfig,
    IErrorAlertState
} from './ErrorAlert';

// ErrorModal molecule
export { default as ErrorModal } from './ErrorModal';
export type {
    ModalErrorData,
    IErrorModalProps,
    IErrorModalStyleConfig,
    IErrorModalState
} from './ErrorModal';

// ErrorToast molecule
export { default as ErrorToast } from './ErrorToast';
export type {
    ToastErrorData,
    IErrorToastProps,
    IErrorToastStyleConfig,
    IErrorToastState
} from './ErrorToast';

// Session Components
export { default as SessionTimeoutModal } from './SessionTimeoutModal';
export type { ISessionTimeoutModalProps } from './SessionTimeoutModal';

// Presence Components
export { PresenceIndicator } from './PresenceIndicator';
export type { IPresenceIndicatorProps } from './PresenceIndicator';

// Typing Components
export { TypingIndicator } from './TypingIndicator';
export type { ITypingIndicatorProps } from './TypingIndicator';

// Chat Presence Components
export { ChatPresenceBar } from './ChatPresenceBar';
export type { IChatPresenceBarProps } from './ChatPresenceBar';

// Message Input Components
export { MessageInputWithTyping } from './MessageInputWithTyping';
export type { IMessageInputWithTypingProps } from './MessageInputWithTyping';

// User List Components
export { UserListWithPresence } from './UserListWithPresence';
export type { IUserListWithPresenceProps } from './UserListWithPresence';

// File Upload Components
export { FileUploadProgress } from './FileUploadProgress';
export type { IFileUploadProgressProps } from './FileUploadProgress';

export { FileUploadArea } from './FileUploadArea';
export type { IFileUploadAreaProps } from './FileUploadArea';

export { FileValidationMessage } from './FileValidationMessage';
export type { IFileValidationMessageProps } from './FileValidationMessage';

export { FilePreview } from './FilePreview';
export type { IFilePreviewProps } from './FilePreview';

// PostCard molecule
export { default as PostCard } from './PostCard';
export type {
    PostData,
    IPostCardProps,
    IPostCardStyleConfig,
    IPostCardState
} from './PostCard';

// InputBox molecule
export { default as InputBox, validationRules } from './InputBox';
export type {
    IInputBoxProps,
    IInputBoxStyleConfig,
    IInputBoxState,
    ValidationRule
} from './InputBox';

// TabList molecule
export { default as TabList } from './tabs/TabList';
export type {
    TabOrientation,
    ITabListProps
} from './tabs/TabList';

// Button molecule - MOVED TO ATOMS
// export { default as Button } from './Button';
// export type {
//     IButtonProps,
//     IButtonStyleConfig,
//     IButtonState,
//     ButtonVariant
// } from './Button';

// Avatar molecule - MOVED TO ATOMS
// export { default as Avatar } from './Avatar';
// export type {
//     IAvatarProps,
//     IAvatarStyleConfig,
//     IAvatarState,
//     AvatarShape
// } from './Avatar';

// Badge molecule - MOVED TO ATOMS
// export { default as Badge } from './Badge';
// export type {
//     IBadgeProps,
//     IBadgeStyleConfig,
//     IBadgeState,
//     BadgeVariant,
//     BadgeShape
// } from './Badge';

// Checkbox molecule - MOVED TO ATOMS
// export { default as Checkbox } from './Checkbox';
// export type {
//     ICheckboxProps,
//     ICheckboxStyleConfig,
//     ICheckboxState,
//     CheckboxVariant
// } from './Checkbox';

// Radio molecule
export { default as Radio } from './Radio';
export type {
    IRadioProps,
    IRadioStyleConfig,
    IRadioState,
    RadioVariant
} from './Radio';

// Dropdown molecule
export { default as Dropdown } from './Dropdown';
export type {
    IDropdownProps,
    IDropdownStyleConfig,
    IDropdownState,
    IDropdownOption,
    IDropdownGroup,
    DropdownVariant,
    DropdownPosition,
    DropdownTrigger
} from './Dropdown';

// Tooltip molecule
export { default as Tooltip } from './Tooltip';
export type {
    ITooltipProps,
    ITooltipStyleConfig,
    ITooltipState,
    TooltipVariant,
    TooltipPosition,
    TooltipTrigger
} from './Tooltip';

// Pagination molecule
export { default as Pagination } from './Pagination';
export type {
    IPaginationProps,
    IPaginationStyleConfig,
    IPaginationState,
    IPaginationItem,
    PaginationVariant,
    PaginationSize,
    PaginationItemType
} from './Pagination';

// Breadcrumb molecule
export { default as Breadcrumb } from './Breadcrumb';
export type {
    IBreadcrumbProps,
    IBreadcrumbStyleConfig,
    IBreadcrumbState,
    IBreadcrumbItem,
    BreadcrumbVariant,
    BreadcrumbSeparator
} from './Breadcrumb';

// Stepper molecule
export { default as Stepper } from './Stepper';
export type {
    IStepperProps,
    IStepperStyleConfig,
    IStepperState,
    IStepperStep,
    StepperVariant,
    StepperOrientation,
    StepperStepStatus
} from './Stepper';

// SearchBar molecule
export { default as SearchBar } from './SearchBar';
export type {
    ISearchBarProps,
    ISearchBarStyleConfig,
    ISearchBarState,
    ISearchBarSuggestion,
    SearchBarVariant,
    SearchBarSize
} from './SearchBar';

// Timeline molecule
export { default as Timeline } from './Timeline';
export type {
    ITimelineProps,
    ITimelineStyleConfig,
    ITimelineState,
    ITimelineItem,
    TimelineVariant,
    TimelineOrientation,
    TimelineAlignment,
    TimelineItemStatus
} from './Timeline';

// Rating molecule
export { default as Rating } from './Rating';
export type {
    IRatingProps,
    IRatingStyleConfig,
    IRatingState,
    RatingVariant,
    RatingIcon,
    RatingPrecision
} from './Rating';

// Carousel molecule
export { default as Carousel } from './Carousel';
export type {
    ICarouselProps,
    ICarouselStyleConfig,
    ICarouselState,
    ICarouselSlide,
    ICarouselNavigation,
    CarouselVariant,
    CarouselAnimation
} from './Carousel';

// Chip molecule
export { default as Chip } from './Chip';
export type {
    IChipProps,
    IChipStyleConfig,
    IChipState,
    ChipVariant,
    ChipSize,
    ChipShape
} from './Chip';

// Tree molecule
export { default as Tree } from './Tree';
export type {
    ITreeProps,
    ITreeStyleConfig,
    ITreeState,
    ITreeNode,
    TreeVariant,
    TreeNodeExpansionState,
    TreeNodeSelectionState
} from './Tree';

// Table molecule
export { default as Table } from './Table';
export type {
    ITableProps,
    ITableStyleConfig,
    ITableState,
    ITableColumn,
    ITableRow,
    ITablePagination,
    ITableSelection,
    TableVariant,
    TableSize,
    TableSortDirection
} from './Table';

// List molecule
export { default as List } from './List';
export type {
    IListProps,
    IListStyleConfig,
    IListState,
    IListItem,
    IListPagination,
    ListVariant,
    ListLayout
} from './List';

// Menu molecule
export { default as Menu } from './Menu';
export type {
    IMenuProps,
    IMenuStyleConfig,
    IMenuState,
    IMenuItem,
    MenuVariant,
    MenuMode,
    MenuTheme
} from './Menu';

// Calendar molecule
export { default as Calendar } from './Calendar';
export type {
    ICalendarProps,
    ICalendarStyleConfig,
    ICalendarState,
    ICalendarDate,
    ICalendarEvent,
    CalendarVariant,
    CalendarMode,
    CalendarSelection
} from './Calendar';

// DatePicker molecule
export { default as DatePicker } from './DatePicker';
export type {
    IDatePickerProps,
    IDatePickerStyleConfig,
    IDatePickerState,
    IDatePickerInputProps,
    IDatePickerCalendarProps,
    DatePickerVariant,
    DatePickerFormat,
    DatePickerSelection
} from './DatePicker';

// TimePicker molecule
export { default as TimePicker } from './TimePicker';
export type {
    ITimePickerProps,
    ITimePickerStyleConfig,
    ITimePickerState,
    ITimePickerInputProps,
    ITimePickerClockProps,
    TimePickerVariant,
    TimePickerFormat,
    TimePickerPeriod
} from './TimePicker';

// DateTimePicker molecule
export { default as DateTimePicker } from './DateTimePicker';
export type {
    IDateTimePickerProps,
    IDateTimePickerStyleConfig,
    IDateTimePickerState,
    IDateTimePickerInputProps,
    IDateTimePickerCalendarProps,
    IDateTimePickerTimeProps,
    DateTimePickerVariant,
    DateTimePickerFormat,
    DateTimePickerSelection
} from './DateTimePicker';

// ColorPicker molecule
export { default as ColorPicker } from './ColorPicker';
export type {
    IColorPickerProps,
    IColorPickerStyleConfig,
    IColorPickerState,
    IColorPickerInputProps,
    IColorPickerPaletteProps,
    IColorPickerSliderProps,
    IColorPickerWheelProps,
    ColorPickerVariant,
    ColorPickerFormat
} from './ColorPicker';

// FileUploader molecule
export { default as FileUploader } from './FileUploader';
export type {
    IFileUploaderProps,
    IFileUploaderStyleConfig,
    IFileUploaderState,
    FileUploaderFile,
    FileUploaderVariant,
    FileUploaderMode,
    FileUploaderStatus
} from './FileUploader';

// NotificationSystem molecule
export { default as NotificationSystem } from './NotificationSystem';
export type {
    INotificationSystemProps,
    INotificationSystemStyleConfig,
    INotificationSystemState,
    NotificationSystemNotification,
    NotificationSystemVariant,
    NotificationSystemPosition,
    NotificationSystemAnimation
} from './NotificationSystem';

// DataVisualization molecule
export { default as DataVisualization } from './DataVisualization';
export type {
    IDataVisualizationProps,
    IDataVisualizationStyleConfig,
    IDataVisualizationState,
    DataVisualizationSeries,
    DataVisualizationDataPoint,
    DataVisualizationChartType,
    DataVisualizationAnimation,
    DataVisualizationAxis,
    DataVisualizationLegend,
    DataVisualizationTooltip,
    IDataVisualizationChartProps,
    IDataVisualizationLegendProps,
    IDataVisualizationTooltipProps
} from './DataVisualization';

// SearchResults molecule
export { default as SearchResults } from './SearchResults';
export type {
    ISearchResultsProps,
    ISearchResultsStyleConfig,
    ISearchResultsState,
    SearchResultsResult,
    SearchResultsVariant,
    SearchResultsLayout,
    SearchResultsSortOption,
    SearchResultsFilterOption,
    SearchResultsPagination
} from './SearchResults';

// UserProfile molecule
export { default as UserProfile } from './UserProfile';
export type {
    IUserProfileProps,
    IUserProfileStyleConfig,
    IUserProfileState,
    UserProfileUser,
    UserProfileSocialLinks,
    UserProfileStats,
    UserProfilePreferences,
    UserProfileVariant,
    UserProfileLayout,
    UserProfileAction,
    UserProfileSection
} from './UserProfile';

// CommentSection molecule
export { default as CommentSection } from './CommentSection';
export type {
    ICommentSectionProps,
    ICommentSectionStyleConfig,
    ICommentSectionState,
    CommentSectionComment,
    CommentSectionVariant,
    CommentSectionLayout,
    CommentSectionSortOption,
    CommentSectionAction,
    CommentSectionPagination
} from './CommentSection';

// FeedSection molecule
export { default as FeedSection } from './FeedSection';
export type {
    IFeedSectionProps,
    IFeedSectionStyleConfig,
    IFeedSectionState,
    FeedSectionPost,
    FeedSectionVariant,
    FeedSectionLayout,
    FeedSectionSortOption,
    FeedSectionFilterOption,
    FeedSectionPagination,
    FeedSectionAction
} from './FeedSection';

// Sidebar molecule
export { default as Sidebar } from './Sidebar';
export type {
    ISidebarProps,
    ISidebarStyleConfig,
    ISidebarState,
    SidebarItem,
    SidebarSection,
    SidebarVariant,
    SidebarLayout,
    SidebarPosition
} from './Sidebar';

// Header molecule
export { default as Header } from './Header';
export type {
    IHeaderProps,
    IHeaderStyleConfig,
    IHeaderState,
    HeaderNavigationItem,
    HeaderUser,
    HeaderAction,
    HeaderVariant,
    HeaderLayout,
    HeaderSize
} from './Header';

// Footer molecule
export { default as Footer } from './Footer';
export type {
    IFooterProps,
    IFooterStyleConfig,
    IFooterState,
    FooterNavigationItem,
    FooterSocialLink,
    FooterSection,
    FooterVariant,
    FooterLayout
} from './Footer';

// ContentSection molecule
export { default as ContentSection } from './ContentSection';
export type {
    IContentSectionProps,
    IContentSectionStyleConfig,
    IContentSectionState,
    ContentSectionItem,
    ContentSectionCategory,
    ContentSectionFilter,
    ContentSectionSortOption,
    ContentSectionPagination,
    ContentSectionAction,
    ContentSectionVariant,
    ContentSectionLayout
} from './ContentSection';

// HeroSection molecule
export { default as HeroSection } from './HeroSection';
export type {
    IHeroSectionProps,
    IHeroSectionStyleConfig,
    IHeroSectionState,
    HeroSectionAction,
    HeroSectionBackground,
    HeroSectionVariant,
    HeroSectionLayout
} from './HeroSection';

// FeatureSection molecule
export { default as FeatureSection } from './FeatureSection';
export type {
    IFeatureSectionProps,
    IFeatureSectionStyleConfig,
    IFeatureSectionState,
    FeatureItem,
    FeatureCategory,
    FeatureSectionAction,
    FeatureSectionVariant,
    FeatureSectionLayout
} from './FeatureSection';

// TestimonialSection molecule
export { default as TestimonialSection } from './TestimonialSection';
export type {
    ITestimonialSectionProps,
    ITestimonialSectionStyleConfig,
    ITestimonialSectionState,
    TestimonialItem,
    TestimonialCategory,
    TestimonialSectionAction,
    TestimonialSectionVariant,
    TestimonialSectionLayout
} from './TestimonialSection';

// PricingSection molecule
export { default as PricingSection } from './PricingSection';
export type {
    IPricingSectionProps,
    IPricingSectionStyleConfig,
    IPricingSectionState,
    PricingPlan,
    PricingCategory,
    PricingSectionAction,
    PricingSectionVariant,
    PricingSectionLayout
} from './PricingSection';

// ContactSection molecule
export { default as ContactSection } from './ContactSection';
export type {
    IContactSectionProps,
    IContactSectionStyleConfig,
    IContactSectionState,
    ContactField,
    ContactMethod,
    ContactSectionAction,
    ContactSectionVariant,
    ContactSectionLayout
} from './ContactSection';

// CommentCard molecule
export { default as CommentCard } from './CommentCard';
export type {
    CommentData,
    ICommentCardProps,
    ICommentCardStyleConfig,
    ICommentCardState
} from './CommentCard';

// Navigation Components
export * from './navigation';

// Existing molecules
export * from './Menu';
export * from './TOTPVerification';
export * from './SMSVerification';
export * from './BackupCodeVerification';
export * from './BiometricVerification';
export * from './SecurityKeyVerification';
export * from './MetricCard';
export * from './StatusIndicator';
export * from './TimeframeSelector';
export * from './AlertsPanel';
export * from './InputBoxStyled';
export * from './EmojiInput';
export * from './TextAreaStyled';
export * from './SearchInput';
export * from './SegmentedControl';
export * from './TextInputStyled';

// New DRY Enhancement Molecules
export * from './LoadingState';
export * from './ErrorState';

// Future Enhancement Molecules (Low Priority)
export * from './BadgeStatus';
export * from './FormState';
export * from './Animation';
