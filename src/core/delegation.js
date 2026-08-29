/**
 * Event delegation utility.
 * Attaches a single listener to a container and dispatches to handlers
 * based on data-action attributes on child elements.
 *
 * Usage:
 *   const tracker = createDelegationTracker(root, {
 *     like: (e, target) => handleLike(e),
 *     delete: (e, target) => handleDelete(e),
 *   });
 *   // Later:
 *   tracker.detach();
 *
 * @param {HTMLElement} container
 * @param {Object<string, Function>} actions - Map of action name to handler
 * @param {string} [eventType='click'] - Event type to listen for
 * @returns {{ attach: Function, detach: Function }}
 */
export function createDelegationTracker(container, actions, eventType = 'click') {
  const handler = (e) => {
    const target = e.target.closest('[data-action]');
    if (!target || !container.contains(target)) return;

    const action = target.dataset.action;
    if (action && actions[action]) {
      actions[action](e, target);
    }
  };

  return {
    attach() {
      container.addEventListener(eventType, handler);
    },
    detach() {
      container.removeEventListener(eventType, handler);
    }
  };
}

/**
 * Helper: attach delegated listeners to multiple event types on a container.
 *
 * @param {HTMLElement} container
 * @param {Object<string, Object<string, Function>>} bindings
 *   e.g. { click: { like: fn }, keydown: { submit: fn } }
 * @returns {{ attach: Function, detach: Function }}
 */
export function createMultiDelegation(container, bindings) {
  const trackers = [];

  for (const [eventType, actions] of Object.entries(bindings)) {
    trackers.push(createDelegationTracker(container, actions, eventType));
  }

  return {
    attach() {
      trackers.forEach(t => t.attach());
    },
    detach() {
      trackers.forEach(t => t.detach());
    }
  };
}
