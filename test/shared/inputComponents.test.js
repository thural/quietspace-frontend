import { jest } from '@jest/globals';
import { TextInputStyledView } from '@/modules/ui/components/TextInputStyled';
import { TextAreaStyledView } from '@/modules/ui/components/TextAreaStyled';
import { PassInputView } from '@/modules/ui/components/PassInput';
import { SwitchStyledView } from '@/modules/ui/components/SwitchStyled';
import { CheckBoxView } from '@/modules/ui/components/CheckBox';

describe('Input Components (BaseView classes)', () => {
  let container;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    container.remove();
  });

  describe('TextInputStyledView', () => {
    it('should render an input element', () => {
      const view = new TextInputStyledView();
      container.appendChild(view.render());
      expect(container.querySelector('input')).toBeInstanceOf(HTMLElement);
      expect(container.querySelector('input').type).toBe('text');
    });

    it('should set name and placeholder', () => {
      const view = new TextInputStyledView({ name: 'email', placeholder: 'Enter email' });
      container.appendChild(view.render());
      const input = container.querySelector('input');
      expect(input.name).toBe('email');
      expect(input.placeholder).toBe('Enter email');
    });

    it('should use name as placeholder when no placeholder', () => {
      const view = new TextInputStyledView({ name: 'username' });
      container.appendChild(view.render());
      expect(container.querySelector('input').placeholder).toBe('username');
    });

    it('should set value', () => {
      const view = new TextInputStyledView({ value: 'hello' });
      container.appendChild(view.render());
      expect(container.querySelector('input').value).toBe('hello');
    });

    it('should call handleChange on change', () => {
      const onChange = jest.fn();
      const view = new TextInputStyledView({ handleChange: onChange });
      container.appendChild(view.render());
      container.querySelector('input').dispatchEvent(new Event('change'));
      expect(onChange).toHaveBeenCalledTimes(1);
    });

    it('should set maxLength and minLength', () => {
      const view = new TextInputStyledView({ maxLength: '50', minLength: '3' });
      container.appendChild(view.render());
      const input = container.querySelector('input');
      expect(input.maxLength).toBe(50);
      expect(input.minLength).toBe(3);
    });

    it('should destroy cleanly', () => {
      const view = new TextInputStyledView();
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('TextAreaStyledView', () => {
    it('should render a textarea', () => {
      const view = new TextAreaStyledView();
      container.appendChild(view.render());
      expect(container.querySelector('textarea')).toBeInstanceOf(HTMLElement);
    });

    it('should set name and placeholder', () => {
      const view = new TextAreaStyledView({ name: 'bio', placeholder: 'About me' });
      container.appendChild(view.render());
      const ta = container.querySelector('textarea');
      expect(ta.name).toBe('bio');
      expect(ta.placeholder).toBe('About me');
    });

    it('should set value', () => {
      const view = new TextAreaStyledView({ value: 'text content' });
      container.appendChild(view.render());
      expect(container.querySelector('textarea').value).toBe('text content');
    });

    it('should call handleChange on change', () => {
      const onChange = jest.fn();
      const view = new TextAreaStyledView({ handleChange: onChange });
      container.appendChild(view.render());
      container.querySelector('textarea').dispatchEvent(new Event('change'));
      expect(onChange).toHaveBeenCalledTimes(1);
    });

    it('should destroy cleanly', () => {
      const view = new TextAreaStyledView();
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('PassInputView', () => {
    it('should render a password input', () => {
      const view = new PassInputView();
      container.appendChild(view.render());
      const input = container.querySelector('input');
      expect(input.type).toBe('password');
    });

    it('should set name and value', () => {
      const view = new PassInputView({ name: 'pass', value: 'secret' });
      container.appendChild(view.render());
      const input = container.querySelector('input');
      expect(input.name).toBe('pass');
      expect(input.value).toBe('secret');
    });

    it('should call handleChange on change', () => {
      const onChange = jest.fn();
      const view = new PassInputView({ handleChange: onChange });
      container.appendChild(view.render());
      container.querySelector('input').dispatchEvent(new Event('change'));
      expect(onChange).toHaveBeenCalledTimes(1);
    });

    it('should destroy cleanly', () => {
      const view = new PassInputView();
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('SwitchStyledView', () => {
    it('should render a label with checkbox and slider', () => {
      const view = new SwitchStyledView();
      container.appendChild(view.render());
      expect(container.querySelector('.switch')).toBeInstanceOf(HTMLElement);
      expect(container.querySelector('.switch__input')).toBeInstanceOf(HTMLElement);
      expect(container.querySelector('.switch__slider')).toBeInstanceOf(HTMLElement);
    });

    it('should set checked state', () => {
      const view = new SwitchStyledView({ checked: true });
      container.appendChild(view.render());
      expect(container.querySelector('.switch__input').checked).toBe(true);
    });

    it('should render label text', () => {
      const view = new SwitchStyledView({ label: 'Dark Mode' });
      container.appendChild(view.render());
      const spans = container.querySelectorAll('.switch > span');
      const labelSpan = spans[spans.length - 1];
      expect(labelSpan.textContent).toBe('Dark Mode');
    });

    it('should call handleChange on toggle', () => {
      const onChange = jest.fn();
      const view = new SwitchStyledView({ handleChange: onChange });
      container.appendChild(view.render());
      container.querySelector('.switch__input').dispatchEvent(new Event('change'));
      expect(onChange).toHaveBeenCalledTimes(1);
    });

    it('should destroy cleanly', () => {
      const view = new SwitchStyledView();
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('CheckBoxView', () => {
    it('should render a label with checkbox', () => {
      const view = new CheckBoxView();
      container.appendChild(view.render());
      expect(container.querySelector('.checkbox')).toBeInstanceOf(HTMLElement);
      expect(container.querySelector('input[type="checkbox"]')).toBeInstanceOf(HTMLElement);
    });

    it('should set checked state', () => {
      const view = new CheckBoxView({ checked: true });
      container.appendChild(view.render());
      expect(container.querySelector('input').checked).toBe(true);
    });

    it('should render label text', () => {
      const view = new CheckBoxView({ label: 'Accept terms' });
      container.appendChild(view.render());
      expect(container.querySelector('.checkbox span').textContent).toBe('Accept terms');
    });

    it('should call handleChange on change', () => {
      const onChange = jest.fn();
      const view = new CheckBoxView({ handleChange: onChange });
      container.appendChild(view.render());
      container.querySelector('input').dispatchEvent(new Event('change'));
      expect(onChange).toHaveBeenCalledTimes(1);
    });

    it('should not render label span when no label', () => {
      const view = new CheckBoxView();
      container.appendChild(view.render());
      expect(container.querySelector('.checkbox span')).toBeNull();
    });

    it('should destroy cleanly', () => {
      const view = new CheckBoxView();
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });
});
