import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { CheckCircle2, Clock, Loader2 } from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';
import type { ParsedGitHubRepo } from '../services/api';

type PreviewPhase = 'connecting' | 'finished';

interface ConnectingLocationState {
  pendingRepo?: ParsedGitHubRepo;
  autoAdvance?: boolean;
}

const DEFAULT_PENDING_REPO: ParsedGitHubRepo = {
  owner: 'demo-user',
  name: 'task-manager',
  fullName: 'demo-user/task-manager',
  url: 'https://github.com/demo-user/task-manager',
};

const PIPELINE_STEPS = [
  { label: '1. Connecting to GitHub', status: 'completed' as const },
  { label: '2. Reading repository structure', status: 'completed' as const },
  { label: '3. Reviewing recent commit history', status: 'in_progress' as const },
  {
    label: '4. Identifying relationships between project modules',
    status: 'queued' as const,
  },
];

export function RepoConnectingPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { connectRepository } = useWorkspace();

  const navState = (location.state as ConnectingLocationState | null) ?? null;
  const pendingRepo = navState?.pendingRepo ?? DEFAULT_PENDING_REPO;

  const [phase, setPhase] = useState<PreviewPhase>('connecting');
  const [autoAdvance, setAutoAdvance] = useState<boolean>(
    Boolean(navState?.autoAdvance),
  );

  useEffect(() => {
    if (phase !== 'connecting' || !autoAdvance) return;

    const timer = window.setTimeout(() => {
      setPhase('finished');
      setAutoAdvance(false);
    }, 2200);

    return () => window.clearTimeout(timer);
  }, [phase, autoAdvance]);

  const handleGoToOverview = () => {
    connectRepository(pendingRepo);
    void navigate('/');
  };

  return (
    <div className="space-y-8">
      {/* Screen Preview State Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[8px] border border-line bg-surface px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
            Screen Preview State
          </span>
          <div className="inline-flex rounded-[6px] border border-line bg-inset p-0.5">
            <button
              type="button"
              onClick={() => {
                setAutoAdvance(false);
                setPhase('connecting');
              }}
              className={`cursor-pointer rounded-[4px] px-3 py-1 font-mono text-[11px] transition-colors ${
                phase === 'connecting'
                  ? 'bg-surface font-medium text-ink'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              State 1: Connecting
            </button>
            <button
              type="button"
              onClick={() => {
                setAutoAdvance(false);
                setPhase('finished');
              }}
              className={`cursor-pointer rounded-[4px] px-3 py-1 font-mono text-[11px] transition-colors ${
                phase === 'finished'
                  ? 'bg-surface font-medium text-ink'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              State 2: Finished
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span className="text-ink-muted">Pipeline:</span>
          <span className="rounded-[4px] border border-line bg-inset px-2 py-0.5 text-brand">
            INIT_REPOSITORY_GRAPH
          </span>
        </div>
      </div>

      {/* Centered Card */}
      <div className="flex justify-center py-4">
        {phase === 'connecting' ? (
          <section className="w-full max-w-[560px] rounded-[8px] border border-line bg-surface p-6 md:p-8">
            <div className="mb-6">
              <div className="flex items-center justify-between font-mono text-[11px] text-ink-muted">
                <span className="uppercase tracking-wider">
                  Repository Handshake
                </span>
                <span>Step 3 of 4</span>
              </div>
              <h1 className="mt-1.5 text-[20px] font-semibold tracking-[-0.015em] text-ink">
                Connecting your repository...
              </h1>
            </div>

            <div className="mb-6 grid grid-cols-1 gap-3 rounded-[6px] border border-line bg-inset p-4 sm:grid-cols-3">
              <div>
                <p className="font-mono text-[11px] text-ink-muted">Repository</p>
                <p className="mt-0.5 truncate font-mono text-[12px] font-medium text-ink">
                  {pendingRepo.fullName}
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] text-ink-muted">Branch</p>
                <p className="mt-0.5 font-mono text-[12px] font-medium text-ink">
                  main
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] text-ink-muted">Status</p>
                <p className="mt-0.5 inline-flex items-center gap-1.5 font-mono text-[12px] font-medium text-brand">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                  Connecting
                </p>
              </div>
            </div>

            <ul className="space-y-3">
              {PIPELINE_STEPS.map((step) => (
                <li
                  key={step.label}
                  className="flex items-center justify-between gap-3 rounded-[6px] border border-line bg-surface px-3.5 py-2.5 text-[13px]"
                >
                  <div className="flex items-center gap-2.5">
                    {step.status === 'completed' && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                    )}
                    {step.status === 'in_progress' && (
                      <Loader2 className="h-4 w-4 shrink-0 animate-spin text-brand" />
                    )}
                    {step.status === 'queued' && (
                      <Clock className="h-4 w-4 shrink-0 text-ink-placeholder" />
                    )}
                    <span
                      className={
                        step.status === 'queued'
                          ? 'text-ink-muted'
                          : 'font-medium text-ink'
                      }
                    >
                      {step.label}
                    </span>
                  </div>
                  <span
                    className={`shrink-0 font-mono text-[11px] ${
                      step.status === 'completed'
                        ? 'text-success'
                        : step.status === 'in_progress'
                          ? 'text-brand'
                          : 'text-ink-muted'
                    }`}
                  >
                    {step.status === 'completed'
                      ? 'Completed'
                      : step.status === 'in_progress'
                        ? 'In-progress'
                        : 'Queued'}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <div className="mb-1.5 flex items-center justify-between font-mono text-[11px]">
                <span className="text-ink-muted">Initial repository mapping</span>
                <span className="font-medium text-ink">65%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-[4px] bg-inset">
                <div className="h-full w-[65%] bg-brand" />
              </div>
            </div>

            <p className="mt-5 rounded-[6px] border border-line bg-inset px-3.5 py-2.5 text-[12px] leading-5 text-ink-secondary">
              ChangeGuard prepares a basic understanding of your project once. For
              future pull requests, it focuses on changed files and related modules
              instead of checking the entire project again. (Preview simulation — no
              GitHub API call is made yet.)
            </p>
          </section>
        ) : (
          <section className="w-full max-w-[560px] rounded-[8px] border border-line bg-surface p-8 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-[8px] border border-success-border bg-success-bg text-success">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h1 className="text-[20px] font-semibold tracking-[-0.015em] text-ink">
              Repository analysis is ready
            </h1>
            <p className="mt-1.5 text-[14px] text-ink-muted">
              Your repository is connected and ready for monitoring (preview mode).
            </p>

            <div className="my-6 grid grid-cols-1 gap-3 rounded-[6px] border border-line bg-inset p-4 text-left sm:grid-cols-3">
              <div>
                <p className="font-mono text-[11px] text-ink-muted">Repository</p>
                <p className="mt-0.5 truncate font-mono text-[12px] font-medium text-ink">
                  {pendingRepo.fullName}
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] text-ink-muted">Branch</p>
                <p className="mt-0.5 font-mono text-[12px] font-medium text-ink">
                  main
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] text-ink-muted">Monitoring</p>
                <p className="mt-0.5 font-mono text-[12px] font-medium text-success">
                  Active (Preview)
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleGoToOverview}
              className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-[8px] bg-brand px-4 text-[14px] font-medium text-white transition-colors hover:bg-brand-hover active:bg-brand-active"
            >
              <span>Go to Overview</span>
              <span aria-hidden="true">→</span>
            </button>
          </section>
        )}
      </div>
    </div>
  );
}