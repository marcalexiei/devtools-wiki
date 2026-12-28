import type { ComponentProps, ErrorBoundary, JSX } from 'solid-js';

import { UIPageLayout } from '../UIPage/UIPageLayout.tsx';

import { AppPageTitle } from './AppPage.tsx';

type AppErrorBoundaryFallbackFunction = Exclude<
  ComponentProps<typeof ErrorBoundary>['fallback'],
  JSX.Element
>;

export const AppErrorBoundaryFallback: AppErrorBoundaryFallbackFunction = (
  err: { message?: unknown },
  reset,
): JSX.Element => {
  const message = typeof err.message === 'string' ? err.message : 'unknown';

  // oxlint-disable-next-line no-console -- debug
  console.error(err);

  return (
    <UIPageLayout
      content={
        <>
          <AppPageTitle>An error occurred</AppPageTitle>

          <p>Message: {message}</p>

          <button
            type="button"
            onClick={() => {
              reset();
            }}>
            Try again
          </button>
        </>
      }
    />
  );
};
