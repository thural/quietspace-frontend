import { getLocalThemeMode } from './utils/localStorageUtils.js';
import { useAuthStore } from './services/store/zustand.js';
import { useTokenRefresh } from './services/hook/auth/useTokenRefresh.js';
import { getCurrentUser } from './services/data/useUserData.js';
import { getChats } from './services/data/useChatData.js';
import { getNotifications } from './services/data/useNotificationData.js';
import { useNotification } from './services/hook/notification/useNotificationSocket.js';
import { useUserStatusSocket } from './services/hook/chat/useUserStatusSocket.js';
import { useChatSocket } from './services/socket/useChatSocket.js';
import { useStompClient } from './services/socket/useStompClient.js';

import AuthPage from './pages/auth/AuthPage.js';
import Navbar from './components/navbar/Navbar.js';
import LoadingFallback from './LoadingFallback.js';

// Route imports
import FeedPage from './pages/feed/FeedPage.js';
import FeedContainer from './components/feed/FeedContainer.js';
import PostContainer from './components/feed/PostContainer.js';
import SearchPage from './pages/search/SearchPage.js';
import ChatPage from './pages/chat/ChatPage.js';
import ChatPanel from './components/chat/message/ChatPanel.js';
import ChatPlaceholder from './components/chat/message/ChatPlaceholder.js';
import ProfilePage from './pages/profile/ProfilePage.js';
import UserProfileContainer from './components/profile/UserProfileContainer.js';
import ProfileContainer from './components/profile/ProfileContainer.js';
import NotificationPage from './pages/notification/NotificationPage.js';
import NotificationList from './components/notification/list/NotificationList.js';
import SettingsPage from './pages/settings/SettingsPage.js';
import SignoutPage from './pages/auth/signout/SignoutPage.js';
import ErrorComponent from './components/shared/errors/ErrorComponent.js';

const routes = [
  { path: '/', component: FeedContainer },
  { path: '/feed', component: FeedPage, children: [
    { index: true, component: FeedContainer },
    { path: ':postId', component: PostContainer },
  ]},
  { path: '/search', component: SearchPage },
  { path: '/chat', component: ChatPage, children: [
    { index: true, component: ChatPlaceholder },
    { path: ':chatId', component: ChatPanel },
  ]},
  { path: '/profile', component: ProfilePage, children: [
    { index: true, component: UserProfileContainer },
    { path: ':userId', component: ProfileContainer },
  ]},
  { path: '/notification', component: NotificationPage, children: [
    { path: ':category', component: NotificationList },
  ]},
  { path: '/settings', component: SettingsPage },
  { path: '/signin', component: AuthPage },
  { path: '/signout', component: SignoutPage },
];

function matchRoute(pathname) {
  for (const route of routes) {
    if (pathname === route.path || pathname.startsWith(route.path + '/')) {
      return route;
    }
  }
  return null;
}

function getParams(routePath, pathname) {
  const routeParts = routePath.split('/');
  const pathParts = pathname.split('/');
  const params = {};
  routeParts.forEach((part, i) => {
    if (part.startsWith(':')) params[part.slice(1)] = pathParts[i];
  });
  return params;
}

export function App() {
  let root = null;
  let currentInstance = null;
  let navbarInstance = null;
  let loadingInstance = null;

  function render(pathname) {
    if (currentInstance) {
      currentInstance.destroy();
      currentInstance = null;
    }

    const outlet = root?.querySelector('#app-outlet');
    if (!outlet) return;
    outlet.textContent = '';

    const { isAuthenticated } = useAuthStore.getState();

    if (!isAuthenticated) {
      currentInstance = AuthPage();
      currentInstance.mount(outlet);
      return;
    }

    const route = matchRoute(pathname);
    if (route) {
      currentInstance = route.component();
      currentInstance.mount(outlet);
    } else {
      currentInstance = ErrorComponent({ message: 'error 404 page not found' });
      currentInstance.mount(outlet);
    }
  }

  return {
    mount(container) {
      root = document.createElement('div');
      root.id = 'app';

      const outlet = document.createElement('div');
      outlet.id = 'app-outlet';
      root.appendChild(outlet);

      // Initialize services
      try {
        useStompClient({ onError: (msg) => console.error(msg) });
        useChatSocket();
        useNotification();
        useUserStatusSocket();
        getNotifications();
        getChats();
      } catch (e) {
        console.error('Service init error:', e);
      }

      // Token refresh
      try {
        const { loadAccessToken } = useTokenRefresh();
        loadAccessToken();
      } catch (e) {
        console.error('Token refresh error:', e);
      }

      // Navbar
      const { isAuthenticated } = useAuthStore.getState();
      if (isAuthenticated) {
        navbarInstance = Navbar();
        const navContainer = document.createElement('div');
        navContainer.id = 'navbar-container';
        navContainer.style.cssText = 'position:fixed;left:0;top:0;height:100vh;width:60px;';
        navbarInstance.mount(navContainer);
        root.insertBefore(navContainer, outlet);
        outlet.style.marginLeft = '60px';
      }

      render(window.location.pathname);

      // Listen for route changes
      window.addEventListener('popstate', () => render(window.location.pathname));

      container.appendChild(root);
      return root;
    },

    destroy() {
      currentInstance?.destroy();
      navbarInstance?.destroy();
      root?.remove();
      root = null;
      currentInstance = null;
      navbarInstance = null;
    }
  };
}

export default App;
