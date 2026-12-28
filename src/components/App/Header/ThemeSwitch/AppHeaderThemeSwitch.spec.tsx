import { fireEvent, render, screen } from '@solidjs/testing-library';
import { describe, expect, it, vi } from 'vitest';

import { ThemeContextProvider } from '../../../Theme/ThemeContext.tsx';
import type { ThemeValue, useThemeContext } from '../../../Theme/ThemeContext.tsx';

import { AppHeaderThemeSwitch } from './AppHeaderThemeSwitch.tsx';

const mocks = vi.hoisted(() => {
  let testThemeValue: ThemeValue = 'system';
  return {
    themeValue: vi.fn().mockImplementation(() => testThemeValue),
    setThemeValue: vi.fn().mockImplementation((v: ThemeValue) => {
      testThemeValue = v;
    }),
  };
});

vi.mock('../../../Theme/ThemeContext', async (importOriginal) => {
  const actual = await importOriginal<{
    ThemeContextProvider: typeof ThemeContextProvider;
    useThemeContext: typeof useThemeContext;
  }>();

  return {
    ...actual,
    useThemeContext: () => ({
      themeValue: mocks.themeValue,
      setThemeValue: mocks.setThemeValue,
    }),
  };
});

describe('<AppHeaderThemeSwitch />', () => {
  it('check `system` checkbox by default', () => {
    render(() => <AppHeaderThemeSwitch />, { wrapper: ThemeContextProvider });

    screen.getByRole('radio', { name: 'System theme', checked: true });
    screen.getByRole('radio', { name: 'Dark theme', checked: false });
    screen.getByRole('radio', { name: 'Light theme', checked: false });
  });

  it('should change `value` when pressing a new checkbox', () => {
    render(() => <AppHeaderThemeSwitch />, { wrapper: ThemeContextProvider });

    expect(mocks.setThemeValue).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('radio', { name: 'Light theme', checked: false }));

    expect(mocks.setThemeValue).toHaveBeenCalledTimes(1);

    screen.getByRole('radio', { name: 'System theme', checked: false });
    screen.getByRole('radio', { name: 'Dark theme', checked: false });
    screen.getByRole('radio', { name: 'Light theme', checked: true });
  });
});
