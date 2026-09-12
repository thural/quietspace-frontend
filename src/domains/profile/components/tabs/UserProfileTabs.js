import { BaseView } from '@/core/BaseView';

export class UserProfileTabsView extends BaseView {
  constructor({ userId, createUserPostList = null } = {}) {
    super({ userId, createUserPostList });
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
    this.delegate({
      tab: (e, target) => {
        const tabId = target.dataset.tabId;
        this._currentTab = tabId;

        this.$('.tab-bar').querySelectorAll('button').forEach(b => {
          b.style.color = '#666';
          b.style.borderBottomColor = 'transparent';
        });
        target.style.color = '#000';
        target.style.borderBottomColor = '#000';
        this._renderPanel(tabId);
      },
    });
  }

  _renderPanel(tabId) {
    const panelContainer = this.$('.panel-container');
    this._panelInstances.forEach(i => i.destroy());
    this._panelInstances = [];
    panelContainer.textContent = '';

    if (this.props.createUserPostList) {
      const propsMap = {
        timeline: { userId: this.props.userId },
        replies: { userId: this.props.userId, isRepliedPosts: true },
        reposts: { userId: this.props.userId, isReposts: true },
        saved: { userId: this.props.userId, isSavedPosts: true },
      };
      const listInstance = this.props.createUserPostList(propsMap[tabId] || { userId: this.props.userId });
      if (listInstance) {
        listInstance.mount(panelContainer);
        this._panelInstances.push(listInstance);
      }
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
