import type { CheckExecutionStatus, RiskTier } from '../types/domain';

const BASE =
  'inline-flex items-center rounded-[4px] border px-1.5 py-0.5 font-mono text-[11px] font-medium leading-4';

export function RiskBadge({ tier }: { tier: RiskTier }) {
  if (tier === 'high') {
    return (
      <span className={`${BASE} border-critical-border bg-critical-bg text-critical`}>
        HIGH RISK EST.
      </span>
    );
  }
  if (tier === 'medium') {
    return (
      <span className={`${BASE} border-warning-border bg-warning-bg text-warning`}>
        MEDIUM RISK EST.
      </span>
    );
  }
  return (
    <span className={`${BASE} border-success-border bg-success-bg text-success`}>
      LOW RISK EST.
    </span>
  );
}

export function EvidenceBadge({ status }: { status: CheckExecutionStatus }) {
  switch (status) {
    case 'passed':
      return (
        <span className={`${BASE} border-success-border bg-success-bg text-success`}>
          PASSED
        </span>
      );
    case 'failed':
      return (
        <span className={`${BASE} border-critical-border bg-critical-bg text-critical`}>
          FAILED
        </span>
      );
    case 'skipped':
      return (
        <span className={`${BASE} border-warning-border bg-warning-bg text-warning`}>
          SKIPPED
        </span>
      );
    case 'could_not_execute':
      return (
        <span className={`${BASE} border-critical-border bg-critical-bg text-critical`}>
          ERROR
        </span>
      );
    case 'not_selected':
      return (
        <span className={`${BASE} border-line bg-inset text-ink-muted`}>
          NOT SELECTED
        </span>
      );
  }
}