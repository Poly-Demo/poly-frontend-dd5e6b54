import { afterEach, describe, expect, it, vi } from 'vitest';
import { getTitle } from './data-access-config';

describe('getTitle', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns the title from the API response', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ title: 'PolyShopping' }),
      })
    );

    await expect(getTitle()).resolves.toBe('PolyShopping');
  });

  it('throws when the response is not ok', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: false, json: async () => ({}) })
    );

    await expect(getTitle()).rejects.toThrow('Failed to fetch title');
  });
});
