import { jest } from '@jest/globals';
import { BaseComponent } from '@/core/BaseComponent';

describe('BaseComponent', () => {
  it('should initialize with default state', () => {
    const comp = new BaseComponent();
    expect(comp.isMounted()).toBe(false);
    expect(comp._root).toBeNull();
    expect(comp._children).toHaveLength(0);
    expect(comp._listeners).toHaveLength(0);
    expect(comp._subscriptions).toHaveLength(0);
  });

  it('should set mounted on mount', () => {
    const comp = new BaseComponent();
    const container = document.createElement('div');
    comp.mount(container);
    expect(comp.isMounted()).toBe(true);
  });

  it('should track event listeners with listen()', () => {
    const comp = new BaseComponent();
    const btn = document.createElement('button');
    const fn = jest.fn();
    comp.listen(btn, 'click', fn);
    expect(comp._listeners).toHaveLength(1);
    btn.click();
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('should clean up listeners on destroy', () => {
    const comp = new BaseComponent();
    const btn = document.createElement('button');
    const fn = jest.fn();
    comp.listen(btn, 'click', fn);
    comp.destroy();
    btn.click();
    expect(fn).not.toHaveBeenCalled();
  });

  it('should track subscriptions with track()', () => {
    const comp = new BaseComponent();
    const unsub = jest.fn();
    comp.track(unsub);
    expect(comp._subscriptions).toHaveLength(1);
    comp.destroy();
    expect(unsub).toHaveBeenCalledTimes(1);
  });

  it('should track children with addChild()', () => {
    const comp = new BaseComponent();
    const child = { destroy: jest.fn() };
    const result = comp.addChild(child);
    expect(comp._children).toHaveLength(1);
    expect(result).toBe(child);
  });

  it('should destroy tracked children on destroy', () => {
    const comp = new BaseComponent();
    const child1 = { destroy: jest.fn() };
    const child2 = { destroy: jest.fn() };
    comp.addChild(child1);
    comp.addChild(child2);
    comp.destroy();
    expect(child1.destroy).toHaveBeenCalledTimes(1);
    expect(child2.destroy).toHaveBeenCalledTimes(1);
  });

  it('should handle children without destroy gracefully', () => {
    const comp = new BaseComponent();
    const child = { value: 42 };
    comp.addChild(child);
    expect(() => comp.destroy()).not.toThrow();
  });

  it('should create elements with _el()', () => {
    const comp = new BaseComponent();
    const div = comp._el('div', { className: 'test' }, 'Hello');
    expect(div).toBeInstanceOf(HTMLElement);
    expect(div.className).toBe('test');
    expect(div.textContent).toBe('Hello');
  });

  it('should set dataset via _el()', () => {
    const comp = new BaseComponent();
    const div = comp._el('div', { dataset: { id: '5' } });
    expect(div.dataset.id).toBe('5');
  });

  it('should attach event handlers via _el() onXxx', () => {
    const comp = new BaseComponent();
    const fn = jest.fn();
    const btn = comp._el('button', { onClick: fn });
    btn.click();
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('should remove root from DOM on destroy', () => {
    const comp = new BaseComponent();
    const container = document.createElement('div');
    const child = document.createElement('span');
    comp._root = child;
    container.appendChild(child);
    comp.destroy();
    expect(container.children.length).toBe(0);
  });
});
