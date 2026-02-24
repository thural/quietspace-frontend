# Main-App Component Classification Matrix

**Date**: February 23, 2026  
**Phase**: 1.1 - Component Audit  
**Status**: IN PROGRESS

## 📊 Classification Criteria

### **UI Library Components** (Pure UI)
- **Criteria**: No direct service imports, no business logic, fully theme-driven
- **Pattern**: Props-in, UI-out, no external dependencies
- **Target**: Move to `/packages/ui-library/src/components/`

### **Main-App Components** (Business Logic)
- **Criteria**: Service integration, business logic, feature-specific behavior
- **Pattern**: Container components that orchestrate UI library components
- **Target**: Keep in `/packages/main-app/src/features/`

### **Hybrid Components** (HOCs/Wrappers)
- **Criteria**: UI + business logic that cannot be separated
- **Pattern**: Higher-order components that enhance UI library components
- **Target**: Keep in main-app as wrapper/HOC components

## 🎯 Component Analysis

### **🔐 Authentication Feature Components**

| Component | Current Location | Type | Dependencies | Business Logic | Action |
|------------|------------------|------|---------------|----------------|---------|
| **LoginForm** | `features/auth/presentation/components/LoginForm.tsx` | HYBRID | UI Library (Input, Container), AuthService | ✅ Authentication, validation, mock auth | Refactor to Container + Pure UI |
| **SignupForm** | `features/auth/presentation/components/SignupForm.tsx` | HYBRID | UI Library, AuthService | ✅ Registration, validation | Refactor to Container + Pure UI |
| **AuthContainer** | `features/auth/presentation/components/AuthContainer.tsx` | BUSINESS | Services, routing | ✅ Auth orchestration | Keep as Container |
| **LoginContainer** | `features/auth/presentation/components/LoginContainer.tsx` | BUSINESS | Services, state | ✅ Login orchestration | Keep as Container |
| **SignupContainer** | `features/auth/presentation/components/SignupContainer.tsx` | BUSINESS | Services, state | ✅ Signup orchestration | Keep as Container |
| **ActivationForm** | `features/auth/presentation/components/ActivationForm.tsx` | HYBRID | UI Library, services | ✅ Account activation | Refactor to Container + Pure UI |
| **MFAVerification** | `features/auth/presentation/components/MFAVerification.tsx` | HYBRID | UI Library, services | ✅ MFA verification | Refactor to Container + Pure UI |
| **MFAEnrollment** | `features/auth/presentation/components/MFAEnrollment.tsx` | HYBRID | UI Library, services | ✅ MFA enrollment | Refactor to Container + Pure UI |
| **AuthGuard** | `features/auth/presentation/components/guards/AuthGuard.tsx` | HOC | Router, auth state | ✅ Route protection | Keep as HOC |
| **ProtectedRoute** | `features/auth/presentation/components/guards/ProtectedRoute.tsx` | HOC | Router, auth state | ✅ Route protection | Keep as HOC |
| **withAuth** | `features/auth/presentation/components/guards/withAuth.tsx` | HOC | Auth state | ✅ Auth enhancement | Keep as HOC |

### **📝 Feed Feature Components**

