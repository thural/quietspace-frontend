import { describe, it, expect, afterEach, jest } from '@jest/globals';

jest.unstable_mockModule('@/core/EventBus', () => ({
  on: jest.fn(() => jest.fn()),
  EVENT: { THEME_CHANGE: 'app:theme:change' },
}));

const { CountdownTimerView } = await import('@/modules/ui/components/CountdownTimer.js');

describe('CountdownTimerView', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('renders countdown text', () => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-01-01T00:00:00Z'));
    const view = new CountdownTimerView({ period: 60000 });
    view.render();
    expect(view.element.textContent).toMatch(/\d+m/);
    view.destroy();
    jest.useRealTimers();
  });

  it('patchProps resets timer when period changes', () => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-01-01T00:00:00Z'));
    const view = new CountdownTimerView({ period: 60000 });
    view.render();
    const oldInterval = view._intervalId;
    view.setProps({ period: 120000 });
    expect(view._intervalId).not.toBe(oldInterval);
    view.destroy();
    jest.useRealTimers();
  });
});
