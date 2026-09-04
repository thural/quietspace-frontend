import { describe, it, expect, jest, beforeEach } from '@jest/globals';

jest.unstable_mockModule('@/core/BasePresenter', () => ({
  BasePresenter: class BasePresenter {
    constructor(view, _options = {}) {
      this.view = view;
      this.services = {};
      this.state = {};
      this.disposers = [];
    }
    injectServices(services) { this.services = { ...this.services, ...services }; }
    setState(partialState) {
      const prevState = { ...this.state };
      Object.assign(this.state, partialState);
      this.onStateChange(prevState, this.state);
    }
    onStateChange(_prevState, _nextState) {}
    autoDispose(cleanupFn) { this.disposers.push(cleanupFn); }
    destroy() { this.disposers.forEach(fn => fn()); this.disposers = []; }
  },
}));

jest.unstable_mockModule('@/core/EventBus', () => ({
  emit: jest.fn(),
  on: jest.fn(() => jest.fn()),
  EVENT: {
    POST_EDIT_REQUESTED: 'app:post:editRequested',
    POST_DELETE_REQUESTED: 'app:post:deleteRequested',
  },
}));

jest.unstable_mockModule('@/services/data/usePostData', () => ({
  savePost: jest.fn(() => ({ mutate: jest.fn() })),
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

const { emit } = await import('@/core/EventBus');
const { savePost } = await import('@/services/data/usePostData');
const { PostMenuPresenter } = await import('@/components/feed/fragments/PostMenuPresenter.js');

describe('PostMenuPresenter EventBus wiring', () => {
  beforeEach(() => { emit.mockClear(); });

  it('onEdit emits POST_EDIT_REQUESTED', () => {
    const presenter = new PostMenuPresenter(null, { props: { postId: 'p1', isMutable: true, isRepost: false } });
    presenter.onInit({ postId: 'p1', isMutable: true, isRepost: false });
    presenter.onEdit();
    expect(emit).toHaveBeenCalledWith('app:post:editRequested', { postId: 'p1' });
    presenter.destroy();
  });

  it('onDelete emits POST_DELETE_REQUESTED', () => {
    const presenter = new PostMenuPresenter(null, { props: { postId: 'p1', isMutable: true } });
    presenter.onInit({ postId: 'p1', isMutable: true });
    presenter.onDelete();
    expect(emit).toHaveBeenCalledWith('app:post:deleteRequested', { postId: 'p1' });
    presenter.destroy();
  });

  it('onSave calls savePost().mutate', () => {
    const presenter = new PostMenuPresenter(null, { props: { postId: 'p1' } });
    presenter.injectServices({ savePost });
    presenter.onInit({ postId: 'p1' });
    presenter.onSave();
    expect(savePost).toHaveBeenCalled();
    presenter.destroy();
  });
});
