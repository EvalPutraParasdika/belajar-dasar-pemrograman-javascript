import { describe, it } from 'node:test';
import assert from 'node:assert';
import { sum } from './index.js';

describe('sum', () => {
  it('should return 3 when given 1 and 2', () => {
    assert.strictEqual(sum(1, 2), 3);
  });

  it('should return 0 when given -1 and 1', () => {
    assert.strictEqual(sum(-1, 1), 0);
  });

  it('should return 0 when given 0 and 0', () => {
    assert.strictEqual(sum(0, 0), 0);
  });
});