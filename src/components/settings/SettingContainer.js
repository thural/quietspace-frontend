import Typography from '../shared/Typography.js';
import SwitchStyled from '../shared/SwitchStyled.js';
import SettingsPanel from './SettingsPanel.js';
import ProfilePhotoModifier from './ProfilePhotoModifier.js';
import DefaultContainer from '../shared/DefaultContainer.js';
import { useProfileSettings } from '@/services/hook/profile/useProfileSettings.js';

const PRIVACY_DESCRIPTION = 'When enabled, only approved followers can see your posts.';

/**
 * SettingContainer - Settings page with tabs
 * @returns {{ mount: Function, destroy: Function }}
 */
export function SettingContainer() {
  let root = null;
  let panelInstances = [];
  let currentTab = 'profile';

  try {
    const { settings, isPending, handleChange, handleSwitchChange, handleSubmit } = useProfileSettings();

    function renderTabContent(tab) {
      const panel = document.createElement('div');
      panel.style.cssText = 'padding:1rem;';

      if (tab === 'profile') {
        const photoModifier = ProfilePhotoModifier();
        photoModifier.mount(panel);
        panelInstances.push(photoModifier);

        const bioLabel = Typography({ type: 'h4', textContent: 'Bio' });
        bioLabel.mount(panel);

        const bioInput = document.createElement('textarea');
        bioInput.name = 'bio';
        bioInput.value = settings?.bio || '';
        bioInput.style.cssText = 'width:100%;min-height:5rem;padding:0.75rem;border-radius:1rem;border:1px solid #dcdcdc;background:#fafafa;';
        bioInput.addEventListener('change', (e) => handleChange({ target: { name: 'bio', value: e.target.value } }));
        panel.appendChild(bioInput);
      } else if (tab === 'privacy') {
        const privacyPanel = SettingsPanel({ label: 'Privacy Settings', isPending, handleSubmit });
        privacyPanel.mount(panel);
        panelInstances.push(privacyPanel);

        const toggle = SwitchStyled({
          checked: settings?.isPrivateAccount || false,
          handleChange: handleSwitchChange,
          label: PRIVACY_DESCRIPTION
        });
        toggle.mount(panel);
        panelInstances.push(toggle);
      } else {
        const placeholder = document.createElement('p');
        placeholder.textContent = `${tab} settings`;
        placeholder.style.textAlign = 'center';
        panel.appendChild(placeholder);
      }

      return panel;
    }

    return {
      mount(container) {
        root = document.createElement('div');
        root.style.cssText = 'max-width:600px;margin:0 auto;padding:4rem 1rem 0;width:100%;box-sizing:border-box;';

        root.appendChild(Typography({ type: 'h2', textContent: 'settings' }).mount(root));

        const tabs = ['profile', 'privacy', 'mentions', 'sharing', 'replies', 'blocking'];
        const tabBar = document.createElement('div');
        tabBar.style.cssText = 'display:flex;gap:0.5rem;margin:1rem 0;flex-wrap:wrap;';

        tabs.forEach(tab => {
          const btn = document.createElement('button');
          btn.textContent = tab.charAt(0).toUpperCase() + tab.slice(1);
          btn.style.cssText = `padding:0.5rem 1rem;border:1px solid #dcdcdc;background:${tab === currentTab ? '#333' : '#fafafa'};color:${tab === currentTab ? '#fff' : '#333'};border-radius:0.5rem;cursor:pointer;text-transform:capitalize;`;
          btn.addEventListener('click', () => {
            currentTab = tab;
            refreshContent();
          });
          tabBar.appendChild(btn);
        });
        root.appendChild(tabBar);

        const content = document.createElement('div');
        content.className = 'settings-content';
        root.appendChild(content);

        function refreshContent() {
          content.textContent = '';
          panelInstances.forEach(i => i.destroy());
          panelInstances = [];
          const tabContent = renderTabContent(currentTab);
          content.appendChild(tabContent);
        }

        refreshContent();
        container.appendChild(root);
        return root;
      },

      destroy() {
        panelInstances.forEach(i => i.destroy());
        panelInstances = [];
        root?.remove();
        root = null;
      }
    };
  } catch (error) {
    console.error(error);
    return {
      mount(container) {
        root = document.createElement('div');
        root.textContent = `Error loading settings: ${error.message}`;
        container.appendChild(root);
        return root;
      },
      destroy() { root?.remove(); root = null; }
    };
  }
}

export default SettingContainer;
