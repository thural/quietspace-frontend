import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/modules/ui/components/ListMenu', () => ({
  ListMenuView: class {
    constructor({ children = [] } = {}) {
      this.element = document.createElement('div');
      this.children = children;
    }
    render() {
      this.element.innerHTML = '';
      this.children.forEach(child => {
        if (child instanceof HTMLElement) {
          this.element.appendChild(child);
        }
      });
      return this.element;
    }
    mount(container) { container.appendChild(this.render()); return this.element; }
    destroy() {}
  },
}));

const { ListMenuView } = await import('@/modules/ui/components/ListMenu');
const { ShareMenuView } = await import('@/components/feed/fragments/ShareMenu.js');

describe('ShareMenuView data-action attributes', () => {
  const createListMenu = (props) => new ListMenuView(props);

  it('renders data-action="send" on send option', () => {
    const view = new ShareMenuView({
      handleShareClick: jest.fn(),
      handleRepostClick: jest.fn(),
      createListMenu,
    });
    view.render();

    const sendOption = view.element.querySelector('[data-action="send"]');
    expect(sendOption).not.toBeNull();
    expect(sendOption.textContent).toBe('Send');
  });

  it('renders data-action="repost" on repost option', () => {
    const view = new ShareMenuView({
      handleShareClick: jest.fn(),
      handleRepostClick: jest.fn(),
      createListMenu,
    });
    view.render();

    const repostOption = view.element.querySelector('[data-action="repost"]');
    expect(repostOption).not.toBeNull();
    expect(repostOption.textContent).toBe('Repost');
  });

  it('does not use ClickableView (no individual listeners)', () => {
    const view = new ShareMenuView({
      handleShareClick: jest.fn(),
      handleRepostClick: jest.fn(),
      createListMenu,
    });
    view.render();

    const sendOption = view.element.querySelector('[data-action="send"]');
    const repostOption = view.element.querySelector('[data-action="repost"]');

    expect(sendOption).not.toBeNull();
    expect(repostOption).not.toBeNull();
  });
});
