import { describe, it, expect, jest } from '@jest/globals';

const emit = jest.fn();

jest.unstable_mockModule('@/core/EventBus', () => ({
  emit,
  on: jest.fn(() => jest.fn()),
  EVENT: {
    POST_EDIT_REQUESTED: 'app:post:editRequested',
    POST_DELETE_REQUESTED: 'app:post:deleteRequested',
  },
}));

jest.unstable_mockModule('@/components/shared/ListMenu', () => ({
  ListMenuView: class {
    constructor({ children = [] } = {}) {
      this._children = children;
      this.element = document.createElement('div');
    }
    render() {
      this.element = document.createElement('div');
      this._children.forEach((c) => this.element.appendChild(c));
      return this.element;
    }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/shared/Clickable', () => ({
  ClickableView: class {
    constructor({ text, handleClick }) {
      this._text = text;
      this._handleClick = handleClick;
      this.element = document.createElement('div');
    }
    render() {
      this.element = document.createElement('div');
      this.element.textContent = this._text;
      this.element.addEventListener('click', this._handleClick);
      return this.element;
    }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/services/data/usePostData', () => ({
  savePost: jest.fn(() => ({ mutate: jest.fn() })),
}));

const { PostMenuView } = await import('@/components/feed/fragments/PostMenu.js');

describe('PostMenuView EventBus wiring', () => {
  beforeEach(() => emit.mockClear());

  it('no longer accepts handleDeletePost / toggleEditForm props', () => {
    const view = new PostMenuView({ postId: 'p1', handleDeletePost: jest.fn(), toggleEditForm: jest.fn() });
    expect(view.props.handleDeletePost).toBeUndefined();
    expect(view.props.toggleEditForm).toBeUndefined();
  });

  it('emits POST_EDIT_REQUESTED when edit clicked (owner, not repost)', () => {
    const view = new PostMenuView({ postId: 'p1', isMutable: true, isRepost: false });
    view.render();
    view.mountChildren();
    const edit = [...view.element.querySelectorAll('div')].find((d) => d.textContent === 'edit' && d.children.length === 0);
    edit.click();
    expect(emit).toHaveBeenCalledWith('app:post:editRequested', { postId: 'p1' });
  });

  it('emits POST_DELETE_REQUESTED when remove clicked (owner)', () => {
    const view = new PostMenuView({ postId: 'p1', isMutable: true });
    view.render();
    view.mountChildren();
    const remove = [...view.element.querySelectorAll('div')].find((d) => d.textContent === 'remove' && d.children.length === 0);
    remove.click();
    expect(emit).toHaveBeenCalledWith('app:post:deleteRequested', { postId: 'p1' });
  });
});
