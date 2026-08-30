import { jest } from '@jest/globals';
import { BaseView } from '@/core/BaseView';

describe('BaseView', () => {
  let container;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    container.remove();
  });

  describe('constructor', () => {
    it('should initialize with default props', () => {
      const view = new BaseView();
      expect(view.props).toEqual({});
      expect(view.element).toBeNull();
      expect(view.children).toHaveLength(0);
      expect(view.disposers).toHaveLength(0);
    });

    it('should store provided props', () => {
      const view = new BaseView({ name: 'test', count: 5 });
      expect(view.props.name).toBe('test');
      expect(view.props.count).toBe(5);
    });
  });

  describe('template', () => {
    it('should return a default div', () => {
      const view = new BaseView();
      expect(view.template()).toBe('<div></div>');
    });

    it('should be overridable by subclass', () => {
      class Custom extends BaseView {
        template() { return '<span class="custom">hello</span>'; }
      }
      const view = new Custom();
      expect(view.template()).toContain('custom');
    });
  });

  describe('render', () => {
    it('should create an element from the template', () => {
      const view = new BaseView();
      const el = view.render();
      expect(el).toBeInstanceOf(HTMLElement);
      expect(el.tagName).toBe('DIV');
      expect(view.element).toBe(el);
    });

    it('should return the rendered element', () => {
      class Custom extends BaseView {
        template() { return '<p>paragraph</p>'; }
      }
      const view = new Custom();
      const el = view.render();
      expect(el.tagName).toBe('P');
      expect(el.textContent).toBe('paragraph');
    });

    it('should call mountChildren during render', () => {
      const mountChildrenSpy = jest.fn();
      class Custom extends BaseView {
        mountChildren() { mountChildrenSpy(); }
      }
      const view = new Custom();
      view.render();
      expect(mountChildrenSpy).toHaveBeenCalledTimes(1);
    });

    it('should call bindEvents during render', () => {
      const bindEventsSpy = jest.fn();
      class Custom extends BaseView {
        bindEvents() { bindEventsSpy(); }
      }
      const view = new Custom();
      view.render();
      expect(bindEventsSpy).toHaveBeenCalledTimes(1);
    });

    it('should call mountChildren before bindEvents', () => {
      const order = [];
      class Custom extends BaseView {
        mountChildren() { order.push('mount'); }
        bindEvents() { order.push('bind'); }
      }
      const view = new Custom();
      view.render();
      expect(order).toEqual(['mount', 'bind']);
    });
  });

  describe('autoDispose', () => {
    it('should register a cleanup callback', () => {
      const view = new BaseView();
      const fn = jest.fn();
      view.autoDispose(fn);
      expect(view.disposers).toHaveLength(1);
      expect(view.disposers[0]).toBe(fn);
    });

    it('should run all disposers on destroy', () => {
      const view = new BaseView();
      const fn1 = jest.fn();
      const fn2 = jest.fn();
      view.autoDispose(fn1);
      view.autoDispose(fn2);
      view.destroy();
      expect(fn1).toHaveBeenCalledTimes(1);
      expect(fn2).toHaveBeenCalledTimes(1);
    });
  });

  describe('$ and $$', () => {
    it('should query within this.element', () => {
      class Custom extends BaseView {
        template() {
          return '<div><span class="a">one</span><span class="b">two</span></div>';
        }
      }
      const view = new Custom();
      view.render();

      const single = view.$('.a');
      expect(single).toBeInstanceOf(HTMLElement);
      expect(single.textContent).toBe('one');

      const all = view.$$('span');
      expect(all).toHaveLength(2);
    });

    it('should return null for nonexistent selector', () => {
      const view = new BaseView();
      view.render();
      expect(view.$('.nonexistent')).toBeNull();
    });

    it('should return empty array for nonexistent selector', () => {
      const view = new BaseView();
      view.render();
      expect(view.$$('.nonexistent')).toEqual([]);
    });

    it('should return null if element is not yet rendered', () => {
      const view = new BaseView();
      expect(view.$('div')).toBeNull();
    });
  });

  describe('children', () => {
    it('should track child instances', () => {
      const parent = new BaseView();
      const child1 = new BaseView();
      const child2 = new BaseView();
      parent.children.push(child1, child2);
      expect(parent.children).toHaveLength(2);
    });

    it('should destroy children recursively', () => {
      const parent = new BaseView();
      const child = new BaseView();
      const grandchild = new BaseView();

      child.children.push(grandchild);
      parent.children.push(child);
      parent.render();

      const childDestroySpy = jest.spyOn(child, 'destroy');
      const grandchildDestroySpy = jest.spyOn(grandchild, 'destroy');

      parent.destroy();

      expect(childDestroySpy).toHaveBeenCalledTimes(1);
      expect(grandchildDestroySpy).toHaveBeenCalledTimes(1);
    });
  });

  describe('destroy', () => {
    it('should remove element from DOM', () => {
      const view = new BaseView();
      view.render();
      container.appendChild(view.element);
      expect(container.children.length).toBe(1);

      view.destroy();
      expect(container.children.length).toBe(0);
    });

    it('should set element to null', () => {
      const view = new BaseView();
      view.render();
      container.appendChild(view.element);
      view.destroy();
      expect(view.element).toBeNull();
    });

    it('should clear children and disposers arrays', () => {
      const view = new BaseView();
      const child = new BaseView();
      view.children.push(child);
      view.autoDispose(jest.fn());

      view.render();
      container.appendChild(view.element);
      view.destroy();

      expect(view.children).toHaveLength(0);
      expect(view.disposers).toHaveLength(0);
    });

    it('should not throw if element has no parent', () => {
      const view = new BaseView();
      view.render();
      expect(() => view.destroy()).not.toThrow();
    });

    it('should not throw if element is null', () => {
      const view = new BaseView();
      expect(() => view.destroy()).not.toThrow();
    });
  });

  describe('escapeHtml', () => {
    it('should escape HTML characters', () => {
      expect(BaseView.escapeHtml('<script>alert("xss")</script>')).toBe(
        '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;'
      );
    });

    it('should return empty string for non-string input', () => {
      expect(BaseView.escapeHtml(123)).toBe('');
      expect(BaseView.escapeHtml(null)).toBe('');
    });
  });

  describe('subclass integration', () => {
    it('should support full lifecycle in a subclass', () => {
      const mountSpy = jest.fn();
      const bindSpy = jest.fn();
      const disposeSpy = jest.fn();

      class Card extends BaseView {
        constructor(props) {
          super(props);
        }
        template() {
          return `<article class="card"><h2>${this.props.title}</h2><p>${this.props.body}</p></article>`;
        }
        mountChildren() { mountSpy(); }
        bindEvents() {
          bindSpy();
          this.element.addEventListener('click', () => {});
          this.autoDispose(disposeSpy);
        }
      }

      const card = new Card({ title: 'Hello', body: 'World' });
      container.appendChild(card.render());

      expect(mountSpy).toHaveBeenCalled();
      expect(bindSpy).toHaveBeenCalled();
      expect(container.querySelector('.card')).toBeInstanceOf(HTMLElement);
      expect(container.querySelector('h2').textContent).toBe('Hello');

      card.destroy();
      expect(container.children.length).toBe(0);
      expect(disposeSpy).toHaveBeenCalled();
    });

    it('should support child composition', () => {
      class Label extends BaseView {
        template() { return `<span class="label">${this.props.text}</span>`; }
      }

      class Form extends BaseView {
        template() {
          return `<div class="form"><div class="form-field"></div></div>`;
        }
        mountChildren() {
          const field = this.$('.form-field');
          const label = new Label({ text: 'Username' });
          field.appendChild(label.render());
          this.children.push(label);
        }
      }

      const form = new Form();
      container.appendChild(form.render());

      expect(container.querySelector('.label').textContent).toBe('Username');

      form.destroy();
      expect(container.children.length).toBe(0);
    });
  });
});
