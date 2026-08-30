import { jest } from '@jest/globals';
import { createDelegationTracker, createMultiDelegation } from '@/core/delegation';

describe('delegation', () => {
  describe('createDelegationTracker', () => {
    let container;

    beforeEach(() => {
      container = document.createElement('div');
      document.body.appendChild(container);
    });

    afterEach(() => {
      container.remove();
    });

    it('should return attach and detach functions', () => {
      const tracker = createDelegationTracker(container, {});
      expect(typeof tracker.attach).toBe('function');
      expect(typeof tracker.detach).toBe('function');
    });

    it('should dispatch click to correct action handler', () => {
      const likeFn = jest.fn();
      const tracker = createDelegationTracker(container, { like: likeFn });
      tracker.attach();

      const child = document.createElement('button');
      child.dataset.action = 'like';
      container.appendChild(child);
      child.click();

      expect(likeFn).toHaveBeenCalledTimes(1);
    });

    it('should pass event and target to handler', () => {
      const handler = jest.fn();
      const tracker = createDelegationTracker(container, { test: handler });
      tracker.attach();

      const child = document.createElement('span');
      child.dataset.action = 'test';
      container.appendChild(child);
      child.click();

      expect(handler).toHaveBeenCalledWith(expect.any(Event), child);
    });

    it('should not fire for clicks without data-action', () => {
      const fn = jest.fn();
      const tracker = createDelegationTracker(container, { test: fn });
      tracker.attach();

      const child = document.createElement('span');
      container.appendChild(child);
      child.click();

      expect(fn).not.toHaveBeenCalled();
    });

    it('should not fire for unknown actions', () => {
      const fn = jest.fn();
      const tracker = createDelegationTracker(container, { known: fn });
      tracker.attach();

      const child = document.createElement('span');
      child.dataset.action = 'unknown';
      container.appendChild(child);
      child.click();

      expect(fn).not.toHaveBeenCalled();
    });

    it('should bubble from nested child with data-action', () => {
      const fn = jest.fn();
      const tracker = createDelegationTracker(container, { test: fn });
      tracker.attach();

      const outer = document.createElement('div');
      const inner = document.createElement('span');
      inner.dataset.action = 'test';
      outer.appendChild(inner);
      container.appendChild(outer);
      inner.click();

      expect(fn).toHaveBeenCalledTimes(1);
    });

    it('should not fire after detach', () => {
      const fn = jest.fn();
      const tracker = createDelegationTracker(container, { test: fn });
      tracker.attach();
      tracker.detach();

      const child = document.createElement('span');
      child.dataset.action = 'test';
      container.appendChild(child);
      child.click();

      expect(fn).not.toHaveBeenCalled();
    });

    it('should not fire for clicks outside the container', () => {
      const fn = jest.fn();
      const tracker = createDelegationTracker(container, { test: fn });
      tracker.attach();

      const outside = document.createElement('span');
      outside.dataset.action = 'test';
      document.body.appendChild(outside);
      outside.click();

      expect(fn).not.toHaveBeenCalled();
      outside.remove();
    });

    it('should support custom event types', () => {
      const fn = jest.fn();
      const tracker = createDelegationTracker(container, { test: fn }, 'keydown');
      tracker.attach();

      const child = document.createElement('input');
      child.dataset.action = 'test';
      container.appendChild(child);
      child.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));

      expect(fn).toHaveBeenCalledTimes(1);
    });

    it('should dispatch to multiple action handlers', () => {
      const likeFn = jest.fn();
      const deleteFn = jest.fn();
      const tracker = createDelegationTracker(container, { like: likeFn, delete: deleteFn });
      tracker.attach();

      const likeBtn = document.createElement('button');
      likeBtn.dataset.action = 'like';
      container.appendChild(likeBtn);
      likeBtn.click();

      const deleteBtn = document.createElement('button');
      deleteBtn.dataset.action = 'delete';
      container.appendChild(deleteBtn);
      deleteBtn.click();

      expect(likeFn).toHaveBeenCalledTimes(1);
      expect(deleteFn).toHaveBeenCalledTimes(1);
    });
  });

  describe('createMultiDelegation', () => {
    let container;

    beforeEach(() => {
      container = document.createElement('div');
      document.body.appendChild(container);
    });

    afterEach(() => {
      container.remove();
    });

    it('should handle multiple event types', () => {
      const clickFn = jest.fn();
      const keydownFn = jest.fn();
      const multi = createMultiDelegation(container, {
        click: { test: clickFn },
        keydown: { submit: keydownFn },
      });
      multi.attach();

      const btn = document.createElement('button');
      btn.dataset.action = 'test';
      container.appendChild(btn);
      btn.click();

      const input = document.createElement('input');
      input.dataset.action = 'submit';
      container.appendChild(input);
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));

      expect(clickFn).toHaveBeenCalledTimes(1);
      expect(keydownFn).toHaveBeenCalledTimes(1);
    });

    it('should detach all event types', () => {
      const clickFn = jest.fn();
      const keydownFn = jest.fn();
      const multi = createMultiDelegation(container, {
        click: { test: clickFn },
        keydown: { submit: keydownFn },
      });
      multi.attach();
      multi.detach();

      const btn = document.createElement('button');
      btn.dataset.action = 'test';
      container.appendChild(btn);
      btn.click();

      expect(clickFn).not.toHaveBeenCalled();
    });
  });
});
