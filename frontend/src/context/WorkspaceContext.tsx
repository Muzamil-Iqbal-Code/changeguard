import { createContext, useContext, useState, type ReactNode } from 'react';
import {
  PREVIEW_PULL_REQUESTS,
  PREVIEW_REPORTS,
  PREVIEW_REPOSITORY,
} from '../mocks/fixtures';
import type { ParsedGitHubRepo } from '../services/api';
import type {
  AnalysisReport,
  PullRequestSummary,
  Repository,
} from '../types/domain';

interface WorkspaceContextValue {
  isPreviewData: boolean;
  repository: Repository | null;
  pullRequests: PullRequestSummary[];
  reports: AnalysisReport[];
  connectRepository: (parsed: ParsedGitHubRepo) => void;
  disconnectRepository: () => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [repository, setRepository] = useState<Repository | null>(
    PREVIEW_REPOSITORY,
  );
  const [pullRequests, setPullRequests] = useState<PullRequestSummary[]>(
    PREVIEW_PULL_REQUESTS,
  );
  const [reports, setReports] = useState<AnalysisReport[]>(PREVIEW_REPORTS);

  const connectRepository = (parsed: ParsedGitHubRepo) => {
    const isFixtureRepo =
      parsed.fullName.toLowerCase() === PREVIEW_REPOSITORY.fullName.toLowerCase();

    if (isFixtureRepo) {
      setRepository(PREVIEW_REPOSITORY);
      setPullRequests(PREVIEW_PULL_REQUESTS);
      setReports(PREVIEW_REPORTS);
      return;
    }

    setRepository({
      id: `repo-${parsed.owner}-${parsed.name}`.toLowerCase(),
      owner: parsed.owner,
      name: parsed.name,
      fullName: parsed.fullName,
      defaultBranch: 'main',
      language: 'Python',
      testFramework: 'pytest',
      testDirectory: 'tests/',
      monitoringActive: true,
      defaultBudgetSeconds: 30,
      lastSyncedAt: 'Connected in preview (not live)',
    });
    setPullRequests([]);
    setReports([]);
  };

  const disconnectRepository = () => {
    setRepository(null);
    setPullRequests([]);
    setReports([]);
  };

  return (
    <WorkspaceContext.Provider
      value={{
        isPreviewData: true,
        repository,
        pullRequests,
        reports,
        connectRepository,
        disconnectRepository,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace(): WorkspaceContextValue {
  const context = useContext(WorkspaceContext);
  if (!context) {
    throw new Error('useWorkspace must be used inside a WorkspaceProvider.');
  }
  return context;
}