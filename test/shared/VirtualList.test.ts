import { jest } from '@jest/globals';

// Mock IntersectionObserver
class MockIntersectionObserver {
  constructor(callback) {
    this.callback = callback;
    this.elements = new Set();
  }
  observe(el) { this.elements.add(el); }
  unobserve(el) { this.elements.delete(el); }
  disconnect() { this.elements.clear(); }
}
(globalThis as any).IntersectionObserver = MockIntersectionObserver;

import { VirtualList } from '@/components/shared/VirtualList';

describe('VirtualList', () => {
  let container;

  beforeEach(() => {
    container = document.createElement('div');
    container.style.height = '500px';
    document.body.appendChild(container);
  });

  afterEach(() => {
    container.remove();
  });

  it('should mount and create a root element', () => {
    const items = Array.from({ length: 10 }, (_, i) => ({ id: i, text: `Item ${i}` }));
    const renderItem = (item) => ({
      mount: jest.fn((parent) => {
        const el = document.createElement('div');
        el.textContent = item.text;
        parent.appendChild(el);
      }),
      destroy: jest.fn(),
    });

    const list = VirtualList({ items, renderItem, itemHeight: 50 });
    list.mount(container);

    expect(container.children.length).toBe(1);
    expect(container.firstChild).toBeInstanceOf(HTMLElement);
  });

  it('should call renderItem for visible items', () => {
    const items = Array.from({ length: 5 }, (_, i) => ({ id: i }));
    const renderItem = jest.fn(() => ({
      mount: jest.fn(),
      destroy: jest.fn(),
    }));

    const list = VirtualList({ items, renderItem, itemHeight: 50, bufferSize: 2 });
    list.mount(container);

    expect(renderItem).toHaveBeenCalled();
  });

  it('should destroy all instances on destroy', () => {
    const items = Array.from({ length: 5 }, (_, i) => ({ id: i }));
    const destroyFns = [];
    const renderItem = (item) => ({
      mount: jest.fn(),
      destroy: jest.fn(() => destroyFns.push(item.id)),
    });

    const list = VirtualList({ items, renderItem, itemHeight: 50 });
    list.mount(container);
    list.destroy();

    expect(destroyFns.length).toBeGreaterThan(0);
  });

  it('should clean up DOM on destroy', () => {
    const list = VirtualList({ items: [], renderItem: () => ({ mount: jest.fn(), destroy: jest.fn() }) });
    list.mount(container);
    expect(container.children.length).toBe(1);

    list.destroy();
    expect(container.children.length).toBe(0);
  });

  it('should update items with updateItems()', () => {
    const items = Array.from({ length: 3 }, (_, i) => ({ id: i }));
    const renderItem = jest.fn(() => ({
      mount: jest.fn(),
      destroy: jest.fn(),
    }));

    const list = VirtualList({ items, renderItem, itemHeight: 50 });
    list.mount(container);

    const newItems = Array.from({ length: 10 }, (_, i) => ({ id: i + 100 }));
    list.updateItems(newItems);

    expect(renderItem).toHaveBeenCalled();
  });

  it('should handle empty items', () => {
    const renderItem = jest.fn();
    const list = VirtualList({ items: [], renderItem, itemHeight: 50 });
    list.mount(container);

    expect(container.firstChild).toBeInstanceOf(HTMLElement);
    expect(renderItem).not.toHaveBeenCalled();
  });

  it('should call onVisibleChange when visible range changes', () => {
    const onVisibleChange = jest.fn();
    const items = Array.from({ length: 20 }, (_, i) => ({ id: i }));
    const renderItem = () => ({
      mount: jest.fn(),
      destroy: jest.fn(),
    });

    const list = VirtualList({ items, renderItem, itemHeight: 50, bufferSize: 2, onVisibleChange });
    list.mount(container);

    expect(onVisibleChange).toHaveBeenCalledWith(
      expect.objectContaining({ total: 20 })
    );
  });

  it('should use default renderItem if none provided', () => {
    const items = [{ id: 1 }];
    const list = VirtualList({ items, itemHeight: 50 });
    list.mount(container);
    expect(container.firstChild).toBeInstanceOf(HTMLElement);
    list.destroy();
  });
});
