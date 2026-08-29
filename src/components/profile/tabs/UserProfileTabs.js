import UserPostList from "../list/UserPostList.js";

/**
 * UserProfileTabs - Tabbed interface for viewing own profile posts
 * @param {Object} options
 * @param {number|string} options.userId - User ID
 * @returns {{ mount: Function, destroy: Function }}
 */
export function UserProfileTabs({ userId } = {}) {
  let root = null;
  let panelContainer = null;
  let currentTab = 'timeline';
  let tabButtons = [];
  let panelInstances = [];

  const tabs = [
    { id: 'timeline', label: 'Timeline' },
    { id: 'replies', label: 'Replies' },
    { id: 'reposts', label: 'Reposts' },
    { id: 'saved', label: 'Saves' },
  ];

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'margin:1rem 0;';

      const tabBar = document.createElement('div');
      tabBar.style.cssText = 'display:flex;justify-content:center;gap:0;border-bottom:1px solid #e9ecef;';

      panelContainer = document.createElement('div');
      panelContainer.style.cssText = 'padding:1rem 0;';

      tabs.forEach(tab => {
        const btn = document.createElement('button');
        btn.textContent = tab.label;
        btn.style.cssText = 'flex:1;padding:0.75rem;border:none;cursor:pointer;background:transparent;color:#666;font-size:0.875rem;border-bottom:2px solid transparent;transition:all 0.2s;';

        if (tab.id === currentTab) {
          btn.style.color = '#000';
          btn.style.borderBottomColor = '#000';
        }

        const handler = () => {
          currentTab = tab.id;
          tabBar.querySelectorAll('button').forEach(b => {
            b.style.color = '#666';
            b.style.borderBottomColor = 'transparent';
          });
          btn.style.color = '#000';
          btn.style.borderBottomColor = '#000';
          renderPanel(tab.id);
        };

        btn.addEventListener('click', handler);
        tabButtons.push({ el: btn, handler });
        tabBar.appendChild(btn);
      });

      root.appendChild(tabBar);
      root.appendChild(panelContainer);

      const renderPanel = (tabId) => {
        panelInstances.forEach(i => i?.destroy());
        panelInstances = [];
        panelContainer.innerHTML = '';

        let listInstance;
        switch (tabId) {
          case 'timeline':
            listInstance = UserPostList({ userId });
            break;
          case 'replies':
            listInstance = UserPostList({ userId, isRepliedPosts: true });
            break;
          case 'reposts':
            listInstance = UserPostList({ userId, isReposts: true });
            break;
          case 'saved':
            listInstance = UserPostList({ userId, isSavedPosts: true });
            break;
        }
        if (listInstance) {
          panelInstances.push(listInstance);
          listInstance.mount(panelContainer);
        }
      };

      renderPanel(currentTab);
      container.appendChild(root);
      return root;
    },

    destroy() {
      tabButtons.forEach(({ el, handler }) => el.removeEventListener('click', handler));
      tabButtons = [];
      panelInstances.forEach(i => i?.destroy());
      panelInstances = [];
      root?.remove();
      root = null;
      panelContainer = null;
    }
  };
}

export default UserProfileTabs;