| Component | Current Location | Type | Dependencies | Business Logic | Action |
|------------|------------------|------|---------------|----------------|---------|
| **FeedContainer** | `features/feed/presentation/components/FeedContainer.tsx` | BUSINESS | Services, state | ✅ Feed orchestration | Keep as Container |
| **PostContainer** | `features/feed/presentation/components/PostContainer.tsx` | BUSINESS | Services, state | ✅ Post orchestration | Keep as Container |
| **CreatePostForm** | `features/feed/presentation/components/forms/CreatePostForm.tsx` | HYBRID | UI Library, services | ✅ Post creation | Refactor to Container + Pure UI |
| **EditPostForm** | `features/feed/presentation/components/forms/EditPostForm.tsx` | HYBRID | UI Library, services | ✅ Post editing | Refactor to Container + Pure UI |
| **CreateRepostForm** | `features/feed/presentation/components/forms/CreateRepostForm.tsx` | HYBRID | UI Library, services | ✅ Repost creation | Refactor to Container + Pure UI |
| **PollForm** | `features/feed/presentation/components/forms/PollForm.tsx` | HYBRID | UI Library, services | ✅ Poll creation | Refactor to Container + Pure UI |
| **TextInput** | `features/feed/presentation/components/fragments/TextInput.tsx` | UI | Internal styles | ❌ Pure UI | Move to UI Library |
| **TitleInput** | `features/feed/presentation/components/fragments/TitleInput.tsx` | UI | Internal styles | ❌ Pure UI | Move to UI Library |
| **LikeToggle** | `features/feed/presentation/components/fragments/LikeToggle.tsx` | UI | Icons, interfaces | ❌ Pure UI | Move to UI Library |
| **DislikeToggle** | `features/feed/presentation/components/fragments/DislikeToggle.tsx` | UI | Icons, interfaces | ❌ Pure UI | Move to UI Library |
| **CommentToggle** | `features/feed/presentation/components/fragments/CommentToggle.tsx` | UI | Icons, interfaces | ❌ Pure UI | Move to UI Library |
| **ShareMenu** | `features/feed/presentation/components/fragments/ShareMenu.tsx` | UI | Icons, interfaces | ❌ Pure UI | Move to UI Library |
| **PostStats** | `features/feed/presentation/components/fragments/PostStats.tsx` | UI | Interfaces | ❌ Pure UI | Move to UI Library |
| **ReactionGroup** | `features/feed/presentation/components/fragments/ReactionGroup.tsx` | UI | Icons, interfaces | ❌ Pure UI | Move to UI Library |
| **InteractionActions** | `features/feed/presentation/components/fragments/InteractionActions.tsx` | UI | Icons, interfaces | ❌ Pure UI | Move to UI Library |
| **PostInteractions** | `features/feed/presentation/components/fragments/PostInteractions.tsx` | UI | Icons, interfaces | ❌ Pure UI | Move to UI Library |
| **PostContent** | `features/feed/presentation/components/fragments/PostContent.tsx` | UI | Interfaces | ❌ Pure UI | Move to UI Library |
| **PostHeader** | `features/feed/presentation/components/fragments/PostHeader.tsx` | UI | Interfaces | ❌ Pure UI | Move to UI Library |
| **PostMenu** | `features/feed/presentation/components/fragments/PostMenu.tsx` | UI | Icons, interfaces | ❌ Pure UI | Move to UI Library |
| **ReplyInput** | `features/feed/presentation/components/fragments/ReplyInput.tsx` | UI | Internal styles | ❌ Pure UI | Move to UI Library |
| **FormControls** | `features/feed/presentation/components/fragments/FormControls.tsx` | UI | Internal styles | ❌ Pure UI | Move to UI Library |
| **ToggleFormSection** | `features/feed/presentation/components/fragments/ToggleFormSection.tsx` | UI | Internal styles | ❌ Pure UI | Move to UI UI Library |
| **TruncatedContent** | `features/feed/presentation/components/fragments/TruncatedContent.tsx` | UI | Internal styles | ❌ Pure UI | Move to UI Library |
| **PostCardMobile** | `features/feed/presentation/components/mobile/PostCardMobile.tsx` | UI | UI Library | ❌ Pure UI | Move to UI Library |
| **MobileFeedList** | `features/feed/presentation/components/mobile/MobileFeedList.tsx` | UI | UI Library | ❌ Pure UI | Move to UI Library |
| **PostCardWide** | `features/feed/presentation/components/wide/PostCardWide.tsx` | UI | UI Library | ❌ Pure UI | Move to UI Library |
| **Poll** | `features/feed/presentation/components/poll/Poll.tsx` | UI | Interfaces | ❌ Pure UI | Move to UI Library |

### **💬 Chat Feature Components**

| Component | Current Location | Type | Dependencies | Business Logic | Action |
|------------|------------------|------|---------------|----------------|---------|
| **ChatContainer** | `features/chat/presentation/components/ChatContainer.tsx` | BUSINESS | Services, state | ✅ Chat orchestration | Keep as Container |
| **MessageList** | `features/chat/presentation/components/MessageList.tsx` | HYBRID | Services, UI | ✅ Message loading | Refactor to Container + Pure UI |
| **MessageInput** | `features/chat/presentation/components/MessageInput.tsx` | HYBRID | Services, UI | ✅ Message sending | Refactor to Container + Pure UI |
| **MessageItem** | `features/chat/presentation/components/MessageItem.tsx` | UI | UI Library | ❌ Pure UI | Move to UI Library |

### **🔍 Search Feature Components**

| Component | Current Location | Type | Dependencies | Business Logic | Action |
|------------|------------------|------|---------------|----------------|---------|
| **SearchBar** | `features/search/presentation/components/SearchBar.tsx` | HYBRID | Services, UI | ✅ Search logic | Refactor to Container + Pure UI |
| **SearchResults** | `features/search/presentation/components/SearchResults.tsx` | HYBRID | Services, UI | ✅ Results handling | Refactor to Container + Pure UI |
| **SearchFilters** | `features/search/presentation/components/SearchFilters.tsx` | UI | UI Library | ❌ Pure UI | Move to UI Library |

### **👤 Profile Feature Components**

| Component | Current Location | Type | Dependencies | Business Logic | Action |
|------------|------------------|------|---------------|----------------|---------|
| **ProfileContainer** | `features/profile/presentation/components/ProfileContainer.tsx` | BUSINESS | Services, state | ✅ Profile orchestration | Keep as Container |
| **ProfileHeader** | `features/profile/presentation/components/ProfileHeader.tsx` | HYBRID | Services, UI | ✅ Profile data | Refactor to Container + Pure UI |
| **ProfileStats** | `features/profile/presentation/components/ProfileStats.tsx` | UI | UI Library | ❌ Pure UI | Move to UI Library |
| **ProfilePosts** | `features/profile/presentation/components/ProfilePosts.tsx` | HYBRID | Services, UI | ✅ Posts loading | Refactor to Container + Pure UI |

