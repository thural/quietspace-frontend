import { describe, it, expect, jest, beforeEach, afterEach } from '@jest/globals';

jest.unstable_mockModule('@/core/EventBus', () => ({
  on: jest.fn(() => jest.fn()),
  EVENT: { THEME_CHANGE: 'app:theme:change' },
}));

const { BaseView } = await import('@/core/BaseView.js');

describe('BaseView delegate method', () => {
  let view;

  beforeEach(() => {
    view = new BaseView();
    view.element = document.createElement('div');
  });

  afterEach(() => {
    view.destroy();
  });

  it('attaches a single delegated listener to the element', () => {
    const actionMap = { test: jest.fn() };
    view.delegate(actionMap);
    
    expect(view.disposers.length).toBe(1);
  });

  it('dispatches to correct handler based on data-action', () => {
    const likeHandler = jest.fn();
    const deleteHandler = jest.fn();
    
    view.delegate({ like: likeHandler, delete: deleteHandler });
    
    const likeBtn = document.createElement('div');
    likeBtn.dataset.action = 'like';
    view.element.appendChild(likeBtn);
    
    const deleteBtn = document.createElement('div');
    deleteBtn.dataset.action = 'delete';
    view.element.appendChild(deleteBtn);
    
    likeBtn.click();
    expect(likeHandler).toHaveBeenCalledTimes(1);
    
    deleteBtn.click();
    expect(deleteHandler).toHaveBeenCalledTimes(1);
  });

  it('does not trigger handler for unmatched actions', () => {
    const handler = jest.fn();
    view.delegate({ test: handler });
    
    const otherBtn = document.createElement('div');
    otherBtn.dataset.action = 'other';
    view.element.appendChild(otherBtn);
    
    otherBtn.click();
    expect(handler).not.toHaveBeenCalled();
  });

  it('supports custom event types', () => {
    const handler = jest.fn();
    view.delegate({ test: handler }, 'mouseover');
    
    const btn = document.createElement('div');
    btn.dataset.action = 'test';
    view.element.appendChild(btn);
    
    const event = new MouseEvent('mouseover', { bubbles: true });
    btn.dispatchEvent(event);
    
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it('cleans up listener on destroy', () => {
    const handler = jest.fn();
    view.delegate({ test: handler });
    
    view.destroy();
    
    const btn = document.createElement('div');
    btn.dataset.action = 'test';
    view.element?.appendChild(btn);
    
    btn.click();
    expect(handler).not.toHaveBeenCalled();
  });
});

describe('BaseView autoDispose for raw addEventListener', () => {
  it('removes listener on destroy when registered via autoDispose', () => {
    const view = new BaseView();
    view.element = document.createElement('div');
    const handler = jest.fn();
    view.element.addEventListener('click', handler);
    view.autoDispose(() => view.element.removeEventListener('click', handler));

    view.element.click();
    expect(handler).toHaveBeenCalledTimes(1);

    const el = view.element;
    view.destroy();
    el.click();
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it('runs all disposers in order on destroy', () => {
    const view = new BaseView();
    view.element = document.createElement('div');
    const order = [];
    view.autoDispose(() => order.push('first'));
    view.autoDispose(() => order.push('second'));

    view.destroy();
    expect(order).toEqual(['first', 'second']);
  });

  it('clears children recursively on destroy', () => {
    const parent = new BaseView();
    parent.element = document.createElement('div');
    const child = new BaseView();
    child.element = document.createElement('span');
    parent.children.push(child);
    parent.autoDispose(() => {});

    parent.destroy();
    expect(parent.children).toEqual([]);
    expect(parent.element).toBeNull();
    expect(parent.disposers).toEqual([]);
  });
});
