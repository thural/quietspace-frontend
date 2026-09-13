import { jest } from '@jest/globals';
import { ErrorComponentView } from '@/modules/ui/components/errors/ErrorComponent';
import { ErrorMessageView } from '@/modules/ui/components/errors/ErrorMessage';
import { ErrorContainerView } from '@/modules/ui/components/errors/ErrorContainer';
import { PostSkeletonView } from '@/modules/ui/components/PostSkeleton';
import { PostMessageSkeletonView } from '@/modules/ui/components/PostMessageSkeleton';
import { NotificationSkeletonView } from '@/modules/ui/components/NotificationSkeleton';

describe('Error and Skeleton Components (BaseView classes)', () => {
  let container;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    container.remove();
  });

  describe('ErrorMessageView', () => {
    it('should render error message', () => {
      const view = new ErrorMessageView({ textContent: 'Something went wrong' });
      container.appendChild(view.render());
      expect(container.querySelector('.error-message p').textContent).toBe('Something went wrong');
    });

    it('should render empty by default', () => {
      const view = new ErrorMessageView();
      container.appendChild(view.render());
      expect(container.querySelector('.error-message p').textContent).toBe('');
    });

    it('should destroy cleanly', () => {
      const view = new ErrorMessageView({ textContent: 'Error' });
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('ErrorContainerView', () => {
    it('should render with children', () => {
      const child = document.createElement('p');
      child.textContent = 'Error details';
      const view = new ErrorContainerView({ children: [child] });
      container.appendChild(view.render());
      expect(container.querySelector('.error-container p').textContent).toBe('Error details');
    });

    it('should apply className', () => {
      const view = new ErrorContainerView({ className: 'custom-error' });
      container.appendChild(view.render());
      expect(container.querySelector('.error-container').classList.contains('custom-error')).toBe(true);
    });

    it('should destroy cleanly', () => {
      const view = new ErrorContainerView();
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('ErrorComponentView', () => {
    const createErrorMessage = (props) => {
      const instance = new ErrorMessageView(props);
      return {
        mount(container) { container.appendChild(instance.render()); return instance.element; },
        destroy() { instance.destroy(); }
      };
    };

    it('should render error with icon and message', () => {
      const view = new ErrorComponentView({ message: 'Failed to load', createErrorMessage });
      container.appendChild(view.render());
      expect(container.querySelector('.error-component')).not.toBeNull();
      expect(container.querySelector('svg')).not.toBeNull();
      expect(view.children.length).toBe(1);
    });

    it('should destroy cleanly', () => {
      const view = new ErrorComponentView({ message: 'Error', createErrorMessage });
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('PostSkeletonView', () => {
    it('should render post skeleton', () => {
      const view = new PostSkeletonView();
      container.appendChild(view.render());
      expect(container.querySelector('.post-skeleton')).not.toBeNull();
    });

    it('should destroy cleanly', () => {
      const view = new PostSkeletonView();
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('PostMessageSkeletonView', () => {
    it('should render message skeleton', () => {
      const view = new PostMessageSkeletonView();
      container.appendChild(view.render());
      expect(container.querySelector('.post-message-skeleton')).not.toBeNull();
    });

    it('should apply custom styles', () => {
      const view = new PostMessageSkeletonView({ style: { width: '200px' } });
      container.appendChild(view.render());
      expect(container.querySelector('.post-message-skeleton').style.width).toBe('200px');
    });

    it('should destroy cleanly', () => {
      const view = new PostMessageSkeletonView();
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('NotificationSkeletonView', () => {
    it('should render notification skeleton', () => {
      const view = new NotificationSkeletonView();
      container.appendChild(view.render());
      expect(container.querySelector('.notification-skeleton')).not.toBeNull();
    });

    it('should destroy cleanly', () => {
      const view = new NotificationSkeletonView();
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });
});
