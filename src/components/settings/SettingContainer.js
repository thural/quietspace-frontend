import { BaseView } from '@/core/BaseView';
import { TypographyView } from '../shared/Typography.js';
import { SwitchStyledView } from '../shared/SwitchStyled.js';
import { SettingsPanelView } from './SettingsPanel.js';
import { ProfilePhotoModifierView } from './ProfilePhotoModifier.js';
import { DefaultContainerView } from '../shared/DefaultContainer.js';
import { createProfileSettings } from '@/services/hook/profile/profileSettingsService.js';

const PRIVACY_DESCRIPTION = 'When enabled, only approved followers can see your posts.';

export class SettingContainerView extends BaseView {
  constructor() {
    super();
    this._error = null;
    this._currentTab = 'profile';
    this._panelInstances = [];
    try {
      this._data = createProfileSettings();
    } catch (error) {
      this._error = error;
    }
  }

  template() {
    return `<div class="setting-container" style="max-width:600px;margin:0 auto;padding:4rem 1rem 0;width:100%;box-sizing:border-box;">
      <div class="tab-bar" style="display:flex;gap:0.5rem;margin:1rem 0;flex-wrap:wrap;"></div>
      <div class="settings-content"></div>
    </div>`;
  }

  render() {
    if (this._error) {
      this.element = document.createElement('div');
      this.element.textContent = `Error loading settings: ${this._error.message}`;
      return this.element;
    }
    return super.render();
  }

  mountChildren() {
    if (this._error) return;
    const { settings, isPending, handleChange, handleSwitchChange, handleSubmit } = this._data;

    const heading = new TypographyView({ type: 'h2', textContent: 'settings' });
    this.element.insertBefore(heading.render(), this.$('.tab-bar'));
    this.children.push(heading);

    const tabBar = this.$('.tab-bar');
    const content = this.$('.settings-content');

    const tabs = ['profile', 'privacy', 'mentions', 'sharing', 'replies', 'blocking'];

    const refreshContent = () => {
      content.textContent = '';
      this._panelInstances.forEach(i => i.destroy());
      this._panelInstances = [];

      const panel = document.createElement('div');
      panel.style.cssText = 'padding:1rem;';

      if (this._currentTab === 'profile') {
        const photoModifier = new ProfilePhotoModifierView();
        panel.appendChild(photoModifier.render());
        this._panelInstances.push(photoModifier);

        const bioLabel = new TypographyView({ type: 'h4', textContent: 'Bio' });
        panel.appendChild(bioLabel.render());
        this._panelInstances.push(bioLabel);

        const bioInput = document.createElement('textarea');
        bioInput.name = 'bio';
        bioInput.value = settings?.bio || '';
        bioInput.style.cssText = 'width:100%;min-height:5rem;padding:0.75rem;border-radius:1rem;border:1px solid #dcdcdc;background:#fafafa;';
        bioInput.addEventListener('change', (e) => handleChange({ target: { name: 'bio', value: e.target.value } }));
        panel.appendChild(bioInput);
      } else if (this._currentTab === 'privacy') {
        const privacyPanel = new SettingsPanelView({ label: 'Privacy Settings', isPending, handleSubmit });
        panel.appendChild(privacyPanel.render());
        this._panelInstances.push(privacyPanel);

        const toggle = new SwitchStyledView({
          checked: settings?.isPrivateAccount || false,
          handleChange: handleSwitchChange,
          label: PRIVACY_DESCRIPTION
        });
        panel.appendChild(toggle.render());
        this._panelInstances.push(toggle);
      } else {
        const placeholder = document.createElement('p');
        placeholder.textContent = `${this._currentTab} settings`;
        placeholder.style.textAlign = 'center';
        panel.appendChild(placeholder);
      }

      content.appendChild(panel);
    };

    tabs.forEach(tab => {
      const btn = document.createElement('button');
      btn.textContent = tab.charAt(0).toUpperCase() + tab.slice(1);
      btn.style.cssText = `padding:0.5rem 1rem;border:1px solid #dcdcdc;background:${tab === this._currentTab ? '#333' : '#fafafa'};color:${tab === this._currentTab ? '#fff' : '#333'};border-radius:0.5rem;cursor:pointer;text-transform:capitalize;`;
      btn.addEventListener('click', () => {
        this._currentTab = tab;
        refreshContent();
      });
      tabBar.appendChild(btn);
    });

    refreshContent();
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
