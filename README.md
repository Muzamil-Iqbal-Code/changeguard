A project reflect system testng still to be made


# ChangeGuard

Risk-Adaptive Verification and Review of AI-Generated Code Changes Under a Limited Verification Budget (Python / GitHub PRs).

## Repository Layout
- `frontend/` — React + TypeScript + Vite + Tailwind CSS dashboard (Milestone 1: foundation & preview shell)
- `backend/` — Reserved for future FastAPI modular backend
- `experiments/` — Reserved for future dataset construction, baselines, and ablation scripts

## Frontend Local Development (Requires Node.js 22.22+)
```bash
cd frontend
npm install
npx tsc --noEmit
npm run dev