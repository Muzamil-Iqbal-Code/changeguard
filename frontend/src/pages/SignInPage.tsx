import { useState, type SubmitEventHandler } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthCard } from '../components/AuthCard';

interface SignInErrors {
  email?: string;
  password?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INPUT_BASE =
  'h-9 w-full rounded-[6px] border bg-surface px-2.5 text-[14px] text-ink placeholder:text-ink-placeholder focus:outline-1 focus:-outline-offset-1';
const INPUT_NORMAL =
  'border-line-strong focus:border-brand focus:outline-brand';
const INPUT_ERROR =
  'border-critical focus:border-critical focus:outline-critical';

export function SignInPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<SignInErrors>({});
  const [showResetNotice, setShowResetNotice] = useState(false);

  const handleSubmit: SubmitEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    const nextErrors: SignInErrors = {};

    if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!password) {
      nextErrors.password = 'This field is required.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // Preview-only navigation: no real session or backend authentication yet.
    void navigate('/');
  };

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Sign in to continue monitoring your repository."
      footer={
        <>
          Don&apos;t have an account?{' '}
          <Link
            to="/auth/sign-up"
            className="font-medium text-brand hover:underline"
          >
            Create account
          </Link>
        </>
      }
      belowCard={
        <p className="text-center text-[12px] text-ink-muted">
          <Link to="/" className="hover:text-brand hover:underline">
            Return to Overview shell
          </Link>
        </p>
      }
    >
      <form className="space-y-4" onSubmit={handleSubmit} noValidate>
        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-[12px] font-semibold text-ink-secondary"
          >
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            placeholder="Enter your email address"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'signin-email-error' : undefined}
            className={`${INPUT_BASE} ${errors.email ? INPUT_ERROR : INPUT_NORMAL}`}
          />
          {errors.email && (
            <p id="signin-email-error" className="mt-1 text-[12px] text-critical">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="password"
              className="text-[12px] font-semibold text-ink-secondary"
            >
              Password
            </label>
            <button
              type="button"
              onClick={() => setShowResetNotice((prev) => !prev)}
              className="text-[12px] text-brand hover:underline"
            >
              Forgot password?
            </button>
          </div>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              if (errors.password) {
                setErrors((prev) => ({ ...prev, password: undefined }));
              }
            }}
            placeholder="Enter your password"
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? 'signin-password-error' : undefined}
            className={`${INPUT_BASE} ${errors.password ? INPUT_ERROR : INPUT_NORMAL}`}
          />
          {errors.password && (
            <p
              id="signin-password-error"
              className="mt-1 text-[12px] text-critical"
            >
              {errors.password}
            </p>
          )}
        </div>

        {showResetNotice && (
          <div
            role="status"
            className="rounded-[6px] border border-line bg-inset px-3 py-2 text-[12px] text-ink-secondary"
          >
            Password reset is not available yet — backend authentication is planned
            for Phase 2.
          </div>
        )}

        <button
          type="submit"
          className="mt-1 h-9 w-full cursor-pointer rounded-[8px] bg-brand text-[14px] font-medium text-white transition-colors hover:bg-brand-hover active:bg-brand-active"
        >
          Sign In
        </button>
      </form>
    </AuthCard>
  );
}