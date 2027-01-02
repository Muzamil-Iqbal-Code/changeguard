export type RiskTier = 'high' | 'medium' | 'low';

export type CheckExecutionStatus =
  | 'passed'
  | 'failed'
  | 'skipped'
  | 'could_not_execute'
  | 'not_selected';

export type CheckCategory = 'pytest' | 'static_analysis';

export interface Repository {
  id: string;
  owner: string;
  name: string;
  fullName: string;
  defaultBranch: string;
  language: 'Python';
  testFramework: string;
  testDirectory: string;
  monitoringActive: boolean;
  defaultBudgetSeconds: number;
  lastSyncedAt: string;
}

export interface ChangedFile {
  path: string;
  changeType: 'added' | 'modified' | 'deleted' | 'renamed';
  linesAdded: number;
  linesDeleted: number;
}

export interface PullRequestSummary {
  id: string;
  repositoryId: string;
  prNumber: number;
  title: string;
  author: string;
  sourceBranch: string;
  targetBranch: string;
  baseCommitSha: string;
  headCommitSha: string;
  updatedAt: string;
  changedFiles: ChangedFile[];
  latestReportId: string | null;
}

export interface ContributingFeature {
  name: string;
  value: string;
  direction: 'increases_risk' | 'decreases_risk' | 'neutral';
}

export interface RiskEstimate {
  /** Probabilistic estimate in [0, 1], never proof of a defect. */
  probability: number;
  tier: RiskTier;
  modelVersion: string;
  calibrationNote: string;
  contributingFeatures: ContributingFeature[];
}

export interface LlmObservation {
  providerLabel: string;
  summary: string;
  potentiallySensitiveAreas: string[];
  suggestedFocusNotes: string[];
  /** Explicitly reminds consumers that LLM output is untrusted suggestion text. */
  isUntrustedSuggestion: true;
}

export interface VerificationCheckRecord {
  id: string;
  name: string;
  targetModule: string;
  category: CheckCategory;
  estimatedCostSeconds: number;
  actualDurationSeconds: number | null;
  selected: boolean;
  selectionReason: string;
  status: CheckExecutionStatus;
  details: string;
}

export interface AnalysisReport {
  id: string;
  repositoryId: string;
  pullRequestId: string;
  prNumber: number;
  prTitle: string;
  baseCommitSha: string;
  headCommitSha: string;
  generatedAt: string;
  plannerVersion: string;
  budgetSeconds: number;
  budgetConsumedSeconds: number;
  reviewed: boolean;
  reviewedAt: string | null;
  /** True for local frontend preview data before FastAPI integration. */
  isPreviewFixture: boolean;
  riskEstimate: RiskEstimate;
  llmObservation: LlmObservation | null;
  checks: VerificationCheckRecord[];
  remainingUncertainty: string;
}

export interface DashboardSnapshot {
  isPreviewData: boolean;
  repository: Repository | null;
  pullRequests: PullRequestSummary[];
  reports: AnalysisReport[];
}