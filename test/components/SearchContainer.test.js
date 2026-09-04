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

jest.unstable_mockModule('@/services/hook/search/searchService.js', () => ({
  createSearch: jest.fn(() => ({
    handleKeyDown: jest.fn(),
    handleInputBlur: jest.fn(),
    handleInputFocus: jest.fn(),
    handleInputChange: jest.fn(),
    focused: false,
    fetchUserQuery: { isPending: false },
    userQueryList: [],
    fetchPostQuery: { isPending: false },
    postQueryList: [],
  })),
}));

jest.unstable_mockModule('@/components/shared/errors/ErrorComponent', () => ({
  ErrorComponentView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/shared/LoaderStyled', () => ({
  LoaderStyledView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/search/base/SearchBar', () => ({
  SearchBarView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/search/query/UserQuery', () => ({
  UserQueryView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

jest.unstable_mockModule('@/components/search/query/PostQuery', () => ({
  PostQueryView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

const { createSearch } = await import('@/services/hook/search/searchService.js');
const { SearchContainerPresenter } = await import('@/components/search/search-container/SearchContainerPresenter.js');

describe('SearchContainerPresenter', () => {
  let mockView;

  beforeEach(() => {
    mockView = {
      setLoading: jest.fn(),
      setError: jest.fn(),
      setSearchMethods: jest.fn(),
      render: jest.fn(() => document.createElement('div')),
      destroy: jest.fn(),
    };
    createSearch.mockClear();
  });

  it('calls createSearch on init', () => {
    const presenter = new SearchContainerPresenter(mockView);
    presenter.injectServices({ createSearch });
    presenter.onInit();

    expect(createSearch).toHaveBeenCalled();
    expect(mockView.setSearchMethods).toHaveBeenCalled();
    presenter.destroy();
  });
});
