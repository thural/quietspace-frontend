import { jest } from '@jest/globals';
import { OverlayView } from '@/modules/ui/components/overlay/Overlay';
import { ModalStyledView } from '@/modules/ui/components/ModalStyled';
import { ListMenuView } from '@/modules/ui/components/ListMenu';

describe('Overlay and Modal Components (BaseView classes)', () => {
  let container;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    container.remove();
  });

  describe('OverlayView', () => {
    it('should render overlay when isOpen is true', () => {
      const view = new OverlayView({ isOpen: true });
      container.appendChild(view.render());
      expect(container.querySelector('.overlay')).not.toBeNull();
      expect(container.querySelector('.overlay__backdrop')).not.toBeNull();
      expect(container.querySelector('.overlay__close')).not.toBeNull();
    });

    it('should not render content when isOpen is false', () => {
      const view = new OverlayView({ isOpen: false });
      container.appendChild(view.render());
      expect(container.querySelector('.overlay')).toBeNull();
    });

    it('should append children to overlay content', () => {
      const child = document.createElement('p');
      child.textContent = 'Modal content';
      const view = new OverlayView({ isOpen: true, children: [child] });
      container.appendChild(view.render());
      expect(container.querySelector('.overlay__content p').textContent).toBe('Modal content');
    });

    it('should call onClose when backdrop is clicked', () => {
      const onClose = jest.fn();
      const view = new OverlayView({ isOpen: true, onClose });
      container.appendChild(view.render());
      container.querySelector('.overlay__backdrop').click();
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('should call onClose when close button is clicked', () => {
      const onClose = jest.fn();
      const view = new OverlayView({ isOpen: true, onClose });
      container.appendChild(view.render());
      container.querySelector('.overlay__close').click();
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('should destroy cleanly', () => {
      const view = new OverlayView({ isOpen: true });
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('ModalStyledView', () => {
    it('should render modal when isOpen is true', () => {
      const view = new ModalStyledView({ isOpen: true });
      container.appendChild(view.render());
      expect(container.querySelector('.modal')).not.toBeNull();
      expect(container.querySelector('.modal__backdrop')).not.toBeNull();
      expect(container.querySelector('.modal__content')).not.toBeNull();
    });

    it('should not render content when isOpen is false', () => {
      const view = new ModalStyledView({ isOpen: false });
      container.appendChild(view.render());
      expect(container.querySelector('.modal')).toBeNull();
    });

    it('should append children to modal content', () => {
      const child = document.createElement('p');
      child.textContent = 'Modal body';
      const view = new ModalStyledView({ isOpen: true, children: [child] });
      container.appendChild(view.render());
      expect(container.querySelector('.modal__content p').textContent).toBe('Modal body');
    });

    it('should call onClose when backdrop is clicked', () => {
      const onClose = jest.fn();
      const view = new ModalStyledView({ isOpen: true, onClose });
      container.appendChild(view.render());
      container.querySelector('.modal__backdrop').click();
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('should destroy cleanly', () => {
      const view = new ModalStyledView({ isOpen: true });
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });

  describe('ListMenuView', () => {
    it('should render menu with icon, overlay, and list', () => {
      const view = new ListMenuView();
      container.appendChild(view.render());
      expect(container.querySelector('.list-menu__icon')).not.toBeNull();
      expect(container.querySelector('.list-menu__overlay')).not.toBeNull();
      expect(container.querySelector('.list-menu__list')).not.toBeNull();
    });

    it('should append menu items', () => {
      const item = document.createElement('div');
      item.textContent = 'Item 1';
      const view = new ListMenuView({ children: [item] });
      container.appendChild(view.render());
      expect(container.querySelector('.list-menu__list').children.length).toBe(1);
    });

    it('should toggle menu visibility on icon click', () => {
      const view = new ListMenuView();
      container.appendChild(view.render());
      const list = container.querySelector('.list-menu__list');
      expect(list.style.display).toBe('none');
      container.querySelector('.list-menu__icon').click();
      expect(list.style.display).toBe('block');
      container.querySelector('.list-menu__icon').click();
      expect(list.style.display).toBe('none');
    });

    it('should hide menu on overlay click', () => {
      const view = new ListMenuView();
      container.appendChild(view.render());
      const list = container.querySelector('.list-menu__list');
      container.querySelector('.list-menu__icon').click();
      expect(list.style.display).toBe('block');
      container.querySelector('.list-menu__overlay').click();
      expect(list.style.display).toBe('none');
    });

    it('should destroy cleanly', () => {
      const view = new ListMenuView();
      container.appendChild(view.render());
      view.destroy();
      expect(container.children.length).toBe(0);
    });
  });
});
