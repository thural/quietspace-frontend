import { mergeDeep } from '@/core/mergeDeep';

describe('mergeDeep', () => {
  it('should merge flat objects', () => {
    const result = mergeDeep({ a: 1, b: 2 }, { b: 3, c: 4 });
    expect(result).toEqual({ a: 1, b: 3, c: 4 });
  });

  it('should not mutate the original target', () => {
    const target = { a: 1 };
    const result = mergeDeep(target, { b: 2 });
    expect(target).toEqual({ a: 1 });
    expect(result).toEqual({ a: 1, b: 2 });
  });

  it('should recursively merge nested objects', () => {
    const target = { a: { x: 1, y: 2 }, b: 1 };
    const source = { a: { y: 3, z: 4 } };
    const result = mergeDeep(target, source);
    expect(result).toEqual({ a: { x: 1, y: 3, z: 4 }, b: 1 });
  });

  it('should replace arrays instead of merging them', () => {
    const target = { items: [1, 2, 3] };
    const source = { items: [4, 5] };
    const result = mergeDeep(target, source);
    expect(result.items).toEqual([4, 5]);
  });

  it('should handle deeply nested objects', () => {
    const target = { a: { b: { c: 1 } } };
    const source = { a: { b: { d: 2 } } };
    const result = mergeDeep(target, source);
    expect(result).toEqual({ a: { b: { c: 1, d: 2 } } });
  });

  it('should handle empty objects', () => {
    expect(mergeDeep({}, { a: 1 })).toEqual({ a: 1 });
    expect(mergeDeep({ a: 1 }, {})).toEqual({ a: 1 });
    expect(mergeDeep({}, {})).toEqual({});
  });

  it('should override primitives with objects', () => {
    const target = { a: 1 };
    const source = { a: { nested: true } };
    const result = mergeDeep(target, source);
    expect(result).toEqual({ a: { nested: true } });
  });

  it('should handle null and undefined values', () => {
    const target = { a: 1, b: 2 };
    const source = { a: null, b: undefined };
    const result = mergeDeep(target, source);
    expect(result.a).toBeNull();
    expect(result.b).toBeUndefined();
  });
});
