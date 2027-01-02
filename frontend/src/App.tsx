import { createBrowserRouter, Link, Outlet } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { Layout } from './components/Layout';
import { WorkspaceProvider } from './context/WorkspaceContext';
import { AddRepositoryPage } from './pages/AddRepositoryPage';
import { OverviewPage } from './pages/OverviewPage';
import { RepoConnectingPage } from './pages/RepoConnectingPage';
import { RepositoriesPage } from './pages/RepositoriesPage';
import { SignInPage } from './pages/SignInPage';
import { SignUpPage } from './pages/SignUpPage';

function MilestonePlaceholder({
  title,
  milestone,
  note,
}: {
  title: string;
  milestone: string;
  note: string;
}) {
  return (
    <div className="rounded-[8px] border border-line bg-surface p-6">
      <span className="inline-block rounded-[4px] border border-line bg-inset px-2 py-0.5 font-mono text-[11px] font-medium text-ink-muted">
        {milestone}
      </span>
      <h1 className="mt-3 text-[20px] font-semibold text-ink">{title}</h1>
      <p className="mt-1.5 text-[14px] text-ink-muted">{note}</p>
      <Link
        to="/"
        className="mt-4 inline-flex h-9 items-center rounded-[8px] border border-line bg-surface px-3 text-[14px] font-medium text-ink-secondary hover:bg-canvas"
      >
        Back to Overview
      </Link>
    </div>
  );
}

function AuthShell() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-canvas p-6">
      <div className="w-full max-w-[440px]">
        <Outlet />
      </div>
    </div>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <OverviewPage /> },
      { path: 'repositories', element: <RepositoriesPage /> },
      { path: 'repositories/new', element: <AddRepositoryPage /> },
      { path: 'repositories/connecting', element: <RepoConnectingPage /> },
      {
        path: 'pull-requests',
        element: (
          <MilestonePlaceholder
            title="Pull Requests"
            milestone="Milestone 4–5"
            note="PR event detection, diff details, risk analysis, and full report states will be built here."
          />
        ),
      },
      {
        path: 'history',
        element: (
          <MilestonePlaceholder
            title="Analysis History"
            milestone="Milestone 6"
            note="Commit-pinned analysis history table tied to exact head SHA, model version, and planner version."
          />
        ),
      },
      {
        path: 'research',
        element: (
          <MilestonePlaceholder
            title="Research Analytics"
            milestone="Post-Experiments"
            note="No experimental runs loaded yet. Precision, Recall, F1, PR-AUC, calibration, baselines, and ablation charts will render only from real experiment outputs."
          />
        ),
      },
      {
        path: 'settings',
        element: (
          <MilestonePlaceholder
            title="Settings"
            milestone="Milestone 6"
            note="Verification budget, test framework settings, and GitHub connection status will be configured here."
          />
        ),
      },
    ],
  },
  {
    path: '/auth',
    element: <AuthShell />,
    children: [
      { path: 'sign-in', element: <SignInPage /> },
      { path: 'sign-up', element: <SignUpPage /> },
    ],
  },
]);

export function App() {
  return (
    <WorkspaceProvider>
      <RouterProvider router={router} />
    </WorkspaceProvider>
  );
}