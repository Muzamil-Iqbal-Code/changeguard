import type { ReactNode } from 'react';
import { Shield } from 'lucide-react';

interface AuthCardProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
  belowCard?: ReactNode;
}

export function AuthCard({
  title,
  subtitle,
  children,
  footer,
  belowCard,
}: AuthCardProps) {
  return (
    <div className="w-full space-y-4">
      <div className="w-full rounded-[8px] border border-line bg-surface p-8">
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-4 inline-flex items-center gap-2">
            <Shield className="h-6 w-6 text-brand" strokeWidth={2} />
            <span className="text-[18px] font-semibold tracking-tight text-ink">
              ChangeGuard
            </span>
          </div>
          <h1 className="text-[20px] font-semibold leading-7 tracking-[-0.015em] text-ink">
            {title}
          </h1>
          <p className="mt-1.5 text-[14px] leading-5 text-ink-muted">
            {subtitle}
          </p>
        </div>

        {children}

        <div className="mt-6 text-center text-[14px] text-ink-muted">
          {footer}
        </div>
      </div>

      <p className="rounded-[6px] border border-warning-border bg-warning-bg px-3 py-2 text-center font-mono text-[11px] text-warning">
        FRONTEND PREVIEW — AUTHENTICATION IS NOT CONNECTED TO A BACKEND
      </p>

      {belowCard}
    </div>
  );
}