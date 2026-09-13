import { jest } from '@jest/globals';
import { ClickableView } from '@/modules/ui/components/Clickable';
import { ConditionalView } from '@/modules/ui/components/Conditional';
import { TypographyView } from '@/modules/ui/components/Typography';
import { CloseButtonStyledView } from '@/modules/ui/components/CloseButtonStyled';
import { PrivateBlockView } from '@/modules/ui/components/PrivateBlock';
import { FullLoadingOverlayView } from '@/modules/ui/components/FullLoadingOverlay';

describe('UI Primitives (BaseView classes)', () => {
  let container;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    container.remove();
  });

  describe('ClickableView', () => {
    it('should render a div with clickable class', () => {
      const view = new ClickableView();
      container.appendChild(view.render());
      expect(container.querySelector('.clickable')).toBeInstanceOf(HTMLElement);
    });

    it('should render text content', () => {
      const view = new ClickableView({ text: 'Click me' });
      container.appendChild(view.render());
      expect(container.querySelector('p').textContent).toBe('Click me');
    });

    it('should append children', () => {
      const child = document.createElement('span');
      const view = new ClickableView({ children: [child] });
      container.appendChild(view.render());
      expect(container.querySelector('.clickable').children.length).toBe(1);
    });

    it('should call handleClick on click', () => {
      const onClick = jest.fn();
      const view = new ClickableView({ handleClick: onClick });
      container.appendChild(view.render());
      container.querySelector('.clickable').click();
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('should apply custom className', () => {
      const view = new ClickableView({ className: 'custom' });
      container.appendChild(view.render());
      expect(container.querySelector('.clickable').className).toContain('custom');
    });

    it('should destroy cleanly', () => {
      const view = new ClickableView();
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('ConditionalView', () => {
    it('should render children when isEnabled is true', () => {
      const child = document.createElement('span');
      child.textContent = 'visible';
      const view = new ConditionalView({ isEnabled: true, children: [child] });
      container.appendChild(view.render());
      expect(container.querySelector('span').textContent).toBe('visible');
    });

    it('should not render content when isEnabled is false', () => {
      const child = document.createElement('span');
      const view = new ConditionalView({ isEnabled: false, children: [child] });
      container.appendChild(view.render());
      expect(container.querySelector('span')?.textContent).toBe('');
    });

    it('should handle empty children', () => {
      const view = new ConditionalView({ isEnabled: true, children: [] });
      container.appendChild(view.render());
      expect(container.children.length).toBe(1);
    });

    it('should destroy cleanly', () => {
      const view = new ConditionalView({ isEnabled: true, children: [document.createElement('span')] });
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('TypographyView', () => {
    it('should render a paragraph by default', () => {
      const view = new TypographyView({ textContent: 'Hello' });
      container.appendChild(view.render());
      expect(container.querySelector('p').textContent).toBe('Hello');
    });

    it('should render heading when type is h1-h6', () => {
      const view = new TypographyView({ type: 'h1', textContent: 'Title' });
      container.appendChild(view.render());
      expect(container.querySelector('h1')).toBeInstanceOf(HTMLElement);
      expect(container.querySelector('h1').textContent).toBe('Title');
    });

    it('should apply className', () => {
      const view = new TypographyView({ className: 'title', textContent: 'X' });
      container.appendChild(view.render());
      expect(container.querySelector('p').className).toBe('title');
    });

    it('should apply heading font size', () => {
      const view = new TypographyView({ type: 'h2', textContent: 'X' });
      container.appendChild(view.render());
      expect(container.querySelector('h2').style.fontSize).toBe('1.75rem');
    });

    it('should destroy cleanly', () => {
      const view = new TypographyView({ textContent: 'X' });
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('CloseButtonStyledView', () => {
    it('should render a close button', () => {
      const view = new CloseButtonStyledView();
      container.appendChild(view.render());
      expect(container.querySelector('.close-button')).toBeInstanceOf(HTMLElement);
      expect(container.querySelector('.close-button').textContent).toBe('x');
    });

    it('should call handleToggle on click', () => {
      const onToggle = jest.fn();
      const view = new CloseButtonStyledView({ handleToggle: onToggle });
      container.appendChild(view.render());
      container.querySelector('.close-button').click();
      expect(onToggle).toHaveBeenCalledTimes(1);
    });

    it('should destroy cleanly', () => {
      const view = new CloseButtonStyledView();
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('PrivateBlockView', () => {
    it('should render private block with lock icon', () => {
      const view = new PrivateBlockView();
      container.appendChild(view.render());
      expect(container.querySelector('.private-block')).toBeInstanceOf(HTMLElement);
      expect(container.querySelector('svg')).not.toBeNull();
    });

    it('should display custom message', () => {
      const view = new PrivateBlockView({ message: 'Access denied' });
      container.appendChild(view.render());
      expect(container.querySelector('.private-block__message').textContent).toBe('Access denied');
    });

    it('should use default message', () => {
      const view = new PrivateBlockView();
      container.appendChild(view.render());
      expect(container.querySelector('.private-block__message').textContent).toBe('private content');
    });

    it('should destroy cleanly', () => {
      const view = new PrivateBlockView();
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('FullLoadingOverlayView', () => {
    it('should render overlay with spinner when visible', () => {
      const view = new FullLoadingOverlayView({ visible: true });
      container.appendChild(view.render());
      expect(container.querySelector('.full-loading-overlay')).toBeInstanceOf(HTMLElement);
      expect(container.querySelector('.full-loading-overlay__spinner')).toBeInstanceOf(HTMLElement);
    });

    it('should not render content when not visible', () => {
      const view = new FullLoadingOverlayView({ visible: false });
      container.appendChild(view.render());
      expect(container.querySelector('.full-loading-overlay')).toBeNull();
    });

    it('should destroy cleanly', () => {
      const view = new FullLoadingOverlayView({ visible: true });
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });
});
