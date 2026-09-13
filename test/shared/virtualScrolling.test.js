import { jest } from '@jest/globals';

class MockIntersectionObserver {
  constructor(cb) { this._cb = cb; }
  observe() {}
  unobserve() {}
  disconnect() {}
}

// @ts-ignore
global.IntersectionObserver = MockIntersectionObserver;

import { VirtualListView } from '@/modules/ui/components/VirtualList';
import { InfinateScrollContainerView } from '@/modules/ui/components/InfinateScrollContainer';
import { ComponentListView } from '@/modules/ui/components/ComponentList';

describe('Virtual Scrolling Components (BaseView classes)', () => {
  let container;

  beforeEach(() => {
    container = document.createElement('div');
    container.style.height = '200px';
    document.body.appendChild(container);
  });

  afterEach(() => {
    container.remove();
  });

  describe('VirtualListView', () => {
    it('should render virtual list container', () => {
      const items = Array.from({ length: 10 }, (_, i) => ({ id: i, text: `Item ${i}` }));
      const view = new VirtualListView({
        items,
        renderItem: (item) => ({
          mount(c) { c.textContent = item.text; },
          destroy() {},
        }),
        itemHeight: 50,
      });
      container.appendChild(view.render());
      expect(container.querySelector('.virtual-list')).not.toBeNull();
      expect(container.querySelector('.virtual-list__scroll')).not.toBeNull();
    });

    it('should render visible items', () => {
      const items = Array.from({ length: 10 }, (_, i) => ({ id: i, text: `Item ${i}` }));
      const view = new VirtualListView({
        items,
        renderItem: (item) => ({
          mount(c) { c.textContent = item.text; },
          destroy() {},
        }),
        itemHeight: 50,
        bufferSize: 2,
      });
      container.appendChild(view.render());
      const itemsContainer = container.querySelector('.virtual-list__items');
      expect(itemsContainer.children.length).toBeGreaterThan(0);
    });

    it('should destroy cleanly', () => {
      const items = Array.from({ length: 5 }, (_, i) => ({ id: i }));
      const view = new VirtualListView({
        items,
        renderItem: () => ({ mount() {}, destroy() {} }),
      });
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('InfinateScrollContainerView', () => {
    it('should render infinite scroll container', () => {
      const view = new InfinateScrollContainerView({
        hasNextPage: true,
        isFetchingNextPage: false,
      });
      container.appendChild(view.render());
      expect(container.querySelector('.infinite-scroll')).not.toBeNull();
    });

    it('should show loader when fetching', () => {
      const view = new InfinateScrollContainerView({
        hasNextPage: true,
        isFetchingNextPage: true,
      });
      container.appendChild(view.render());
      expect(view.children.length).toBe(1);
    });

    it('should not show loader when not fetching', () => {
      const view = new InfinateScrollContainerView({
        hasNextPage: true,
        isFetchingNextPage: false,
      });
      container.appendChild(view.render());
      expect(view.children.length).toBe(0);
    });

    it('should destroy cleanly', () => {
      const view = new InfinateScrollContainerView();
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('ComponentListView', () => {
    it('should render list of components', () => {
      class TestComponent {
        constructor(props) { this.props = props; }
        render() {
          const el = document.createElement('div');
          el.textContent = this.props.text;
          return el;
        }
        destroy() {}
      }

      const view = new ComponentListView({
        Component: TestComponent,
        list: [{ text: 'A' }, { text: 'B' }, { text: 'C' }],
      });
      container.appendChild(view.render());
      expect(container.querySelector('.component-list').children.length).toBe(3);
      expect(container.querySelector('.component-list').children[0].textContent).toBe('A');
    });

    it('should destroy cleanly', () => {
      class TestComponent {
        constructor() {}
        render() { return document.createElement('div'); }
        destroy() {}
      }

      const view = new ComponentListView({
        Component: TestComponent,
        list: [{ text: 'A' }],
      });
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });
});
