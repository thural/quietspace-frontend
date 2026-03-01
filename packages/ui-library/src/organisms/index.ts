/**
 * Organisms - Complex sections
 */

// Layout organisms
export * from './Header';
export { default as Card } from './Card/Card';
export type { ICardProps, ICardState } from './Card/interfaces';

// Navigation organisms
export { default as Sidebar } from './Sidebar';
export type {
    ISidebarProps,
    ISidebarState,
    ISidebarItem,
    ISidebarSection,
    ISidebarLayout,
    ISidebarThemeTokens,
    ISidebarAnimation,
    ISidebarResponsive
} from './Sidebar/interfaces';

// Layout organisms
export { default as Footer } from './Footer';
export type {
    IFooterProps,
    IFooterState,
    IFooterLink,
    IFooterSocialLink,
    IFooterSection,
    IFooterItem,
    IFooterNewsletter,
    IFooterContact,
    IFooterLayout,
    IFooterThemeTokens,
    IFooterResponsive
} from './Footer/interfaces';

// Data Display organisms
export { default as DataTable } from './DataTable/index';
export type {
    IDataTableProps,
    IDataTableState,
    IDataTableColumn,
    IDataTableSelection,
    IDataTableSort,
    IDataTablePagination,
    IDataTableFilter,
    IDataTableExport,
    IDataTableSearch,
    DataTableVariant,
    DataTableSize,
    DataTableSortDirection,
    DataTableCellAlign,
    DataTableFilterType,
    DataTableExportFormat
} from './DataTable/interfaces/IDataTable';

// Form organisms
export { default as Form } from './Form';
export * from './Form/interfaces';
export * from './Form/styles';

// Layout organisms
export { default as PageLayout } from './PageLayout/index';
export type {
    IPageLayoutProps,
    IPageLayoutState,
    IPageLayoutHeader,
    IPageLayoutSidebar,
    IPageLayoutFooter,
    PageLayoutVariant,
    SidebarPosition,
    ContentPadding,
    PAGE_LAYOUT_DEFAULTS,
    IPageLayoutThemeTokens
} from './PageLayout/interfaces';

// Modal organisms
export { default as Modal } from './Modal/index';
export type {
    IModalProps,
    IModalState,
    IModalAction,
    ModalSize,
    ModalPosition,
    ModalAnimationState
} from './Modal/interfaces';

// Navigation organisms
export { default as Tabs } from './Tabs/index';
export type {
    ITabsProps,
    ITabsState,
    ITabItem,
    ITabProps,
    ITabPanelProps,
    TabColor,
    TabVariant,
    TabJustify,
    TabOrientation
} from './Tabs/interfaces';

// Feedback organisms
export { default as Toast } from './Toast/index';
export type {
    IToastProps,
    IToastState,
    IToastItem,
    ToastType,
    ToastPosition
} from './Toast/interfaces';

// User Interface organisms
export { default as UserProfile } from './UserProfile';
export type {
    IUserProfileProps,
    IUserProfileState,
    IUserProfileData,
    IUserProfileStats,
    IUserProfileMedia,
    IUserProfilePost,
    IUserProfileSocial,
    IUserProfileLayout,
    IUserProfileThemeTokens,
    IUserProfileResponsive
} from './UserProfile/interfaces';

// Content organisms
export { default as FeedSection } from './FeedSection';
export type {
    IFeedSectionProps,
    IFeedSectionState,
    IFeedPost,
    IFeedPostAuthor,
    IFeedPostMedia,
    IFeedFilter,
    IFeedSort,
    IFeedLayout,
    IFeedThemeTokens,
    IFeedResponsive
} from './FeedSection/interfaces';

export { default as CommentSection } from './CommentSection';
export type {
    ICommentSectionProps,
    ICommentSectionState,
    IComment,
    ICommentAuthor,
    ICommentForm,
    ICommentSectionLayout,
    ICommentSectionThemeTokens,
    ICommentSectionResponsive
} from './CommentSection/interfaces';

export { default as SearchResults } from './SearchResults';
export type {
    ISearchResultsProps,
    ISearchResultsState,
    ISearchResultItem,
    ISearchFilter,
    ISearchSortOption,
    ISearchPagination,
    ISearchResultsLayout,
    ISearchResultsThemeTokens,
    ISearchResultsResponsive
} from './SearchResults/interfaces';

// More organisms will be added here as they are migrated
// export * from './ContactSection';
// export * from './PricingSection';
// export * from './TestimonialSection';

// Templates will be added here as they are migrated
// export * from './Template';
