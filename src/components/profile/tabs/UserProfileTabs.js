import { BaseView } from '@/core/BaseView';
import { UserPostListView } from '../list/UserPostList.js';

export class UserProfileTabsView extends BaseView {
  constructor({ userId } = {}) {
    super({ userId });
    this._currentTab = 'timeline';
    this._panelInstances = [];
  }

  template() {
    return `<div class="user-profile-tabs" style="margin:1rem 0;">
      <div class="tab-bar" style="display:flex;justify-content:center;gap:0;border-bottom:1px solid #e9ecef;"></div>
      <div class="panel-container" style="padding:1rem 0;"></div>
    </div>`;
  }

  mountChildren() {
    const tabBar = this.$('.tab-bar');

    const tabs = [
      { id: 'timeline', label: 'Timeline' },
      { id: 'replies', label: 'Replies' },
      { id: 'reposts', label: 'Reposts' },
      { id: 'saved', label: 'Saves' },
    ];

    tabs.forEach(tab => {
      const btn = document.createElement('button');
      btn.dataset.action = 'tab';
      btn.dataset.tabId = tab.id;
      btn.textContent = tab.label;
      btn.style.cssText = 'flex:1;padding:0.75rem;border:none;cursor:pointer;background:transparent;color:#666;font-size:0.875rem;border-bottom:2px solid transparent;transition:all 0.2s;';

      if (tab.id === this._currentTab) {
        btn.style.color = '#000';
        btn.style.borderBottomColor = '#000';
      }

      tabBar.appendChild(btn);
    });

    this._renderPanel(this._currentTab);
  }

  bindEvents() {
    const handler = (e) => {
      const btn = e.target.closest('[data-action="tab"]');
      if (!btn) return;
      const tabId = btn.dataset.tabId;
      this._currentTab = tabId;

      this.$('.tab-bar').querySelectorAll('button').forEach(b => {
        b.style.color = '#666';
        b.style.borderBottomColor = 'transparent';
      });
      btn.style.color = '#000';
      btn.style.borderBottomColor = '#000';
      this._renderPanel(tabId);
    };
    this.element.addEventListener('click', handler);
    this.autoDispose(() => this.element.removeEventListener('click', handler));
  }

  _renderPanel(tabId) {
    const panelContainer = this.$('.panel-container');
    this._panelInstances.forEach(i => i.destroy());
    this._panelInstances = [];
    panelContainer.textContent = '';

    let listInstance;
    switch (tabId) {
      case 'timeline':
        listInstance = new UserPostListView({ userId: this.props.userId });
        break;
      case 'replies':
        listInstance = new UserPostListView({ userId: this.props.userId, isRepliedPosts: true });
        break;
      case 'reposts':
        listInstance = new UserPostListView({ userId: this.props.userId, isReposts: true });
        break;
      case 'saved':
        listInstance = new UserPostListView({ userId: this.props.userId, isSavedPosts: true });
        break;
    }
    if (listInstance) {
      panelContainer.appendChild(listInstance.render());
      this._panelInstances.push(listInstance);
    }
  }

  destroy() {
    this._panelInstances.forEach(i => i.destroy());
    this._panelInstances = [];
    super.destroy();
  }
}

export function UserProfileTabs(props) {
  const instance = new UserProfileTabsView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default UserProfileTabs;
