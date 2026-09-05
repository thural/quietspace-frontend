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

jest.unstable_mockModule('@/services/hook/feed/pollService', () => ({
  pollService: jest.fn(),
}));

jest.unstable_mockModule('@/modules/utils/date', () => ({
  DateUtils: {
    isDateExpired: jest.fn(() => false),
    getOffsetDateTime: jest.fn(() => '2026-01-01T00:00:00Z'),
    format: jest.fn((d) => String(d)),
    formatRelative: jest.fn(),
    formatTimeAgo: jest.fn(),
    parseISO: jest.fn((s) => new Date(s)),
    parseTimestamp: jest.fn((ts) => new Date(ts)),
    diffInDays: jest.fn(() => 1),
    addDays: jest.fn((d, days) => new Date(new Date(d).getTime() + days * 86400000)),
    isToday: jest.fn(() => true),
    isYesterday: jest.fn(() => false),
    createMock: jest.fn(),
  },
}));

jest.unstable_mockModule('@/components/shared/errors/ErrorComponent', () => ({
  ErrorComponentView: class {
    constructor() { this.element = document.createElement('div'); }
    render() { return this.element; }
    destroy() {}
  },
}));

const { pollService } = await import('@/services/hook/feed/pollService');
const { PollPresenter } = await import('@/components/feed/poll-item/PollPresenter.js');

describe('PollPresenter', () => {
  const mockOptions = [
    { id: 'opt1', label: 'Option 1', voteCount: 10 },
    { id: 'opt2', label: 'Option 2', voteCount: 20 },
    { id: 'opt3', label: 'Option 3', voteCount: 30 },
  ];

  const mockPollData = {
    options: mockOptions,
    dueDate: null,
    totalVotes: 60,
  };

  beforeEach(() => {
    pollService.mockReturnValue({
      parsedVoteCounts: '60',
      getStyle: () => ({}),
      getShare: (option) => (option.voteCount / 60) * 100,
      getText: (option) => `${option.voteCount} votes`,
      handleVote: jest.fn(),
    });
  });

  it('fetches poll data on init', () => {
    const mockView = {
      setLoading: jest.fn(),
      setError: jest.fn(),
      setPollData: jest.fn(),
      render: jest.fn(() => document.createElement('div')),
      destroy: jest.fn(),
    };

    const presenter = new PollPresenter(mockView);
    presenter.injectServices({ poll: pollService });
    presenter.onInit({ pollData: mockPollData, postId: 'p1' });

    expect(pollService).toHaveBeenCalledWith(mockPollData, 'p1');
    expect(mockView.setPollData).toHaveBeenCalled();
    presenter.destroy();
  });
});
