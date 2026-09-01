import { describe, it, expect, jest, beforeEach } from '@jest/globals';

const mockPollService = jest.fn();

jest.unstable_mockModule('@/services/hook/feed/pollService', () => ({
  pollService: mockPollService,
}));

jest.unstable_mockModule('@/utils/dateUtils', () => ({
  isDateExpired: jest.fn(() => false),
}));

const { PollBoxView } = await import('@/components/feed/poll/Poll.js');

describe('PollBoxView data-action attributes', () => {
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
    mockPollService.mockReturnValue({
      parsedVoteCounts: '60',
      getStyle: () => ({}),
      getShare: (option) => (option.voteCount / 60) * 100,
      getText: (option) => `${option.voteCount} votes`,
      handleVote: jest.fn(),
    });
  });

  it('renders data-action="vote" on each poll option', () => {
    const view = new PollBoxView({ pollData: mockPollData, postId: 'p1' });
    view.render();
    
    const options = view.element.querySelectorAll('[data-action="vote"]');
    expect(options.length).toBe(3);
  });

  it('renders data-option-id on each poll option', () => {
    const view = new PollBoxView({ pollData: mockPollData, postId: 'p1' });
    view.render();
    
    const option1 = view.element.querySelector('[data-option-id="opt1"]');
    const option2 = view.element.querySelector('[data-option-id="opt2"]');
    const option3 = view.element.querySelector('[data-option-id="opt3"]');
    
    expect(option1).not.toBeNull();
    expect(option2).not.toBeNull();
    expect(option3).not.toBeNull();
  });

  it('does not attach individual click listeners to options', () => {
    const view = new PollBoxView({ pollData: mockPollData, postId: 'p1' });
    view.render();
    
    const options = view.element.querySelectorAll('[data-action="vote"]');
    options.forEach(option => {
      const eventListeners = getEventListeners(option);
      expect(eventListeners.click).toBeUndefined();
    });
  });
});

function getEventListeners(element) {
  const listeners = {};
  if (element._events) {
    Object.keys(element._events).forEach(event => {
      listeners[event] = element._events[event];
    });
  }
  return listeners;
}
