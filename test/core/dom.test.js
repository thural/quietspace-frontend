import { jest } from '@jest/globals';
import { el, template, appendChildren, clearChildren, delegatedElement } from '@/core/dom';

describe('dom utilities', () => {
  describe('el', () => {
    it('should create an element with the given tag', () => {
      const div = el('div');
      expect(div).toBeInstanceOf(HTMLElement);
      expect(div.tagName).toBe('DIV');
    });

    it('should set className', () => {
      const div = el('div', { className: 'test-class' });
      expect(div.className).toBe('test-class');
    });

    it('should set dataset attributes', () => {
      const div = el('div', { dataset: { action: 'click', id: '123' } });
      expect(div.dataset.action).toBe('click');
      expect(div.dataset.id).toBe('123');
    });

    it('should set regular attributes', () => {
      const input = el('input', { type: 'text', placeholder: 'Enter...' });
      expect(input.getAttribute('type')).toBe('text');
      expect(input.getAttribute('placeholder')).toBe('Enter...');
    });

    it('should append string children as text nodes', () => {
      const div = el('div', {}, 'Hello', ' ', 'World');
      expect(div.textContent).toBe('Hello World');
    });

    it('should append HTMLElement children', () => {
      const child = el('span', {}, 'child');
      const parent = el('div', {}, child);
      expect(parent.children.length).toBe(1);
      expect(parent.children[0]).toBe(child);
    });

    it('should handle mixed children', () => {
      const child = el('span', {}, 'x');
      const div = el('div', {}, 'text', child, 'more text');
      expect(div.childNodes.length).toBe(3);
    });

    it('should attach event handlers via onXxx', () => {
      const fn = jest.fn();
      const btn = el('button', { onClick: fn });
      btn.click();
      expect(fn).toHaveBeenCalledTimes(1);
    });

    it('should apply style object', () => {
      const div = el('div', { style: { color: 'red', fontSize: '14px' } });
      expect(div.style.color).toBe('red');
      expect(div.style.fontSize).toBe('14px');
    });

    it('should handle empty attrs', () => {
      const div = el('div');
      expect(div.childNodes.length).toBe(0);
    });
  });

  describe('appendChildren', () => {
    it('should append multiple children to a parent', () => {
      const parent = document.createElement('div');
      const c1 = el('span', {}, 'a');
      const c2 = el('span', {}, 'b');
      appendChildren(parent, c1, c2);
      expect(parent.children.length).toBe(2);
    });

    it('should skip non-HTMLElement children', () => {
      const parent = document.createElement('div');
      appendChildren(parent, null, undefined, 42, el('span', {}, 'ok'));
      expect(parent.children.length).toBe(1);
    });

    it('should handle flat array of children', () => {
      const parent = document.createElement('div');
      const children = [el('span'), el('span'), el('span')];
      appendChildren(parent, ...children);
      expect(parent.children.length).toBe(3);
    });
  });

  describe('clearChildren', () => {
    it('should remove all children from an element', () => {
      const parent = document.createElement('div');
      parent.appendChild(el('span'));
      parent.appendChild(el('span'));
      parent.appendChild(el('span'));
      clearChildren(parent);
      expect(parent.children.length).toBe(0);
    });

    it('should do nothing on empty element', () => {
      const parent = document.createElement('div');
      clearChildren(parent);
      expect(parent.children.length).toBe(0);
    });
  });

  describe('delegatedElement', () => {
    it('should create an element and return attach/detach', () => {
      const { element, attach, detach } = delegatedElement('div', { className: 'test' });
      expect(element).toBeInstanceOf(HTMLElement);
      expect(element.className).toBe('test');
      expect(typeof attach).toBe('function');
      expect(typeof detach).toBe('function');
    });

    it('should dispatch click to correct action handler', () => {
      const likeFn = jest.fn();
      const dislikeFn = jest.fn();
      const { element, attach } = delegatedElement('div', {}, {
        like: likeFn,
        dislike: dislikeFn
      });
      const parent = document.createElement('div');
      attach(parent);

      const child = document.createElement('span');
      child.dataset.action = 'like';
      element.appendChild(child);
      child.click();

      expect(likeFn).toHaveBeenCalledTimes(1);
      expect(dislikeFn).not.toHaveBeenCalled();
    });

    it('should not fire for clicks without data-action', () => {
      const fn = jest.fn();
      const { element, attach } = delegatedElement('div', {}, { test: fn });
      const parent = document.createElement('div');
      attach(parent);
      element.click();
      expect(fn).not.toHaveBeenCalled();
    });

    it('should remove listener on detach', () => {
      const fn = jest.fn();
      const { element, attach, detach } = delegatedElement('div', {}, { test: fn });
      const parent = document.createElement('div');
      attach(parent);
      detach();
      expect(fn).not.toHaveBeenCalled();
    });

    it('should bubble from nested child with data-action', () => {
      const fn = jest.fn();
      const { element, attach } = delegatedElement('div', {}, { test: fn });
      const parent = document.createElement('div');
      attach(parent);

      const outer = document.createElement('div');
      const inner = document.createElement('span');
      inner.dataset.action = 'test';
      outer.appendChild(inner);
      element.appendChild(outer);
      inner.click();

      expect(fn).toHaveBeenCalledTimes(1);
    });
  });

  describe('template', () => {
    it('should return null for non-existent template', () => {
      const result = template('nonexistent');
      expect(result).toBeNull();
    });
  });
});
