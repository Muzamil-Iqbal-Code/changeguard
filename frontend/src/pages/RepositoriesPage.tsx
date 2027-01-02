import { Link, useNavigate } from 'react-router';
import { FolderGit2, FolderOff, Plus } from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';

export function RepositoriesPage() {
  const navigate = useNavigate();
  const { repository, disconnectRepository } = useWorkspace();

  if (!repository) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-[24px] font-semibold tracking-tight text-ink md:text-[30px]">
            Repositories
          </h1>
          <p className="mt-1 text-[14px] text-ink-muted">
            Connect a Python GitHub repository to track pull-request verification.
          </p>
        </div>

        <section className="flex flex-col items-center rounded-[8px] border border-line bg-surface p-10 text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[8px] border border-line bg-inset text-ink-muted">
            <FolderOff className="h-6 w-6" />
          </div>
          <h2 className="text-[16px] font-semibold text-ink">
            No repository connected
          </h2>
          <p className="mt-1.5 max-w-[380px] text-[14px] text-ink-muted">
            Add a repository URL to walk through the onboarding flow in preview mode.
          </p>
          <Link
            to="/repositories/new"
            className="mt-6 inline-flex h-9 items-center gap-2 rounded-[8px] bg-brand px-4 text-[14px] font-medium text-white transition-colors hover:bg-brand-hover"
          >
            <Plus className="h-4 w-4" />
            <span>Add Repository</span>
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-[24px] font-semibold tracking-tight text-ink md:text-[30px]">
            Repositories
          </h1>
          <p className="mt-1 text-[14px] text-ink-muted">
            Active Python repository configuration (preview state).
          </p>
        </div>
        <Link
          to="/repositories/new"
          className="inline-flex h-9 shrink-0 items-center gap-2 rounded-[8px] bg-brand px-4 text-[14px] font-medium text-white transition-colors hover:bg-brand-hover"
        >
          <Plus className="h-4 w-4" />
          <span>Connect Repository</span>
        </Link>
      </div>

      <section className="rounded-[8px] border border-line bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-canvas px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <FolderGit2 className="h-5 w-5 text-brand" />
            <span className="font-mono text-[14px] font-medium text-ink">
              {repository.fullName}
            </span>
          </div>
          <span className="rounded-[4px] border border-success-border bg-success-bg px-2 py-0.5 font-mono text-[11px] font-medium text-success">
            {repository.monitoringActive ? 'MONITORING (PREVIEW)' : 'PAUSED'}
          </span>
        </div>

        <dl className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <dt className="text-[12px] text-ink-muted">Default Branch</dt>
            <dd className="mt-0.5 font-mono text-[13px] text-ink">
              {repository.defaultBranch}
            </dd>
          </div>
          <div>
            <dt className="text-[12px] text-ink-muted">Language</dt>
            <dd className="mt-0.5 font-mono text-[13px] text-ink">
              {repository.language}
            </dd>
          </div>
          <div>
            <dt className="text-[12px] text-ink-muted">Test Framework</dt>
            <dd className="mt-0.5 font-mono text-[13px] text-ink">
              {repository.testFramework} ({repository.testDirectory})
            </dd>
          </div>
          <div>
            <dt className="text-[12px] text-ink-muted">Verification Budget</dt>
            <dd className="mt-0.5 font-mono text-[13px] text-ink">
              {repository.defaultBudgetSeconds}s
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-[12px] text-ink-muted">Sync Status</dt>
            <dd className="mt-0.5 font-mono text-[13px] text-ink-secondary">
              {repository.lastSyncedAt}
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-line px-5 py-3">
          <Link
            to="/"
            className="inline-flex h-8 items-center rounded-[8px] border border-line bg-surface px-3 text-[13px] font-medium text-ink-secondary hover:bg-canvas"
          >
            Back to Overview
          </Link>
          <button
            type="button"
            onClick={() => {
              disconnectRepository();
              void navigate('/');
            }}
            className="inline-flex h-8 cursor-pointer items-center rounded-[8px] border border-destructive-border bg-surface px-3 text-[13px] font-medium text-critical hover:bg-critical-bg"
          >
            Disconnect (Preview)
          </button>
        </div>
      </section>
    </div>
  );
}