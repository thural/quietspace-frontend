import { createMockUiService } from './mock.js';

const uiComponents = {
  // Layout & Containers
  BaseCard: () => import('./components/BaseCard.js'),
  BoxStyled: () => import('./components/BoxStyled.js'),
  DefaultContainer: () => import('./components/DefaultContainer.js'),
  DefaultContainerFactory: () => import('./components/DefaultContainerFactory.js'),
  FlexStyled: () => import('./components/FlexStyled.js'),
  FormStyled: () => import('./components/FormStyled.js'),
  NavStyled: () => import('./components/NavStyled.js'),

  // Inputs & Forms
  CheckBox: () => import('./components/CheckBox.js'),
  Clickable: () => import('./components/Clickable.js'),
  CloseButtonStyled: () => import('./components/CloseButtonStyled.js'),
  EmojiInput: () => import('./components/EmojiInput.js'),
  HiddenFileInput: () => import('./components/HiddenFileInput.js'),
  InputBoxStyled: () => import('./components/InputBoxStyled.js'),
  InputBoxStyledWrapper: () => import('./components/InputBoxStyledWrapper.js'),
  InputStyled: () => import('./components/InputStyled.js'),
  InputStyledFactory: () => import('./components/InputStyledFactory.js'),
  PassInput: () => import('./components/PassInput.js'),
  SwitchStyled: () => import('./components/SwitchStyled.js'),
  SwitchStyledFactory: () => import('./components/SwitchStyledFactory.js'),
  TextAreaStyled: () => import('./components/TextAreaStyled.js'),
  TextAreaStyledFactory: () => import('./components/TextAreaStyledFactory.js'),
  TextInputStyled: () => import('./components/TextInputStyled.js'),
  TextInputStyledFactory: () => import('./components/TextInputStyledFactory.js'),

  // Typography & Display
  Typography: () => import('./components/Typography.js'),
  TypographyFactory: () => import('./components/TypographyFactory.js'),
  PhotoDisplay: () => import('./components/PhotoDisplay.js'),
  PhotoDisplayFactory: () => import('./components/PhotoDisplayFactory.js'),
  UserAvatar: () => import('./components/UserAvatar.js'),
  UserAvatarFactory: () => import('./components/UserAvatarFactory.js'),
  UserDetails: () => import('./components/UserDetails.js'),
  UserDetailsFactory: () => import('./components/UserDetailsFactory.js'),
  EmojiText: () => import('./components/EmojiText.js'),
  EmojiTextFactory: () => import('./components/EmojiTextFactory.js'),

  // Lists & Virtualization
  VirtualList: () => import('./components/VirtualList.js'),
  VirtualListFactory: () => import('./components/VirtualListFactory.js'),
  ListMenu: () => import('./components/ListMenu.js'),
  ListMenuFactory: () => import('./components/ListMenuFactory.js'),
  ComponentList: () => import('./components/ComponentList.js'),
  Conditional: () => import('./components/Conditional.js'),
  InfinateScrollContainer: () => import('./components/InfinateScrollContainer.js'),
  InfinateScrollContainerFactory: () => import('./components/InfinateScrollContainerFactory.js'),

  // Feedback & Status
  LoaderStyled: () => import('./components/LoaderStyled.js'),
  LoaderStyledFactory: () => import('./components/LoaderStyledFactory.js'),
  FullLoadingOverlay: () => import('./components/FullLoadingOverlay.js'),
  ModalStyled: () => import('./components/ModalStyled.js'),
  NotificationSkeleton: () => import('./components/NotificationSkeleton.js'),
  PostSkeleton: () => import('./components/PostSkeleton.js'),
  PostSkeletonFactory: () => import('./components/PostSkeletonFactory.js'),
  PostMessageSkeleton: () => import('./components/PostMessageSkeleton.js'),
  PostMessageSkeletonFactory: () => import('./components/PostMessageSkeletonFactory.js'),
  CountdownTimer: () => import('./components/CountdownTimer.js'),

  // Sub-components (lazy loaded via dynamic import)
  get buttons() { return import('./components/buttons/index.js'); },
  get 'connection-banner'() { return import('./components/connection-banner/index.js'); },
  get errors() { return import('./components/errors/index.js'); },
  get 'follow-toggle'() { return import('./components/follow-toggle/index.js'); },
  get 'notification-badge'() { return import('./components/notification-badge/index.js'); },
  get overlay() { return import('./components/overlay/index.js'); },
  get 'overlay-with-store'() { return import('./components/overlay-with-store/index.js'); },
  get routes() { return import('./components/routes/index.js'); },
  get 'user-avatar-photo'() { return import('./components/user-avatar-photo/index.js'); },
  get 'user-card'() { return import('./components/user-card/index.js'); },
  get 'user-query-item'() { return import('./components/user-query-item/index.js'); },
};

export const UiService = {
  components: uiComponents,
  createMock: createMockUiService,
};

export default UiService;

export function registerUiService(registry) {
  registry.register('ui', UiService);
}