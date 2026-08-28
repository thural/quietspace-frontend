import { jest } from '@jest/globals';
import { AbortManager } from '@/core/AbortManager';

describe('AbortManager', () => {
  it('should create tracked AbortController', () => {
    const manager = new AbortManager();
    const { signal, controller } = manager.create();
    expect(signal).toBeInstanceOf(AbortSignal);
    expect(controller).toBeInstanceOf(AbortController);
    expect(manager.size).toBe(1);
  });

  it('should abort all controllers', () => {
    const manager = new AbortManager();
    const { signal: signal1 } = manager.create();
    const { signal: signal2 } = manager.create();
    expect(manager.size).toBe(2);

    manager.abort();

    expect(signal1.aborted).toBe(true);
    expect(signal2.aborted).toBe(true);
    expect(manager.size).toBe(0);
  });

  it('should run cleanup functions on abort', () => {
    const manager = new AbortManager();
    const cleanup = jest.fn();
    manager.addCleanup(cleanup);
    manager.abort();
    expect(cleanup).toHaveBeenCalledTimes(1);
  });

  it('should run multiple cleanup functions', () => {
    const manager = new AbortManager();
    const cleanup1 = jest.fn();
    const cleanup2 = jest.fn();
    manager.addCleanup(cleanup1);
    manager.addCleanup(cleanup2);
    manager.abort();
    expect(cleanup1).toHaveBeenCalledTimes(1);
    expect(cleanup2).toHaveBeenCalledTimes(1);
  });

  it('should clear cleanup functions after abort', () => {
    const manager = new AbortManager();
    const cleanup = jest.fn();
    manager.addCleanup(cleanup);
    manager.abort();
    manager.abort(); // second abort should not run cleanup again
    expect(cleanup).toHaveBeenCalledTimes(1);
  });

  it('should report correct size', () => {
    const manager = new AbortManager();
    expect(manager.size).toBe(0);
    manager.create();
    expect(manager.size).toBe(1);
    manager.create();
    expect(manager.size).toBe(2);
    manager.abort();
    expect(manager.size).toBe(0);
  });

  it('should allow aborting individual controllers independently', () => {
    const manager = new AbortManager();
    const { signal, controller } = manager.create();
    controller.abort();
    expect(signal.aborted).toBe(true);
    expect(manager.size).toBe(1); // manager still tracks it until bulk abort
  });
});
