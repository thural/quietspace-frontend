import { jest } from '@jest/globals';
import { LoaderStyledView } from '@/modules/ui/components/LoaderStyled';
import { DefaultContainerView } from '@/modules/ui/components/DefaultContainer';
import { FlexStyledView } from '@/modules/ui/components/FlexStyled';
import { NavStyledView } from '@/modules/ui/components/NavStyled';
import { FormStyledView } from '@/modules/ui/components/FormStyled';
import { InputBoxStyledView } from '@/modules/ui/components/InputBoxStyled';
import { BoxStyledView } from '@/modules/ui/components/BoxStyled';

describe('Styled Primitives (BaseView classes)', () => {
  let container;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    container.remove();
  });

  describe('LoaderStyledView', () => {
    it('should render a loader with spinner', () => {
      const view = new LoaderStyledView();
      container.appendChild(view.render());
      expect(container.querySelector('.loader')).toBeInstanceOf(HTMLElement);
      expect(container.querySelector('.loader__spinner')).toBeInstanceOf(HTMLElement);
    });

    it('should apply size and color to spinner', () => {
      const view = new LoaderStyledView({ color: 'red', size: 50 });
      container.appendChild(view.render());
      const spinner = container.querySelector('.loader__spinner');
      expect(spinner.style.width).toBe('50px');
      expect(spinner.style.height).toBe('50px');
      expect(spinner.style.borderTopColor).toBe('red');
    });

    it('should use defaults when no props', () => {
      const view = new LoaderStyledView();
      container.appendChild(view.render());
      const spinner = container.querySelector('.loader__spinner');
      expect(spinner.style.width).toBe('30px');
      expect(spinner.style.borderTopColor).toBe('gray');
    });

    it('should destroy cleanly', () => {
      const view = new LoaderStyledView();
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('DefaultContainerView', () => {
    it('should render with default-container class', () => {
      const view = new DefaultContainerView();
      container.appendChild(view.render());
      expect(container.querySelector('.default-container')).toBeInstanceOf(HTMLElement);
    });

    it('should append children', () => {
      const child = document.createElement('span');
      child.textContent = 'hello';
      const view = new DefaultContainerView({ children: [child] });
      container.appendChild(view.render());
      expect(container.querySelector('.default-container span').textContent).toBe('hello');
    });

    it('should apply custom size', () => {
      const view = new DefaultContainerView({ size: '800px' });
      container.appendChild(view.render());
      expect(container.querySelector('.default-container').style.maxWidth).toBe('800px');
    });

    it('should not override default size', () => {
      const view = new DefaultContainerView({ size: '600px' });
      container.appendChild(view.render());
      expect(container.querySelector('.default-container').style.maxWidth).toBe('');
    });
  });

  describe('FlexStyledView', () => {
    it('should render with display:flex', () => {
      const view = new FlexStyledView();
      container.appendChild(view.render());
      expect(container.firstChild.style.display).toBe('flex');
    });

    it('should apply className', () => {
      const view = new FlexStyledView({ className: 'my-flex' });
      container.appendChild(view.render());
      expect(container.firstChild.className).toBe('my-flex');
    });

    it('should merge custom styles', () => {
      const view = new FlexStyledView({ styles: { gap: '10px', padding: '5px' } });
      container.appendChild(view.render());
      expect(container.firstChild.style.gap).toBe('10px');
      expect(container.firstChild.style.padding).toBe('5px');
    });

    it('should append children', () => {
      const child = document.createElement('p');
      const view = new FlexStyledView({ children: [child] });
      container.appendChild(view.render());
      expect(container.firstChild.children.length).toBe(1);
    });
  });

  describe('NavStyledView', () => {
    it('should render a nav element', () => {
      const view = new NavStyledView();
      container.appendChild(view.render());
      expect(container.querySelector('nav')).toBeInstanceOf(HTMLElement);
    });

    it('should apply className', () => {
      const view = new NavStyledView({ className: 'main-nav' });
      container.appendChild(view.render());
      expect(container.querySelector('nav').className).toBe('main-nav');
    });

    it('should append children', () => {
      const child = document.createElement('a');
      const view = new NavStyledView({ children: [child] });
      container.appendChild(view.render());
      expect(container.querySelector('nav').children.length).toBe(1);
    });
  });

  describe('FormStyledView', () => {
    it('should render a form element', () => {
      const view = new FormStyledView();
      container.appendChild(view.render());
      expect(container.querySelector('form')).toBeInstanceOf(HTMLElement);
    });

    it('should apply flex column styles', () => {
      const view = new FormStyledView();
      container.appendChild(view.render());
      const form = container.querySelector('form');
      expect(form.style.display).toBe('flex');
      expect(form.style.flexDirection).toBe('column');
    });

    it('should call onSubmit on form submit', () => {
      const onSubmit = jest.fn();
      const view = new FormStyledView({ onSubmit });
      container.appendChild(view.render());
      container.querySelector('form').dispatchEvent(new Event('submit', { cancelable: true }));
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });

    it('should prevent default on submit', () => {
      const event = new Event('submit', { cancelable: true });
      const preventSpy = jest.spyOn(event, 'preventDefault');
      const view = new FormStyledView({ onSubmit: () => {} });
      container.appendChild(view.render());
      container.querySelector('form').dispatchEvent(event);
      expect(preventSpy).toHaveBeenCalled();
    });

    it('should append children', () => {
      const child = document.createElement('input');
      const view = new FormStyledView({ children: [child] });
      container.appendChild(view.render());
      expect(container.querySelector('form').children.length).toBe(1);
    });
  });

  describe('InputBoxStyledView', () => {
    it('should render with flex column layout', () => {
      const view = new InputBoxStyledView();
      container.appendChild(view.render());
      const el = container.firstChild;
      expect(el.style.display).toBe('flex');
      expect(el.style.flexDirection).toBe('column');
      expect(el.style.gap).toBe('0.5rem');
    });

    it('should append children', () => {
      const child = document.createElement('input');
      const view = new InputBoxStyledView({ children: [child] });
      container.appendChild(view.render());
      expect(container.firstChild.children.length).toBe(1);
    });
  });

  describe('BoxStyledView', () => {
    it('should render a div', () => {
      const view = new BoxStyledView();
      container.appendChild(view.render());
      expect(container.firstChild.tagName).toBe('DIV');
    });

    it('should apply className', () => {
      const view = new BoxStyledView({ className: 'box' });
      container.appendChild(view.render());
      expect(container.firstChild.className).toBe('box');
    });

    it('should apply styles', () => {
      const view = new BoxStyledView({ styles: { color: 'blue', margin: '10px' } });
      container.appendChild(view.render());
      expect(container.firstChild.style.color).toBe('blue');
      expect(container.firstChild.style.margin).toBe('10px');
    });

    it('should append children', () => {
      const child = document.createElement('span');
      const view = new BoxStyledView({ children: [child] });
      container.appendChild(view.render());
      expect(container.firstChild.children.length).toBe(1);
    });
  });
});
