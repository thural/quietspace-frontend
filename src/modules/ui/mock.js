export function createMockUiService(overrides = {}) {
  const mockComponents = {};
  const componentNames = [
    'BaseCard', 'BoxStyled', 'DefaultContainer', 'DefaultContainerFactory',
    'FlexStyled', 'FormStyled', 'NavStyled', 'CheckBox', 'Clickable',
    'CloseButtonStyled', 'EmojiInput', 'HiddenFileInput', 'InputBoxStyled',
    'InputBoxStyledWrapper', 'InputStyled', 'InputStyledFactory', 'PassInput',
    'SwitchStyled', 'SwitchStyledFactory', 'TextAreaStyled', 'TextAreaStyledFactory',
    'TextInputStyled', 'TextInputStyledFactory', 'Typography', 'TypographyFactory',
    'PhotoDisplay', 'PhotoDisplayFactory', 'UserAvatar', 'UserAvatarFactory',
    'UserDetails', 'UserDetailsFactory', 'EmojiText', 'EmojiTextFactory',
    'VirtualList', 'VirtualListFactory', 'ListMenu', 'ListMenuFactory',
    'ComponentList', 'Conditional', 'InfinateScrollContainer', 'InfinateScrollContainerFactory',
    'LoaderStyled', 'LoaderStyledFactory', 'FullLoadingOverlay', 'ModalStyled',
    'NotificationSkeleton', 'PostSkeleton', 'PostSkeletonFactory', 'PostMessageSkeleton',
    'PostMessageSkeletonFactory', 'CountdownTimer',
  ];

  for (const name of componentNames) {
    mockComponents[name] = () => Promise.resolve({
      default: function MockComponent() { return null; },
    });
  }

  return {
    components: {
      ...mockComponents,
      buttons: () => Promise.resolve({}),
      'connection-banner': () => Promise.resolve({}),
      errors: () => Promise.resolve({}),
      'follow-toggle': () => Promise.resolve({}),
      'notification-badge': () => Promise.resolve({}),
      overlay: () => Promise.resolve({}),
      'overlay-with-store': () => Promise.resolve({}),
      routes: () => Promise.resolve({}),
      'user-avatar-photo': () => Promise.resolve({}),
      'user-card': () => Promise.resolve({}),
      'user-query-item': () => Promise.resolve({}),
    },
    createMock: createMockUiService,
    ...overrides,
  };
}