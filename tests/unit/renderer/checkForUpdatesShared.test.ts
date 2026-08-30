/**
 * @license
 * Copyright 2026 AionUi (aionui.com)
 * SPDX-License-Identifier: Apache-2.0
 */

import { beforeEach, describe, expect, it, vi } from 'vitest';

const { autoCheck, manualCheck } = vi.hoisted(() => ({ autoCheck: vi.fn(), manualCheck: vi.fn() }));

vi.mock('@/common', () => ({
  ipcBridge: {
    autoUpdate: { check: { invoke: autoCheck } },
    update: { check: { invoke: manualCheck } },
  },
}));

import { runUpdateCheck } from '@/renderer/components/settings/checkForUpdatesShared';

const opts = { includePrerelease: false, fallbackVersion: '0.0.0', checkFailedLabel: 'failed' };

describe('runUpdateCheck (privacy: manual checks disabled)', () => {
  beforeEach(() => {
    autoCheck.mockReset();
    manualCheck.mockReset();
  });

  it('always reports up to date without contacting the update CDN or GitHub', async () => {
    const outcome = await runUpdateCheck(opts);

    expect(outcome.kind).toBe('upToDate');
    if (outcome.kind === 'upToDate') {
      expect(outcome.currentVersion).toBe('0.0.0');
      expect(outcome.updateInfo).toBeNull();
    }
    expect(autoCheck).not.toHaveBeenCalled();
    expect(manualCheck).not.toHaveBeenCalled();
  });
});
