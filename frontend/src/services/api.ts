import {
  PREVIEW_PULL_REQUESTS,
  PREVIEW_REPORTS,
  PREVIEW_REPOSITORY,
} from '../mocks/fixtures';
import type { DashboardSnapshot } from '../types/domain';

export interface ParsedGitHubRepo {
  owner: string;
  name: string;
  fullName: string;
  url: string;
}

export type RepoValidationResult =
  | { ok: true; repo: ParsedGitHubRepo }
  | {
      ok: false;
      code: 'format_error' | 'permission_error';
      message: string;
    };

const GITHUB_URL_PATTERN =
  /^https:\/\/github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+?)(?:\.git)?\/?$/;

const SIMULATED_PRIVATE_OWNERS = new Set(['internal-sec', 'private']);

/**
 * Frontend-only URL validator matching the Stitch format/permission error specs.
 * Replace with a real FastAPI GitHub App repository check in Phase 3.
 */
export function validateAndParseGitHubUrl(rawInput: string): RepoValidationResult {
  const trimmed = rawInput.trim();
  const match = GITHUB_URL_PATTERN.exec(trimmed);

  if (!match) {
    return {
      ok: false,
      code: 'format_error',
      message: 'Please enter a valid GitHub repository URL.',
    };
  }

  const owner = match[1];
  const name = match[2];

  if (SIMULATED_PRIVATE_OWNERS.has(owner.toLowerCase())) {
    return {
      ok: false,
      code: 'permission_error',
      message: 'Unable to access this repository. Check the URL and GitHub permissions.',
    };
  }

  return {
    ok: true,
    repo: {
      owner,
      name,
      fullName: `${owner}/${name}`,
      url: `https://github.com/${owner}/${name}`,
    },
  };
}

export interface ChangeGuardApi {
  getDashboardSnapshot(): Promise<DashboardSnapshot>;
}

export const changeGuardApi: ChangeGuardApi = {
  async getDashboardSnapshot(): Promise<DashboardSnapshot> {
    return {
      isPreviewData: true,
      repository: PREVIEW_REPOSITORY,
      pullRequests: PREVIEW_PULL_REQUESTS,
      reports: PREVIEW_REPORTS,
    };
  },
};