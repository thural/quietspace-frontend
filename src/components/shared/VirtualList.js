/**
 * VirtualList - Renders only visible items + buffer for performance.
 * Uses IntersectionObserver to detect when items enter/leave the viewport.
 *
 * @param {Object} options
 * @param {Array} options.items - Full data array
 * @param {Function} options.renderItem - (item, index) => { mount, destroy } component factory
 * @param {number} [options.itemHeight=100] - Estimated height per item in px
 * @param {number} [options.bufferSize=5] - Number of items to render above/below viewport
 * @param {Function} [options.onVisibleChange] - Callback when visible range changes
 * @returns {{ mount: Function, destroy: Function }}
 */
export function VirtualList({
  items = [],
  renderItem = () => ({ mount() {}, destroy() {} }),
  itemHeight = 100,
  bufferSize = 5,
  onVisibleChange = null,
} = {}) {
  let root = null;
  let scrollContainer = null;
  let spacerTop = null;
  let spacerBottom = null;
  let itemsContainer = null;
  let observer = null;
  let renderedInstances = new Map(); // index -> instance
  let visibleStart = 0;
  let visibleEnd = 0;

  function getTotalHeight() {
    return items.length * itemHeight;
  }

  function getVisibleRange() {
    if (!scrollContainer) return { start: 0, end: items.length };

    const scrollTop = scrollContainer.scrollTop;
    const viewportHeight = scrollContainer.clientHeight;

    const start = Math.max(0, Math.floor(scrollTop / itemHeight) - bufferSize);
    const end = Math.min(
      items.length,
      Math.ceil((scrollTop + viewportHeight) / itemHeight) + bufferSize
    );

    return { start, end };
  }

  function renderVisibleItems() {
    if (!itemsContainer) return;

    const { start, end } = getVisibleRange();

    // Skip re-render if range hasn't changed
    if (start === visibleStart && end === visibleEnd) return;

    visibleStart = start;
    visibleEnd = end;

    // Destroy items that are no longer visible
    for (const [idx, instance] of renderedInstances) {
      if (idx < start || idx >= end) {
        instance.destroy?.();
        renderedInstances.delete(idx);
      }
    }

    // Create spacer elements
    spacerTop.style.height = `${start * itemHeight}px`;
    spacerBottom.style.height = `${Math.max(0, (items.length - end) * itemHeight)}px`;

    // Render newly visible items
    const fragment = document.createDocumentFragment();
    for (let i = start; i < end; i++) {
      if (renderedInstances.has(i)) continue;

      const wrapper = document.createElement('div');
      wrapper.style.height = `${itemHeight}px`;
      wrapper.style.overflow = 'hidden';

      const instance = renderItem(items[i], i);
      instance.mount(wrapper);
      renderedInstances.set(i, instance);
      fragment.appendChild(wrapper);
    }

    // Clear and re-append (simplest approach for position consistency)
    itemsContainer.textContent = '';
    itemsContainer.appendChild(fragment);

    if (onVisibleChange) {
      onVisibleChange({ start, end, total: items.length });
    }
  }

  function setupObserver() {
    // Observe the scroll container for visibility changes
    observer = new IntersectionObserver(
      () => renderVisibleItems(),
      { root: scrollContainer, threshold: 0 }
    );

    // Use a sentinel at the bottom to trigger re-evaluation
    // Also listen to scroll events for fine-grained updates
    scrollContainer.addEventListener('scroll', renderVisibleItems, { passive: true });
  }

  function destroyAllInstances() {
    for (const [, instance] of renderedInstances) {
      instance.destroy?.();
    }
    renderedInstances.clear();
  }

  return {
    mount(container) {
      root = document.createElement('div');
      root.style.cssText = 'position:relative;overflow:hidden;';

      scrollContainer = document.createElement('div');
      scrollContainer.style.cssText = 'overflow-y:auto;height:100%;position:relative;';

      spacerTop = document.createElement('div');
      spacerTop.style.height = '0px';

      itemsContainer = document.createElement('div');
      itemsContainer.style.cssText = 'position:relative;';

      spacerBottom = document.createElement('div');
      spacerBottom.style.height = '0px';

      scrollContainer.appendChild(spacerTop);
      scrollContainer.appendChild(itemsContainer);
      scrollContainer.appendChild(spacerBottom);
      root.appendChild(scrollContainer);

      setupObserver();
      renderVisibleItems();

      container.appendChild(root);
      return root;
    },

    updateItems(newItems) {
      items = newItems;
      destroyAllInstances();
      visibleStart = 0;
      visibleEnd = 0;

      spacerTop.style.height = '0px';
      spacerBottom.style.height = `${getTotalHeight()}px`;
      itemsContainer.textContent = '';

      renderVisibleItems();
    },

    destroy() {
      destroyAllInstances();
      scrollContainer?.removeEventListener('scroll', renderVisibleItems);
      observer?.disconnect();
      root?.remove();
      root = null;
      scrollContainer = null;
      spacerTop = null;
      spacerBottom = null;
      itemsContainer = null;
      observer = null;
    }
  };
}

export default VirtualList;
