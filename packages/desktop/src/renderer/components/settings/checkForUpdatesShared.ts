/**
 * @license
 * Copyright 2026 AionUi (aionui.com)
 * SPDX-License-Identifier: Apache-2.0
 */

import type { UpdateReleaseInfo } from '@/common/update/updateTypes';

/**
 * Discriminated outcome of an update check. The `available`/`upToDate` field
 * shapes map 1:1 onto the `checkAvailable`/`checkUpToDate` reducer events so
 * both the notification card and the About button reuse the same reducer cases.
 */
export type CheckUpdateOutcome =
  | {
      kind: 'available';
      currentVersion: string;
      updateInfo: UpdateReleaseInfo | null;
      releasePageUrl: string;
      autoUpdateAvailable: boolean;
      autoUpdateInfo: { version: string; releaseNotes?: string } | null;
    }
  | {
      kind: 'upToDate';
      currentVersion: string;
      updateInfo: UpdateReleaseInfo | null;
      releasePageUrl: string;
    }
  | {
      kind: 'error';
      message: string;
    };

export const getIncludePrerelease = () => localStorage.getItem('update.includePrerelease') === 'true';

/**
 * Privacy: manual update checks are hard-disabled. This never contacts the
 * update CDN or the GitHub API and always reports "up to date" without any
 * network request. Both the About button and the notification card call here.
 */
export const runUpdateCheck = async (opts: {
  includePrerelease: boolean;
  fallbackVersion: string;
  checkFailedLabel: string;
}): Promise<CheckUpdateOutcome> => {
  return {
    kind: 'upToDate',
    currentVersion: opts.fallbackVersion,
    updateInfo: null,
    releasePageUrl: '',
  };
};
