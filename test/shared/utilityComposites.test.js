import { jest } from '@jest/globals';
import { EmojiTextView } from '@/modules/ui/components/EmojiText';
import { PhotoDisplayView } from '@/modules/ui/components/PhotoDisplay';
import { EmojiInputView } from '@/modules/ui/components/EmojiInput';
import { CountdownTimerView } from '@/modules/ui/components/CountdownTimer';
import { CustomLinkView } from '@/modules/ui/components/routes/CustomLink';

describe('Utility Composite Components (BaseView classes)', () => {
  let container;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    container.remove();
  });

  describe('EmojiTextView', () => {
    it('should render text content', () => {
      const view = new EmojiTextView({ text: 'Hello world' });
      container.appendChild(view.render());
      expect(container.querySelector('.emoji-text').textContent).toBe('Hello world');
    });

    it('should handle empty text', () => {
      const view = new EmojiTextView();
      container.appendChild(view.render());
      expect(container.querySelector('.emoji-text').textContent).toBe('');
    });

    it('should preserve whitespace', () => {
      const view = new EmojiTextView({ text: 'line1\nline2' });
      container.appendChild(view.render());
      expect(container.querySelector('.emoji-text').style.whiteSpace).toBe('pre-wrap');
    });

    it('should destroy cleanly', () => {
      const view = new EmojiTextView({ text: 'Test' });
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('PhotoDisplayView', () => {
    it('should render photo from response', () => {
      const view = new PhotoDisplayView({
        photoResponse: { type: 'image/png', data: 'base64data', name: 'photo.png' },
      });
      container.appendChild(view.render());
      expect(container.querySelector('img')).not.toBeNull();
      expect(container.querySelector('img').src).toContain('data:image/png;base64,base64data');
    });

    it('should render fallback when no photo', () => {
      const view = new PhotoDisplayView({ photoResponse: null });
      container.appendChild(view.render());
      expect(container.querySelector('p').textContent).toBe('No photo available');
    });

    it('should render fallback when photo data is empty', () => {
      const view = new PhotoDisplayView({ photoResponse: { type: 'image/png', data: '' } });
      container.appendChild(view.render());
      expect(container.querySelector('p').textContent).toBe('No photo available');
    });

    it('should destroy cleanly', () => {
      const view = new PhotoDisplayView();
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('EmojiInputView', () => {
    it('should render textarea and emoji button', () => {
      const view = new EmojiInputView();
      container.appendChild(view.render());
      expect(container.querySelector('textarea')).not.toBeNull();
      expect(container.querySelector('.emoji-input__btn svg')).not.toBeNull();
    });

    it('should set placeholder', () => {
      const view = new EmojiInputView({ placeholder: 'Type a message' });
      container.appendChild(view.render());
      expect(container.querySelector('textarea').placeholder).toBe('Type a message');
    });

    it('should set initial value', () => {
      const view = new EmojiInputView({ value: 'Hello' });
      container.appendChild(view.render());
      expect(container.querySelector('textarea').value).toBe('Hello');
    });

    it('should call onChange on input', () => {
      const onChange = jest.fn();
      const view = new EmojiInputView({ onChange });
      container.appendChild(view.render());
      const textarea = container.querySelector('textarea');
      textarea.value = 'New text';
      textarea.dispatchEvent(new Event('input'));
      expect(onChange).toHaveBeenCalledWith('New text');
    });

    it('should call onEnter on Enter key', () => {
      const onEnter = jest.fn();
      const view = new EmojiInputView({ onEnter });
      container.appendChild(view.render());
      const textarea = container.querySelector('textarea');
      textarea.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
      expect(onEnter).toHaveBeenCalledTimes(1);
    });

    it('should disable textarea when isEnabled is false', () => {
      const view = new EmojiInputView({ isEnabled: false });
      container.appendChild(view.render());
      expect(container.querySelector('textarea').disabled).toBe(true);
    });

    it('should destroy cleanly', () => {
      const view = new EmojiInputView();
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('CountdownTimerView', () => {
    it('should render countdown timer', () => {
      const view = new CountdownTimerView({ period: 60000 });
      container.appendChild(view.render());
      expect(container.querySelector('.countdown-timer')).not.toBeNull();
    });

    it('should show time parts', () => {
      const view = new CountdownTimerView({ period: 3700000 });
      container.appendChild(view.render());
      expect(container.querySelector('.countdown-timer').textContent).toContain('h');
    });

    it('should show time up message when period is 0', () => {
      const view = new CountdownTimerView({ period: 0, timeUpMessage: 'Done!' });
      container.appendChild(view.render());
      expect(container.querySelector('.countdown-timer').textContent).toBe('Done!');
    });

    it('should destroy cleanly', () => {
      const view = new CountdownTimerView({ period: 60000 });
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('CustomLinkView', () => {
    it('should render anchor link', () => {
      const view = new CustomLinkView({ to: '/about', textContent: 'About' });
      container.appendChild(view.render());
      expect(container.querySelector('a')).not.toBeNull();
      expect(container.querySelector('a').href).toContain('/about');
      expect(container.querySelector('a').textContent).toBe('About');
    });

    it('should navigate on click', () => {
      const pushSpy = jest.spyOn(window.history, 'pushState');
      const view = new CustomLinkView({ to: '/test', textContent: 'Test' });
      container.appendChild(view.render());
      container.querySelector('a').click();
      expect(pushSpy).toHaveBeenCalled();
      pushSpy.mockRestore();
    });

    it('should destroy cleanly', () => {
      const view = new CustomLinkView({ to: '/test', textContent: 'Test' });
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });
});
