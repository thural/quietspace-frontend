import { BaseView } from '@/core/BaseView';

/**
 * VirtualListView - Renders only visible items + buffer for performance
 */
export class VirtualListView extends BaseView {
  constructor({
    items = [],
    renderItem = () => ({ mount() {}, destroy() {} }),
    itemHeight = 100,
    bufferSize = 5,
    onVisibleChange = null,
    hasNextPage = false,
    isFetchingNextPage = false,
    fetchNextPage = null,
    scrollThreshold = 5,
  } = {}) {
    super({ items, renderItem, itemHeight, bufferSize, onVisibleChange, hasNextPage, isFetchingNextPage, fetchNextPage, scrollThreshold });
    this._scrollContainer = null;
    this._spacerTop = null;
    this._spacerBottom = null;
    this._itemsContainer = null;
    this._observer = null;
    this._renderedInstances = new Map();
    this._visibleStart = 0;
    this._visibleEnd = 0;
    this._fetching = false;
  }

  template() {
    return `
      <div class="virtual-list">
        <div class="virtual-list__scroll">
          <div class="virtual-list__spacer-top" style="height:0px;"></div>
          <div class="virtual-list__items" style="position:relative;"></div>
          <div class="virtual-list__spacer-bottom" style="height:0px;"></div>
        </div>
      </div>
    `;
  }

   mountChildren() {
    this.element.style.cssText = 'position:relative;overflow:hidden;';

    this._scrollContainer = this.$('.virtual-list__scroll');
    this._scrollContainer.style.cssText = 'overflow-y:auto;height:100%;position:relative;';

    this._spacerTop = this.$('.virtual-list__spacer-top');
    this._itemsContainer = this.$('.virtual-list__items');
    this._spacerBottom = this.$('.virtual-list__spacer-bottom');

    this._setupObserver();
    this._renderVisibleItems();

    if (this.props.isFetchingNextPage) {
      const loader = document.createElement('div');
      loader.className = 'virtual-list__loader';
      loader.style.cssText = 'padding:1rem;text-align:center;';
      loader.textContent = 'Loading...';
      this.element.appendChild(loader);
    }
  }

  bindEvents() {
    const scrollHandler = () => this._renderVisibleItems();
    this._scrollContainer.addEventListener('scroll', scrollHandler, { passive: true });
    this.autoDispose(() => this._scrollContainer.removeEventListener('scroll', scrollHandler));
  }

  _getTotalHeight() {
    return this.props.items.length * this.props.itemHeight;
  }

  _getVisibleRange() {
    if (!this._scrollContainer) return { start: 0, end: this.props.items.length };

    const scrollTop = this._scrollContainer.scrollTop;
    const viewportHeight = this._scrollContainer.clientHeight;
    const start = Math.max(0, Math.floor(scrollTop / this.props.itemHeight) - this.props.bufferSize);
    const end = Math.min(
      this.props.items.length,
      Math.ceil((scrollTop + viewportHeight) / this.props.itemHeight) + this.props.bufferSize
    );
    return { start, end };
  }

  _renderVisibleItems() {
    if (!this._itemsContainer) return;
    const { start, end } = this._getVisibleRange();
    if (start === this._visibleStart && end === this._visibleEnd) return;

    this._visibleStart = start;
    this._visibleEnd = end;

    for (const [idx, instance] of this._renderedInstances) {
      if (idx < start || idx >= end) {
        instance.destroy?.();
        this._renderedInstances.delete(idx);
      }
    }

    this._spacerTop.style.height = `${start * this.props.itemHeight}px`;
    this._spacerBottom.style.height = `${Math.max(0, (this.props.items.length - end) * this.props.itemHeight)}px`;

    const fragment = document.createDocumentFragment();
    for (let i = start; i < end; i++) {
      if (this._renderedInstances.has(i)) continue;
      const wrapper = document.createElement('div');
      wrapper.style.height = `${this.props.itemHeight}px`;
      wrapper.style.overflow = 'hidden';
      const instance = this.props.renderItem(this.props.items[i], i);
      instance.mount(wrapper);
      this._renderedInstances.set(i, instance);
      fragment.appendChild(wrapper);
    }

    this._itemsContainer.textContent = '';
    this._itemsContainer.appendChild(fragment);

    if (this.props.onVisibleChange) {
      this.props.onVisibleChange({ start, end, total: this.props.items.length });
    }

    this._checkPagination(start, end);
  }

  _checkPagination(start, end) {
    const { hasNextPage, isFetchingNextPage, fetchNextPage, scrollThreshold, items } = this.props;
    if (!hasNextPage || isFetchingNextPage || !fetchNextPage || this._fetching) return;
    if (end >= items.length - scrollThreshold) {
      this._fetching = true;
      Promise.resolve(fetchNextPage()).finally(() => {
        this._fetching = false;
      });
    }
  }

  _setupObserver() {
    this._observer = new IntersectionObserver(
      () => this._renderVisibleItems(),
      { root: this._scrollContainer, threshold: 0 }
    );
    this.autoDispose(() => this._observer.disconnect());
  }

  _destroyAllInstances() {
    for (const [, instance] of this._renderedInstances) {
      instance.destroy?.();
    }
    this._renderedInstances.clear();
  }
}

export function VirtualList(props) {
  const instance = new VirtualListView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    updateItems(newItems) {
      instance.props.items = newItems;
      instance._destroyAllInstances();
      instance._visibleStart = 0;
      instance._visibleEnd = 0;
      instance._spacerTop.style.height = '0px';
      instance._spacerBottom.style.height = `${instance._getTotalHeight()}px`;
      instance._itemsContainer.textContent = '';
      instance._renderVisibleItems();
    },
    destroy() { instance.destroy(); }
  };
}

export default VirtualList;
