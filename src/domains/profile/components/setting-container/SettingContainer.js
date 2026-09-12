import { BaseView } from '@/core/BaseView';

const PRIVACY_DESCRIPTION = 'When enabled, only approved followers can see your posts.';

const SETTINGS_TAB_REGISTRY = {
  profile: {
    label: 'Profile',
    render: (data, instances, view, factories) => {
      const fragment = document.createDocumentFragment();
      const photoModifier = factories.createProfilePhotoModifier();
      photoModifier.mount(fragment);
      instances.push(photoModifier);

      const bioLabel = factories.createTypography({ type: 'h4', textContent: 'Bio' });
      bioLabel.mount(fragment);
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
    render: (data, instances, view, factories) => {
      const fragment = document.createDocumentFragment();
      const privacyPanel = factories.createSettingsPanel({ label: 'Privacy Settings', isPending: data.isPending, handleSubmit: data.handleSubmit });
      privacyPanel.mount(fragment);
      instances.push(privacyPanel);

      const toggle = factories.createSwitchStyled({
        checked: data.settings?.isPrivateAccount || false,
        handleChange: data.handleSwitchChange,
        label: PRIVACY_DESCRIPTION,
      });
      toggle.mount(fragment);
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
  constructor({ tabRegistry = SETTINGS_TAB_REGISTRY, createTypography = null, createSettingsPanel = null, createSwitchStyled = null, createProfilePhotoModifier = null } = {}) {
    super({ tabRegistry, createTypography, createSettingsPanel, createSwitchStyled, createProfilePhotoModifier });
    this._error = null;
    this._currentTab = 'profile';
    this._panelInstances = [];
    this._tabRegistry = tabRegistry;
    this._settingsData = null;
    this._factories = {
      createTypography: createTypography,
      createSettingsPanel: createSettingsPanel,
      createSwitchStyled: createSwitchStyled,
      createProfilePhotoModifier: createProfilePhotoModifier,
    };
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

    if (this._factories.createTypography) {
      const heading = this._factories.createTypography({ type: 'h2', textContent: 'settings' });
      const headingWrapper = document.createElement('div');
      heading.mount(headingWrapper);
      this.element.insertBefore(headingWrapper, this.$('.tab-bar'));
      this.children.push(heading);
    }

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
        const panelContent = tabEntry.render({ settings, isPending, handleChange, handleSwitchChange, handleSubmit }, this._panelInstances, this, this._factories);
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

export function SettingContainer(props) {
  const instance = new SettingContainerView(props);
  return { mount(c) { c.appendChild(instance.render()); return instance.element; }, destroy() { instance.destroy(); } };
}
export default SettingContainer;
