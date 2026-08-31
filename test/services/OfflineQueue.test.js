import { jest } from '@jest/globals';

describe('OfflineQueue', () => {
  let OfflineQueue;

  beforeEach(async () => {
    jest.resetModules();
    const mod = await import('@/services/socket/OfflineQueue');
    OfflineQueue = mod.OfflineQueue;
    OfflineQueue._db = null;
    OfflineQueue._flushing = false;
  });

  afterEach(() => {
    if (OfflineQueue) OfflineQueue._db = null;
  });

  it('should not throw on complete when db is null', async () => {
    await expect(OfflineQueue.complete(1)).resolves.toBeUndefined();
  });

  it('should not throw on fail when db is null', async () => {
    await expect(OfflineQueue.fail(1)).resolves.toBeUndefined();
  });

  it('should not throw on clear when db is null', async () => {
    await expect(OfflineQueue.clear()).resolves.toBeUndefined();
  });

  it('should return 0 sent/failed when already flushing', async () => {
    OfflineQueue._flushing = true;
    const result = await OfflineQueue.flush(() => Promise.resolve());
    expect(result).toEqual({ sent: 0, failed: 0 });
  });

  it('should not be flushing initially', () => {
    expect(OfflineQueue._flushing).toBe(false);
  });

  it('should have null db initially', () => {
    expect(OfflineQueue._db).toBeNull();
  });
});
