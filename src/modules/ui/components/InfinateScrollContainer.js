import { BaseView } from '@/core/BaseView';
import { LoaderStyledView } from './LoaderStyled.js';

/**
 * InfinateScrollContainerView - Infinite scroll container
 */
export class InfinateScrollContainerView extends BaseView {
  constructor({ hasNextPage = false, isFetchingNextPage = false, fetchNextPage = null, children = [] } = {}) {
    super({ hasNextPage, isFetchingNextPage, fetchNextPage, children });
  }

  template() {
    return `<div class="infinite-scroll"></div>`;
  }

  mountChildren() {
    const childArray = Array.isArray(this.props.children) ? this.props.children : [this.props.children];
    childArray.forEach(child => {
      if (child instanceof HTMLElement) this.element.appendChild(child);
    });

    const sentinel = document.createElement('div');
    sentinel.style.height = '1px';
    this.element.appendChild(sentinel);

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && this.props.hasNextPage && !this.props.isFetchingNextPage && this.props.fetchNextPage) {
        this.props.fetchNextPage();
      }
    });
    observer.observe(sentinel);
    this.autoDispose(() => observer.disconnect());

    if (this.props.isFetchingNextPage) {
      const loader = new LoaderStyledView();
      this.element.appendChild(loader.render());
      this.children.push(loader);
    }
  }
}

export function InfinateScrollContainer(props) {
  const instance = new InfinateScrollContainerView(props);
  return {
    mount(container) { container.appendChild(instance.render()); return instance.element; },
    destroy() { instance.destroy(); }
  };
}

export default InfinateScrollContainer;
