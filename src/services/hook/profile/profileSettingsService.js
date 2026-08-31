import { getSignedUserElseThrow } from '@/api/queries/useUserQueryCache.js';
import { saveProfileSettings } from '@/services/data/useUserData.js';
import { createStore } from '@/core/createStore.js';

/**
 * Creates a profile settings controller with reactive state.
 * @returns {{ user, settings, isPending, handleChange, handleSubmit, handleSwitchChange, subscribe, destroy }}
 */
export function createProfileSettings() {
  const user = getSignedUserElseThrow();

  const store = createStore({
    settings: { ...user.settings },
    isPending: false,
  });

  return {
    get user() { return user; },
    get settings() { return store.getState().settings; },
    get isPending() { return store.getState().isPending; },

    handleChange(event) {
      const { name, value } = event.target;
      const current = store.getState().settings;
      store.setState({ settings: { ...current, [name]: value } });
    },

    handleSwitchChange(event) {
      const { name, checked } = event.currentTarget;
      const current = store.getState().settings;
      store.setState({ settings: { ...current, [name]: checked } });
    },

    handleSubmit() {
      store.setState({ isPending: true });
      saveProfileSettings(store.getState().settings).finally(() => {
        store.setState({ isPending: false });
      });
    },

    subscribe(fn) {
      return store.subscribe(fn);
    },

    destroy() {
      store.destroy();
    }
  };
}

export default createProfileSettings;
