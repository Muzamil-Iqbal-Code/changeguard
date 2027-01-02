import { useState, type SubmitEventHandler } from 'react';
import { useNavigate } from 'react-router';
import { AlertCircle, Lock } from 'lucide-react';
import { validateAndParseGitHubUrl } from '../services/api';

type FormVisualState = 'default' | 'format_error' | 'permission_error';

const DEFAULT_HELPER =
  'ChangeGuard only reads your repository files and pull-request history. It will not create, modify, or push code.';

export function AddRepositoryPage() {
  const navigate = useNavigate();
  const [urlInput, setUrlInput] = useState('');
  const [visualState, setVisualState] = useState<FormVisualState>('default');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const applyInspectorState = (state: FormVisualState) => {
    setVisualState(state);

    if (state === 'default') {
      setUrlInput('');
      setErrorMessage(null);
      return;
    }

    if (state === 'format_error') {
      setUrlInput('acme-corp/broken-link');
      setErrorMessage('Please enter a valid GitHub repository URL.');
      return;
    }

    setUrlInput('https://github.com/internal-sec/core-vault');
    setErrorMessage(
      'Unable to access this repository. Check the URL and GitHub permissions.',
    );
  };

  const handleSubmit: SubmitEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    const result = validateAndParseGitHubUrl(urlInput);

    if (!result.ok) {
      setVisualState(result.code);
      setErrorMessage(result.message);
      return;
    }

    setVisualState('default');
    setErrorMessage(null);
    void navigate('/repositories/connecting', {
      state: { pendingRepo: result.repo, autoAdvance: true },
    });
  };

  const hasError = visualState !== 'default' && errorMessage !== null;

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-5 py-4">
      {/* Interactive State Inspector */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[8px] border border-line bg-surface p-2">
        <span className="px-2 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
          Interactive State Inspector
        </span>
        <div className="inline-flex rounded-[6px] border border-line bg-inset p-0.5">
          {(
            [
              { id: 'default', label: 'Default State' },
              { id: 'format_error', label: 'Format Error' },
              { id: 'permission_error', label: 'Permission Error' },
            ] as const
          ).map(({ id, label }) => {
            const active = visualState === id;
            const activeTone =
              id === 'default' ? 'text-ink' : 'text-critical';
            return (
              <button
                key={id}
                type="button"
                onClick={() => applyInspectorState(id)}
                className={`cursor-pointer rounded-[4px] px-2.5 py-1 font-mono text-[11px] transition-colors ${
                  active
                    ? `bg-surface font-medium ${activeTone}`
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Card */}
      <section className="rounded-[8px] border border-line bg-surface p-6 md:p-8">
        <div className="mb-6">
          <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
            Source Configuration
          </p>
          <h1 className="mt-1 text-[20px] font-semibold tracking-[-0.015em] text-ink">
            Connect an existing repository
          </h1>
          <p className="mt-1 text-[14px] text-ink-muted">
            Paste the URL of the Python GitHub repository you want ChangeGuard to
            monitor.
          </p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit} noValidate>
          <div>
            <label
              htmlFor="repo-url-input"
              className="mb-1.5 block text-[13px] font-medium text-ink-secondary"
            >
              GitHub Repository URL
            </label>
            <input
              id="repo-url-input"
              name="repository_url"
              type="text"
              value={urlInput}
              onChange={(event) => {
                setUrlInput(event.target.value);
                if (visualState !== 'default') {
                  setVisualState('default');
                  setErrorMessage(null);
                }
              }}
              placeholder="https://github.com/username/repository"
              aria-invalid={hasError}
              aria-describedby="repo-url-helper"
              className={`h-10 w-full rounded-[6px] border bg-surface px-3 font-mono text-[13px] placeholder:text-ink-placeholder focus:outline-1 focus:-outline-offset-1 ${
                hasError
                  ? 'border-critical text-critical focus:border-critical focus:outline-critical'
                  : 'border-line-strong text-ink focus:border-brand focus:outline-brand'
              }`}
            />

            <div
              id="repo-url-helper"
              className="mt-2 flex items-start gap-2 text-[12px]"
            >
              {visualState === 'format_error' ? (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-critical" />
              ) : (
                <Lock
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    visualState === 'permission_error'
                      ? 'text-critical'
                      : 'text-ink-muted'
                  }`}
                />
              )}
              <p className={hasError ? 'text-critical' : 'text-ink-muted'}>
                {errorMessage ?? DEFAULT_HELPER}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] text-ink-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-success-base" />
              Read-only verification (preview)
            </span>
            <button
              type="submit"
              className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-[8px] bg-brand px-4 text-[14px] font-medium text-white transition-colors hover:bg-brand-hover active:bg-brand-active"
            >
              <span>Connect Repository</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </form>

        {/* Example Reference */}
        <div className="mt-6 border-t border-line pt-4">
          <p className="text-[12px] font-medium text-ink-secondary">
            Example reference (click to fill):
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setUrlInput('https://github.com/demo-user/task-manager');
                setVisualState('default');
                setErrorMessage(null);
              }}
              className="cursor-pointer rounded-[4px] border border-line bg-inset px-2.5 py-1 font-mono text-[11px] text-ink-secondary hover:border-brand hover:text-brand"
            >
              https://github.com/demo-user/task-manager
            </button>
            <button
              type="button"
              onClick={() => applyInspectorState('permission_error')}
              className="cursor-pointer rounded-[4px] border border-line bg-inset px-2.5 py-1 font-mono text-[11px] text-ink-muted hover:border-critical-border hover:text-critical"
            >
              Test 403 repo
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}