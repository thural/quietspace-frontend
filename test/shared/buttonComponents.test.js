import { jest } from '@jest/globals';
import { GradientButtonView } from '@/modules/ui/components/buttons/GradientButton';
import { OutlineButtonView } from '@/modules/ui/components/buttons/OutlineButton';
import { DarkButtonView } from '@/modules/ui/components/buttons/DarkButton';
import { LightButtonView } from '@/modules/ui/components/buttons/LightButton';
import { CustomButtonView } from '@/modules/ui/components/buttons/CustomButton';

describe('Button Components (BaseView classes)', () => {
  let container;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    container.remove();
  });

  describe('GradientButtonView', () => {
    it('should render a button with text', () => {
      const view = new GradientButtonView({ name: 'Submit' });
      container.appendChild(view.render());
      expect(container.querySelector('button').textContent).toBe('Submit');
    });

    it('should apply gradient background', () => {
      const view = new GradientButtonView({ from: 'red', to: 'blue', deg: 45 });
      container.appendChild(view.render());
      expect(container.querySelector('button').style.background).toContain('linear-gradient');
    });

    it('should call onClick on click', () => {
      const onClick = jest.fn();
      const view = new GradientButtonView({ onClick });
      container.appendChild(view.render());
      container.querySelector('button').click();
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('should destroy cleanly', () => {
      const view = new GradientButtonView();
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('OutlineButtonView', () => {
    it('should render a button with text', () => {
      const view = new OutlineButtonView({ name: 'Cancel' });
      container.appendChild(view.render());
      expect(container.querySelector('button').textContent).toBe('Cancel');
    });

    it('should have transparent background', () => {
      const view = new OutlineButtonView();
      container.appendChild(view.render());
      expect(container.querySelector('button').style.background).toBe('transparent');
    });

    it('should call onClick on click', () => {
      const onClick = jest.fn();
      const view = new OutlineButtonView({ onClick });
      container.appendChild(view.render());
      container.querySelector('button').click();
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('should destroy cleanly', () => {
      const view = new OutlineButtonView();
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('DarkButtonView', () => {
    it('should render a button with text', () => {
      const view = new DarkButtonView({ name: 'Delete' });
      container.appendChild(view.render());
      expect(container.querySelector('button').textContent).toBe('Delete');
    });

    it('should have dark background', () => {
      const view = new DarkButtonView();
      container.appendChild(view.render());
      expect(container.querySelector('button').style.backgroundColor).toContain('0');
    });

    it('should call handleClick on click', () => {
      const handleClick = jest.fn();
      const view = new DarkButtonView({ handleClick });
      container.appendChild(view.render());
      container.querySelector('button').click();
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('should destroy cleanly', () => {
      const view = new DarkButtonView();
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('LightButtonView', () => {
    it('should render a button with text', () => {
      const view = new LightButtonView({ name: 'Cancel' });
      container.appendChild(view.render());
      expect(container.querySelector('button').textContent).toBe('Cancel');
    });

    it('should have transparent background', () => {
      const view = new LightButtonView();
      container.appendChild(view.render());
      expect(container.querySelector('button').style.background).toBe('transparent');
    });

    it('should call handleClick on click', () => {
      const handleClick = jest.fn();
      const view = new LightButtonView({ handleClick });
      container.appendChild(view.render());
      container.querySelector('button').click();
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('should destroy cleanly', () => {
      const view = new LightButtonView();
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('CustomButtonView', () => {
    it('should render a button with label', () => {
      const view = new CustomButtonView({ label: 'Submit' });
      container.appendChild(view.render());
      expect(container.querySelector('button').textContent).toBe('Submit');
    });

    it('should apply className', () => {
      const view = new CustomButtonView({ label: 'OK', className: 'btn-primary' });
      container.appendChild(view.render());
      expect(container.querySelector('button').className).toBe('btn-primary');
    });

    it('should set disabled state', () => {
      const view = new CustomButtonView({ label: 'OK', disabled: true });
      container.appendChild(view.render());
      expect(container.querySelector('button').disabled).toBe(true);
    });

    it('should set button type', () => {
      const view = new CustomButtonView({ label: 'OK', type: 'submit' });
      container.appendChild(view.render());
      expect(container.querySelector('button').type).toBe('submit');
    });

    it('should call onClick on click', () => {
      const onClick = jest.fn();
      const view = new CustomButtonView({ onClick });
      container.appendChild(view.render());
      container.querySelector('button').click();
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('should destroy cleanly', () => {
      const view = new CustomButtonView();
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });
});
