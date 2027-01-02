import { useState, type SubmitEventHandler } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthCard } from '../components/AuthCard';

interface SignUpValues {
  fullname: string;
  email: string;
  password: string;
  confirmPassword: string;
}

type SignUpErrors = Partial<Record<keyof SignUpValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INPUT_BASE =
  'h-9 w-full rounded-[6px] border bg-surface px-2.5 text-[14px] text-ink placeholder:text-ink-placeholder focus:outline-1 focus:-outline-offset-1';
const INPUT_NORMAL =
  'border-line-strong focus:border-brand focus:outline-brand';
const INPUT_ERROR =
  'border-critical focus:border-critical focus:outline-critical';

function validateSignUp(values: SignUpValues): SignUpErrors {
  const nextErrors: SignUpErrors = {};

  if (!values.fullname.trim()) {
    nextErrors.fullname = 'This field is required.';
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    nextErrors.email = 'Enter a valid email address.';
  }
  if (!values.password) {
    nextErrors.password = 'This field is required.';
  }
  if (!values.confirmPassword || values.confirmPassword !== values.password) {
    nextErrors.confirmPassword = 'Passwords do not match.';
  }

  return nextErrors;
}

export function SignUpPage() {
  const navigate = useNavigate();
  const [values, setValues] = useState<SignUpValues>({
    fullname: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<SignUpErrors>({});

  const updateField = (field: keyof SignUpValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit: SubmitEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    const nextErrors = validateSignUp(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // Preview-only navigation: no account is created or persisted yet.
    void navigate('/');
  };

  const loadStitchErrorState = () => {
    const sampleInvalid: SignUpValues = {
      fullname: '',
      email: 'alex.mercer@',
      password: 'preview-password-12',
      confirmPassword: 'preview-password-10',
    };
    setValues(sampleInvalid);
    setErrors(validateSignUp(sampleInvalid));
  };

  const resetForm = () => {
    setValues({ fullname: '', email: '', password: '', confirmPassword: '' });
    setErrors({});
  };

  return (
    <AuthCard
      title="Create your ChangeGuard account"
      subtitle="Monitor your code changes and understand what needs testing."
      footer={
        <>
          Already have an account?{' '}
          <Link
            to="/auth/sign-in"
            className="ml-1 font-medium text-brand hover:underline"
          >
            Sign in
          </Link>
        </>
      }
      belowCard={
        <div className="flex items-center justify-center gap-4 text-[12px] text-ink-muted">
          <button
            type="button"
            onClick={loadStitchErrorState}
            className="cursor-pointer hover:text-brand hover:underline"
          >
            Preview validation errors
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={resetForm}
            className="cursor-pointer hover:text-brand hover:underline"
          >
            Reset form
          </button>
        </div>
      }
    >
      <form className="space-y-4" onSubmit={handleSubmit} noValidate>
        <div>
          <label
            htmlFor="fullname"
            className="mb-1.5 block text-[12px] font-semibold text-ink-secondary"
          >
            Full Name
          </label>
          <input
            id="fullname"
            name="fullname"
            type="text"
            autoComplete="name"
            value={values.fullname}
            onChange={(event) => updateField('fullname', event.target.value)}
            placeholder="Enter your full name"
            aria-invalid={Boolean(errors.fullname)}
            aria-describedby={errors.fullname ? 'signup-fullname-error' : undefined}
            className={`${INPUT_BASE} ${errors.fullname ? INPUT_ERROR : INPUT_NORMAL}`}
          />
          {errors.fullname && (
            <p
              id="signup-fullname-error"
              className="mt-1 text-[12px] text-critical"
            >
              {errors.fullname}
            </p>
          )}
        </div>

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
            value={values.email}
            onChange={(event) => updateField('email', event.target.value)}
            placeholder="Enter your email address"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'signup-email-error' : undefined}
            className={`${INPUT_BASE} ${errors.email ? INPUT_ERROR : INPUT_NORMAL}`}
          />
          {errors.email && (
            <p id="signup-email-error" className="mt-1 text-[12px] text-critical">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-1.5 block text-[12px] font-semibold text-ink-secondary"
          >
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            value={values.password}
            onChange={(event) => updateField('password', event.target.value)}
            placeholder="Create a password"
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? 'signup-password-error' : undefined}
            className={`${INPUT_BASE} ${errors.password ? INPUT_ERROR : INPUT_NORMAL}`}
          />
          {errors.password && (
            <p
              id="signup-password-error"
              className="mt-1 text-[12px] text-critical"
            >
              {errors.password}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="confirm-password"
            className="mb-1.5 block text-[12px] font-semibold text-ink-secondary"
          >
            Confirm Password
          </label>
          <input
            id="confirm-password"
            name="confirm_password"
            type="password"
            autoComplete="new-password"
            value={values.confirmPassword}
            onChange={(event) => updateField('confirmPassword', event.target.value)}
            placeholder="Confirm your password"
            aria-invalid={Boolean(errors.confirmPassword)}
            aria-describedby={
              errors.confirmPassword ? 'signup-confirm-error' : undefined
            }
            className={`${INPUT_BASE} ${
              errors.confirmPassword ? INPUT_ERROR : INPUT_NORMAL
            }`}
          />
          {errors.confirmPassword && (
            <p
              id="signup-confirm-error"
              className="mt-1 text-[12px] text-critical"
            >
              {errors.confirmPassword}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="mt-2 h-9 w-full cursor-pointer rounded-[8px] bg-brand text-[14px] font-medium text-white transition-colors hover:bg-brand-hover active:bg-brand-active"
        >
          Create Account
        </button>
      </form>
    </AuthCard>
  );
}