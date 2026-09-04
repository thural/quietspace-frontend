import { BaseView } from '@/core/BaseView';
import { TypographyView } from '@/components/shared/Typography.js';
import { SwitchStyledView } from '@/components/shared/SwitchStyled.js';
import { SettingsPanelView } from '../SettingsPanel.js';
import { ProfilePhotoModifierView } from '../profile-photo-modifier/ProfilePhotoModifier.js';

const PRIVACY_DESCRIPTION = 'When enabled, only approved followers can see your posts.';

const SETTINGS_TAB_REGISTRY = {
  profile: {
    label: 'Profile',
    render: (data, instances, view) => {
      const fragment = document.createDocumentFragment();
      const photoModifier = new ProfilePhotoModifierView();
      fragment.appendChild(photoModifier.render());
      instances.push(photoModifier);

      const bioLabel = new TypographyView({ type: 'h4', textContent: 'Bio' });
      fragment.appendChild(bioLabel.render());
      instances.push(bioLabel);

      const bioInput = document.createElement('textarea');
      bioInput.name = 'bio';
      bioInput.value = data.settings?.bio || '';
      bioInput.style.cssText = 'width:100%;min-height:5rem;padding:0.75rem;border-radius:1rem;border:1px solid #dcdcdc;background:#fafafa;';
      const bioHandler = (e) => data.handleChange({ target: { name: 'bio', value: e.target.value } });
      bioInput.addEventListener('change', bioHandler);
      if (view) view.autoDispose(() => bioInput.removeEventListener('change', bioHandler));
      fragment.appendChild(bioInput);
      return fragment;
    },
  },
  privacy: {
    label: 'Privacy',
    render: (data, instances) => {
      const fragment = document.createDocumentFragment();
      const privacyPanel = new SettingsPanelView({ label: 'Privacy Settings', isPending: data.isPending, handleSubmit: data.handleSubmit });
      fragment.appendChild(privacyPanel.render());
      instances.push(privacyPanel);

      const toggle = new SwitchStyledView({
        checked: data.settings?.isPrivateAccount || false,
        handleChange: data.handleSwitchChange,
        label: PRIVACY_DESCRIPTION,
      });
      fragment.appendChild(toggle.render());
      instances.push(toggle);
      return fragment;
    },
  },
  mentions: {
    label: 'Mentions',
    render: () => {
      const placeholder = document.createElement('p');
      placeholder.textContent = 'mentions settings';
      placeholder.style.textAlign = 'center';
      return placeholder;
    },
  },
  sharing: {
    label: 'Sharing',
    render: () => {
      const placeholder = document.createElement('p');
      placeholder.textContent = 'sharing settings';
      placeholder.style.textAlign = 'center';
      return placeholder;
    },
  },
  replies: {
    label: 'Replies',
    render: () => {
      const placeholder = document.createElement('p');
      placeholder.textContent = 'replies settings';
      placeholder.style.textAlign = 'center';
      return placeholder;
    },
  },
  blocking: {
    label: 'Blocking',
    render: () => {
      const placeholder = document.createElement('p');
      placeholder.textContent = 'blocking settings';
      placeholder.style.textAlign = 'center';
      return placeholder;
    },
  },
};

export class SettingContainerView extends BaseView {
  constructor({ tabRegistry = SETTINGS_TAB_REGISTRY } = {}) {
    super({ tabRegistry });
    this._error = null;
    this._currentTab = 'profile';
    this._panelInstances = [];
    this._tabRegistry = tabRegistry;
    this._settingsData = null;
  }

  template() {
    return `<div class="setting-container" style="max-width:600px;margin:0 auto;padding:4rem 1rem 0;width:100%;box-sizing:border-box;">
      <div class="tab-bar" style="display:flex;gap:0.5rem;margin:1rem 0;flex-wrap:wrap;" data-action-group="settings-tab"></div>
      <div class="settings-content"></div>
    </div>`;
  }

  setError(error) {
    if (error) {
      this._error = error;
      if (this.element) {
        this.element.textContent = `Error loading settings: ${error.message}`;
      }
    }
  }

  setSettingsData(settingsData) {
    this._settingsData = settingsData;
    if (this.element) {
      this._renderContent();
    }
  }

  _renderContent() {
    if (!this._settingsData) return;
    if (this._error) {
      this.element.textContent = `Error loading settings: ${this._error.message}`;
      return;
    }

    const { settings, isPending, handleChange, handleSwitchChange, handleSubmit } = this._settingsData;

    const heading = new TypographyView({ type: 'h2', textContent: 'settings' });
    this.element.insertBefore(heading.render(), this.$('.tab-bar'));
    this.children.push(heading);

    const tabBar = this.$('.tab-bar');
    const content = this.$('.settings-content');
    const tabKeys = Object.keys(this._tabRegistry);

    const refreshContent = () => {
      content.textContent = '';
      this._panelInstances.forEach(i => i.destroy());
      this._panelInstances = [];

      const panel = document.createElement('div');
      panel.style.cssText = 'padding:1rem;';

      const tabEntry = this._tabRegistry[this._currentTab];
      if (tabEntry) {
        const panelContent = tabEntry.render({ settings, isPending, handleChange, handleSwitchChange, handleSubmit }, this._panelInstances, this);
        panel.appendChild(panelContent);
      }

      content.appendChild(panel);
    };
    this._refreshContent = refreshContent;

    tabKeys.forEach(tabKey => {
      const tabEntry = this._tabRegistry[tabKey];
      const btn = document.createElement('button');
      btn.textContent = tabEntry.label;
      btn.dataset.action = 'settings-tab';
      btn.dataset.tabKey = tabKey;
      btn.style.cssText = `padding:0.5rem 1rem;border:1px solid #dcdcdc;background:${tabKey === this._currentTab ? '#333' : '#fafafa'};color:${tabKey === this._currentTab ? '#fff' : '#333'};border-radius:0.5rem;cursor:pointer;text-transform:capitalize;`;
      tabBar.appendChild(btn);
    });

    this._refreshContent();
  }

  render() {
    this.element = document.createElement('div');
    const t = document.createElement('template');
    t.innerHTML = this.template().trim();
    this.element = t.content.firstElementChild;

    this.mountChildren();
    this.bindEvents();

    return this.element;
  }

  bindEvents() {
    this.delegate({
      'settings-tab': (e, target) => {
        this._currentTab = target.dataset.tabKey;
        this.$('.tab-bar').querySelectorAll('button').forEach(b => {
          b.style.background = '#fafafa';
          b.style.color = '#333';
        });
        target.style.background = '#333';
        target.style.color = '#fff';
        this._refreshContent?.();
      },
    });
  }

  destroy() {
    this._panelInstances.forEach(i => i.destroy());
    this._panelInstances = [];
    super.destroy();
  }
}

export function SettingContainer() {
  const instance = new SettingContainerView();
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default SettingContainer;