import { render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { TitleProvider, useTitle } from './title-context';
import * as dataAccess from './data-access-config';

function Probe() {
  return <span data-testid="probe">{useTitle()}</span>;
}

describe('TitleProvider', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('shows the default title before the API resolves', () => {
    vi.spyOn(dataAccess, 'getTitle').mockReturnValue(new Promise(() => {}));

    render(
      <TitleProvider>
        <Probe />
      </TitleProvider>
    );

    expect(screen.getByTestId('probe').textContent).toBe('PolyShopping');
  });

  it('updates to the title returned by the API', async () => {
    vi.spyOn(dataAccess, 'getTitle').mockResolvedValue('Poly Megastore');

    render(
      <TitleProvider>
        <Probe />
      </TitleProvider>
    );

    await waitFor(() =>
      expect(screen.getByTestId('probe').textContent).toBe('Poly Megastore')
    );
    expect(document.title).toBe('Poly Megastore');
  });

  it('keeps the default title when the API call fails', async () => {
    vi.spyOn(dataAccess, 'getTitle').mockRejectedValue(new Error('boom'));

    render(
      <TitleProvider>
        <Probe />
      </TitleProvider>
    );

    await waitFor(() => expect(document.title).toBe('PolyShopping'));
    expect(screen.getByTestId('probe').textContent).toBe('PolyShopping');
  });
});