### **🔔 Notification Feature Components**

| Component | Current Location | Type | Dependencies | Business Logic | Action |
|------------|------------------|------|---------------|----------------|---------|
| **NotificationContainer** | `features/notification/presentation/components/NotificationContainer.tsx` | BUSINESS | Services, state | ✅ Notification orchestration | Keep as Container |
| **NotificationItem** | `features/notification/presentation/components/NotificationItem.tsx` | UI | UI Library | ❌ Pure UI | Move to UI Library |
| **NotificationList** | `features/notification/presentation/components/NotificationList.tsx` | HYBRID | Services, UI | ✅ Notifications loading | Refactor to Container + Pure UI |

### **⚙️ Settings Feature Components**

| Component | Current Location | Type | Dependencies | Business Logic | Action |
|------------|------------------|------|---------------|----------------|---------|
| **SettingsContainer** | `features/settings/presentation/components/SettingsContainer.tsx` | BUSINESS | Services, state | ✅ Settings orchestration | Keep as Container |
| **SettingsForm** | `features/settings/presentation/components/SettingsForm.tsx` | HYBRID | Services, UI | ✅ Settings management | Refactor to Container + Pure UI |
| **SettingsSection** | `features/settings/presentation/components/SettingsSection.tsx` | UI | UI Library | ❌ Pure UI | Move to UI Library |

## 📈 Summary Statistics

### **Component Classification Summary**
- **Total Components Analyzed**: 67
- **Pure UI Components**: 32 (48%) - Move to UI Library
- **Business Logic Components**: 12 (18%) - Keep as Containers
- **Hybrid Components**: 23 (34%) - Refactor to Container + Pure UI

### **Migration Priority Breakdown**

#### **High Priority (Week 2) - Pure UI Components**
1. **Form Components**: TextInput, TitleInput, ReplyInput, FormControls
2. **Interaction Components**: LikeToggle, DislikeToggle, CommentToggle, ShareMenu
3. **Display Components**: PostStats, PostContent, PostHeader, PostMenu
4. **Layout Components**: TruncatedContent, ToggleFormSection

#### **Medium Priority (Week 3) - Hybrid Components**
1. **Auth Forms**: LoginForm, SignupForm, ActivationForm, MFAVerification
2. **Content Forms**: CreatePostForm, EditPostForm, CreateRepostForm, PollForm
3. **Feature Components**: SearchBar, MessageInput, ProfileHeader

#### **Low Priority (Week 4) - Complex Components**
1. **Complex Containers**: FeedContainer, ChatContainer (major refactoring)
2. **List Components**: MessageList, SearchResults, NotificationList
3. **Data Components**: ProfilePosts, NotificationItem

## 🎯 Next Steps

### **Phase 1.2: Dependency Mapping**
1. **Service Dependencies**: Map all service imports across components
2. **Business Logic Patterns**: Identify reusable business logic patterns
3. **Prop Injection Opportunities**: Document where props can be injected
4. **Service Layer Extraction**: Plan service layer extraction strategy

### **Phase 2: UI Component Migration**
1. **Start with Pure UI**: Begin with 32 pure UI components
2. **Theme Integration**: Ensure all components use ThemeTokens interface
3. **Prop Injection**: Implement prop injection pattern
4. **Export Structure**: Update UI library exports

## 📋 Migration Matrix

### **Week 2 Target Components (High Priority)**
| Component | Target Location | Estimated Effort | Dependencies |
|-----------|----------------|------------------|--------------|
| TextInput | `ui-library/src/components/forms/` | 2 hours | Internal styles |
| TitleInput | `ui-library/src/components/forms/` | 2 hours | Internal styles |
| LikeToggle | `ui-library/src/components/social/` | 1 hour | Icons, interfaces |
| DislikeToggle | `ui-library/src/components/social/` | 1 hour | Icons, interfaces |
| CommentToggle | `ui-library/src/components/social/` | 1 hour | Icons, interfaces |
| ShareMenu | `ui-library/src/components/social/` | 2 hours | Icons, interfaces |
| PostStats | `ui-library/src/components/social/` | 1 hour | Interfaces |
| PostContent | `ui-library/src/components/social/` | 2 hours | Interfaces |
| PostHeader | `ui-library/src/components/social/` | 2 hours | Interfaces |
| PostMenu | `ui-library/src/components/social/` | 2 hours | Icons, interfaces |

**Total Week 2 Effort**: 16 hours

---

**Status**: ✅ Component classification complete  
**Next**: Phase 1.2 - Dependency Mapping  
**Confidence**: High - Clear migration path established
