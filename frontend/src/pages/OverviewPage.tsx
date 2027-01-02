import { Link } from 'react-router';
import {
  AlertCircle,
  Clock,
  FolderGit2,
  GitCommitHorizontal,
  Plus,
} from 'lucide-react';
import { RiskBadge } from '../components/StatusBadge';
import { useWorkspace } from '../context/WorkspaceContext';

export function OverviewPage() {
  const { repository, pullRequests, reports, disconnectRepository } =
    useWorkspace();

  if (!repository) {
    return (
      <div className="flex min-h-[calc(100vh-8rem)] flex-col justify-between gap-8">
        <div>
          <h1 className="text-[24px] font-semibold tracking-tight text-ink md:text-[30px]">
            Overview
          </h1>
          <p className="mt-1 text-[14px] text-ink-muted">
            Monitor your repository and understand the impact of recent code changes.
          </p>
        </div>

        <div className="flex items-center justify-center py-6">
          <section className="flex w-full max-w-[500px] flex-col items-center rounded-[8px] border border-line bg-surface p-10 text-center">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-[8px] border border-line bg-inset text-ink-muted">
              <FolderGit2 className="h-6 w-6" />
            </div>
            <h2 className="text-[16px] font-semibold text-ink">
              No repository connected yet
            </h2>
            <p className="mt-2 max-w-[360px] text-[14px] text-ink-muted">
              Add an existing GitHub repository to start tracking pull requests.
            </p>
            <Link
              to="/repositories/new"
              className="mt-7 inline-flex h-9 items-center gap-2 rounded-[8px] bg-brand px-4 text-[14px] font-medium text-white transition-colors hover:bg-brand-hover active:bg-brand-active"
            >
              <Plus className="h-4 w-4" />
              <span>Add Repository</span>
            </Link>
          </section>
        </div>

        <div className="flex items-center justify-between border-t border-line pt-4 font-mono text-[11px] text-ink-muted">
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-ink-placeholder" />
            Pipeline Agent Standby
          </span>
          <span>ChangeGuard Frontend Preview</span>
        </div>
      </div>
    );
  }

  const totalFiles = pullRequests.reduce(
    (sum, pr) => sum + pr.changedFiles.length,
    0,
  );
  const totalAdded = pullRequests.reduce(
    (sum, pr) =>
      sum + pr.changedFiles.reduce((fileSum, file) => fileSum + file.linesAdded, 0),
    0,
  );
  const totalDeleted = pullRequests.reduce(
    (sum, pr) =>
      sum +
      pr.changedFiles.reduce((fileSum, file) => fileSum + file.linesDeleted, 0),
    0,
  );
  const totalLines = totalAdded + totalDeleted;
  const addedPct = totalLines > 0 ? (totalAdded / totalLines) * 100 : 0;
  const deletedPct = totalLines > 0 ? 100 - addedPct : 0;

  const latestPr = pullRequests.length > 0 ? pullRequests[0] : null;
  const reportByPrId = new Map(
    reports.map((report) => [report.pullRequestId, report]),
  );
  const highRiskReport =
    reports.find((report) => report.riskEstimate.tier === 'high') ?? null;

  const selectedCount = highRiskReport
    ? highRiskReport.checks.filter((check) => check.selected).length
    : 0;
  const failedCount = highRiskReport
    ? highRiskReport.checks.filter((check) => check.status === 'failed').length
    : 0;

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
            <span>Workspace</span>
            <span>/</span>
            <span className="text-ink">Overview</span>
          </div>
          <h1 className="mt-1 text-[24px] font-semibold tracking-tight text-ink md:text-[30px]">
            Overview
          </h1>
          <p className="mt-1 text-[14px] text-ink-muted">
            Monitor your repository and understand the impact of recent code changes.
          </p>
        </div>

        <button
          type="button"
          onClick={disconnectRepository}
          className="inline-flex h-8 shrink-0 cursor-pointer items-center rounded-[8px] border border-line bg-surface px-3 text-[13px] font-medium text-ink-secondary hover:border-line-strong hover:bg-canvas"
        >
          Preview empty state
        </button>
      </div>

      {/* Repository Monitoring Status Card */}
      <section className="flex flex-col justify-between gap-4 rounded-[8px] border border-line bg-surface p-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3 sm:items-center">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-line bg-inset text-brand">
            <FolderGit2 className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-[15px] font-semibold text-ink">
                Repository Monitoring
              </h2>
              <span className="inline-flex items-center rounded-[4px] border border-success-border bg-success-bg px-1.5 py-0.5 font-mono text-[11px] font-medium text-success">
                READY (PREVIEW)
              </span>
            </div>
            <p className="mt-0.5 text-[12px] text-ink-muted">
              Monitoring{' '}
              <span className="font-mono text-ink-secondary">
                {repository.fullName}
              </span>
              . Live GitHub webhooks are not connected yet.
            </p>
          </div>
        </div>

        <div className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-[4px] border border-line bg-inset px-2.5 py-1 font-mono text-[11px] text-ink-muted sm:self-center">
          <Clock className="h-3.5 w-3.5" />
          <span>
            {latestPr ? `Last PR event: ${latestPr.updatedAt}` : 'No events yet'}
          </span>
        </div>
      </section>

      {/* Inline Quick Stats (computed from active PR list) */}
      <section className="grid grid-cols-1 divide-y divide-line rounded-[8px] border border-line bg-surface md:grid-cols-3 md:divide-x md:divide-y-0">
        <div className="flex items-center justify-between p-4">
          <div>
            <p className="text-[12px] text-ink-muted">Pull Requests</p>
            <p className="mt-1 font-mono text-[22px] font-semibold text-ink">
              {pullRequests.length}
            </p>
          </div>
          <span className="rounded-[4px] border border-line bg-inset px-2 py-0.5 font-mono text-[11px] text-ink-muted">
            Preview
          </span>
        </div>

        <div className="flex items-center justify-between p-4">
          <div>
            <p className="text-[12px] text-ink-muted">Files Changed</p>
            <p className="mt-1 font-mono text-[22px] font-semibold text-ink">
              {totalFiles}
            </p>
          </div>
          <span className="rounded-[4px] border border-line bg-inset px-2 py-0.5 font-mono text-[11px] text-ink-muted">
            Modified
          </span>
        </div>

        <div className="flex flex-col justify-center gap-2 p-4">
          <div className="flex items-center justify-between">
            <span className="text-[12px] text-ink-muted">Lines Changed</span>
            <span className="font-mono text-[12px] font-medium">
              <span className="text-success">+{totalAdded}</span>
              <span className="mx-1.5 text-ink-placeholder">/</span>
              <span className="text-critical">-{totalDeleted}</span>
            </span>
          </div>
          <div className="flex h-1.5 w-full overflow-hidden rounded-[4px] bg-inset">
            {totalLines > 0 && (
              <>
                <div
                  className="h-full bg-success-base"
                  style={{ width: `${addedPct}%` }}
                />
                <div
                  className="h-full bg-critical-base"
                  style={{ width: `${deletedPct}%` }}
                />
              </>
            )}
          </div>
        </div>
      </section>

      {/* High-Risk Estimate Alert Banner */}
      {highRiskReport && (
        <section className="flex flex-col justify-between gap-4 rounded-[8px] border border-critical-border bg-critical-bg p-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-critical" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-[14px] font-semibold text-ink">
                  High estimated defect risk on PR #{highRiskReport.prNumber}
                </h2>
                <RiskBadge tier={highRiskReport.riskEstimate.tier} />
              </div>
              <p className="mt-1 text-[13px] text-ink-secondary">
                Estimated risk{' '}
                {Math.round(highRiskReport.riskEstimate.probability * 100)}%
                (fixture estimate, not proof of defect). {selectedCount} of{' '}
                {highRiskReport.checks.length} checks selected within{' '}
                {highRiskReport.budgetSeconds}s budget; {failedCount} failed in
                preview.
              </p>
            </div>
          </div>

          <Link
            to="/pull-requests"
            className="inline-flex h-9 shrink-0 items-center justify-center rounded-[8px] border border-line-strong bg-surface px-3.5 text-[13px] font-medium text-ink hover:bg-canvas"
          >
            View Analysis →
          </Link>
        </section>
      )}

      {/* Recent Pull Request History */}
      <section className="overflow-hidden rounded-[8px] border border-line bg-surface">
        <div className="flex items-center justify-between border-b border-line bg-canvas px-4 py-3">
          <h2 className="text-[14px] font-semibold text-ink">
            Recent Pull Request History
          </h2>
          <div className="flex items-center gap-2">
            <span className="rounded-[4px] border border-line bg-inset px-2 py-0.5 font-mono text-[11px] text-ink-muted">
              {pullRequests.length} recorded
            </span>
          </div>
        </div>

        {pullRequests.length === 0 ? (
          <div className="px-4 py-10 text-center">
            <p className="text-[14px] font-medium text-ink">
              No pull requests analyzed yet for {repository.fullName}
            </p>
            <p className="mt-1 text-[13px] text-ink-muted">
              Sample preview PRs only belong to{' '}
              <span className="font-mono">demo-user/task-manager</span>. Real PR
              webhook intake will arrive in Phase 3.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-line">
            {pullRequests.map((pr) => {
              const report = reportByPrId.get(pr.id);
              const added = pr.changedFiles.reduce(
                (sum, file) => sum + file.linesAdded,
                0,
              );
              const deleted = pr.changedFiles.reduce(
                (sum, file) => sum + file.linesDeleted,
                0,
              );

              return (
                <Link
                  key={pr.id}
                  to="/pull-requests"
                  className="flex flex-col justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-canvas sm:flex-row sm:items-center"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <GitCommitHorizontal className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted" />
                    <div className="min-w-0">
                      <p className="truncate text-[14px] font-medium text-ink">
                        {pr.title}
                      </p>
                      <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] text-ink-muted">
                        <span>PR #{pr.prNumber}</span>
                        <span>·</span>
                        <span>{pr.headCommitSha}</span>
                        <span>·</span>
                        <span className="font-sans">{pr.author}</span>
                        <span>·</span>
                        <span className="font-sans">{pr.updatedAt}</span>
                        <span>·</span>
                        <span>{pr.changedFiles.length} files</span>
                        <span className="text-success">+{added}</span>
                        <span className="text-critical">-{deleted}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 self-end sm:self-center">
                    {report && <RiskBadge tier={report.riskEstimate.tier} />}
                    <span className="text-[13px] text-ink-muted" aria-hidden="true">
                      →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}