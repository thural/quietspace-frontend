import { describe, it, expect, jest } from '@jest/globals';

jest.unstable_mockModule('@/core/EventBus', () => ({
  on: jest.fn(() => jest.fn()),
  EVENT: { THEME_CHANGE: 'app:theme:change' },
}));

const { UserAvatarView } = await import('@/modules/ui/components/UserAvatar.js');

describe('UserAvatarView', () => {
  it('renders chars when no src is provided', () => {
    const view = new UserAvatarView({ chars: 'AB', size: '3rem' });
    view.render();
    expect(view.element.textContent).toBe('AB');
    expect(view.element.style.width).toBe('3rem');
    view.destroy();
  });

  it('renders img when src is provided', () => {
    const view = new UserAvatarView({ src: 'http://example.com/a.jpg', chars: 'AB' });
    view.render();
    const img = view.element.querySelector('img');
    expect(img).not.toBeNull();
    expect(img.src).toBe('http://example.com/a.jpg');
    view.destroy();
  });

  it('patchProps updates size without re-rendering', () => {
    const view = new UserAvatarView({ chars: 'AB', size: '2rem', radius: '50%' });
    view.render();
    expect(view.element.style.width).toBe('2rem');
    view.setProps({ size: '4rem' });
    expect(view.element.style.width).toBe('4rem');
    expect(view.element.style.height).toBe('4rem');
    view.destroy();
  });

  it('patchProps updates chars text in place', () => {
    const view = new UserAvatarView({ chars: 'AB', size: '2rem' });
    view.render();
    expect(view.element.textContent).toBe('AB');
    view.setProps({ chars: 'CD' });
    expect(view.element.textContent).toBe('CD');
    view.destroy();
  });

  it('patchProps updates img src in place', () => {
    const view = new UserAvatarView({ src: 'http://example.com/a.jpg', chars: 'AB' });
    view.render();
    view.setProps({ src: 'http://example.com/b.jpg' });
    const img = view.element.querySelector('img');
    expect(img.src).toBe('http://example.com/b.jpg');
    view.destroy();
  });
});
