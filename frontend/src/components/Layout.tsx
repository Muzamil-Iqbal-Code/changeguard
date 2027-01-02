import { useState, type ComponentType } from 'react';
import { Link, Outlet, useLocation } from 'react-router';
import {
  Activity,
  FolderGit2,
  FolderOff,
  GitPullRequest,
  History,
  LayoutDashboard,
  Menu,
  Settings,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';

interface NavItem {
  to: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Overview', icon: LayoutDashboard },
  { to: '/repositories', label: 'Repositories', icon: FolderGit2 },
  { to: '/pull-requests', label: 'Pull Requests', icon: GitPullRequest },
  { to: '/history', label: 'Analysis History', icon: History },
  { to: '/research', label: 'Research Analytics', icon: Activity },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export function Layout() {
  const location = useLocation();
  const { repository } = useWorkspace();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const repoBadge = repository ? (
    <div>
      <p className="mt-1 truncate font-mono text-[12px] text-ink">
        {repository.fullName}
      </p>
      <span className="mt-1.5 inline-block rounded-[4px] border border-line bg-inset px-1.5 py-0.5 font-mono text-[11px] text-ink-muted">
        {repository.defaultBranch} · {repository.language}
      </span>
    </div>
  ) : (
    <div className="mt-1.5 flex items-center gap-2 rounded-[6px] border border-dashed border-line-strong bg-canvas px-2.5 py-1.5 text-ink-muted">
      <FolderOff className="h-3.5 w-3.5 shrink-0" />
      <span className="font-mono text-[11px]">No repository connected</span>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-canvas text-ink">
      {/* Desktop Left Rail (240px) */}
      <aside className="hidden w-[240px] shrink-0 flex-col border-r border-line bg-surface lg:flex">
        <div className="flex h-14 items-center gap-2 border-b border-line px-4">
          <ShieldCheck className="h-5 w-5 text-brand" />
          <span className="text-[15px] font-semibold tracking-tight text-ink">
            ChangeGuard
          </span>
        </div>

        <div className="border-b border-line px-4 py-3">
          <p className="text-[11px] font-medium uppercase tracking-wider text-ink-muted">
            Active Repository
          </p>
          {repoBadge}
        </div>

        <nav className="flex-1 space-y-1 p-3" aria-label="Primary navigation">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className={`flex h-9 items-center gap-2.5 rounded-[6px] px-3 text-[14px] font-medium transition-colors ${
                isActive(to)
                  ? 'bg-inset text-brand'
                  : 'text-ink-secondary hover:bg-canvas hover:text-ink'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        <div className="border-t border-line px-4 py-3 text-[12px] text-ink-muted">
          <p className="font-medium text-ink-secondary">Auth Views</p>
          <div className="mt-1.5 flex gap-3">
            <Link to="/auth/sign-in" className="hover:text-brand">
              Sign In
            </Link>
            <Link to="/auth/sign-up" className="hover:text-brand">
              Sign Up
            </Link>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 flex lg:hidden"
          style={{ backgroundColor: 'rgba(15, 23, 42, 0.2)' }}
        >
          <aside className="flex w-[240px] flex-col border-r border-line bg-surface">
            <div className="flex h-14 items-center justify-between border-b border-line px-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-brand" />
                <span className="text-[15px] font-semibold">ChangeGuard</span>
              </div>
              <button
                type="button"
                aria-label="Close navigation"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-[6px] p-1 text-ink-muted hover:bg-canvas"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="border-b border-line px-4 py-3">
              <p className="text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                Active Repository
              </p>
              {repoBadge}
            </div>
            <nav className="flex-1 space-y-1 p-3" aria-label="Mobile navigation">
              {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex h-9 items-center gap-2.5 rounded-[6px] px-3 text-[14px] font-medium ${
                    isActive(to)
                      ? 'bg-inset text-brand'
                      : 'text-ink-secondary hover:bg-canvas hover:text-ink'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{label}</span>
                </Link>
              ))}
            </nav>
          </aside>
          <button
            type="button"
            aria-label="Close overlay"
            className="flex-1"
            onClick={() => setMobileMenuOpen(false)}
          />
        </div>
      )}

      {/* Main Content Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center justify-between border-b border-line bg-surface px-4 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open navigation"
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-[6px] border border-line p-1.5 text-ink-secondary hover:bg-canvas lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="font-mono text-[12px] text-ink-muted">
              frontend / milestone-3-onboarding
            </span>
          </div>
          <span className="rounded-[4px] border border-warning-border bg-warning-bg px-2 py-0.5 font-mono text-[11px] font-medium text-warning">
            PREVIEW FIXTURE DATA — NO BACKEND
          </span>
        </header>

        <main className="mx-auto w-full max-w-[1200px] flex-1 p-4 md:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}