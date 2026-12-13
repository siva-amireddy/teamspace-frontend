
import {
  useState,
  type ChangeEvent,
  type SubmitEvent,
} from 'react';

import { registerUser } from '../../services/auth.service';

import type {
  RegisterRequest,
  RegisterField,
  RegisterFieldErrors,
} from '../../types/auth.types';
import { validateRegisterForm } from '../../util/validate-register';
import { getRegisterError } from '../../util/auth-error';

function Register() {
  const [formData, setFormData] = useState<RegisterRequest>({
    name: '',
    email: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [fieldErrors, setFieldErrors] =
    useState<RegisterFieldErrors>({});

  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    const field = name as RegisterField;

    setFormData((previousData) => ({
      ...previousData,
      [field]: value,
    }));

    // Clear the edited field's previous error
    setFieldErrors((previousErrors) => ({
      ...previousErrors,
      [field]: undefined,
    }));

    setFormError('');
    setSuccessMessage('');
  };

  // Handle form submission
  const handleSubmit = async (
    event: SubmitEvent,
  ): Promise<void> => {
    event.preventDefault();

    setFormError('');
    setSuccessMessage('');

    const errors = validateRegisterForm(formData);

    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      await registerUser(formData);

      setSuccessMessage('Account created successfully.');

      setFormData({
        name: '',
        email: '',
        password: '',
      });

      setFieldErrors({});
      setShowPassword(false);

    } catch (error: unknown) {
      const errorDetails = getRegisterError(error);

      setFieldErrors(errorDetails.fieldErrors);
      setFormError(errorDetails.formError);

    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="relative isolate flex min-h-dvh items-center justify-center overflow-x-hidden bg-slate-50 px-4 py-5 sm:px-6">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 -top-32 -z-10 h-80 w-80 rounded-full bg-blue-100/70 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-32 -right-32 -z-10 h-80 w-80 rounded-full bg-indigo-100/70 blur-3xl" />

      {/* Registration card */}
      <section className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/60 sm:p-8">

        {/* Header */}
        <header className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold text-white shadow-sm">
            T
          </div>

          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
            TeamSpace
          </p>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            Create your account
          </h1>

          <p className="mt-1.5 text-sm text-slate-500">
            Join TeamSpace and bring your team together.
          </p>
        </header>

        {/* General API error */}
        {formError && (
          <div
            role="alert"
            className="mb-4 whitespace-pre-line rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700"
          >
            {formError}
          </div>
        )}

        {/* Success message */}
        {successMessage && (
          <div
            role="status"
            className="mb-4 rounded-lg border border-green-200 bg-green-50 px-3 py-2.5 text-sm text-green-700"
          >
            {successMessage}
          </div>
        )}

        {/* Registration form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4"
        >

          {/* Full name */}
          <div>
            <label
              htmlFor="name"
              className="mb-1.5 block text-sm font-semibold text-slate-700"
            >
              Full name
            </label>

            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              autoComplete="name"
              maxLength={100}
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={fieldErrors.name ? 'name-error' : undefined}
              className={`h-11 w-full rounded-lg border bg-white px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-2 ${
                fieldErrors.name
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                  : 'border-slate-300 focus:border-blue-500 focus:ring-blue-100'
              }`}
            />

            {fieldErrors.name && (
              <p
                id="name-error"
                role="alert"
                className="mt-1 text-xs text-red-600"
              >
                {fieldErrors.name}
              </p>
            )}
          </div>

          {/* Email address */}
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-semibold text-slate-700"
            >
              Email address
            </label>

            <input
              type="email"
              id="email"
              name="email"
              placeholder="name@example.com"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              maxLength={255}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? 'email-error' : undefined}
              className={`h-11 w-full rounded-lg border bg-white px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-2 ${
                fieldErrors.email
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                  : 'border-slate-300 focus:border-blue-500 focus:ring-blue-100'
              }`}
            />

            {fieldErrors.email && (
              <p
                id="email-error"
                role="alert"
                className="mt-1 text-xs text-red-600"
              >
                {fieldErrors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm font-semibold text-slate-700"
            >
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="new-password"
                aria-invalid={Boolean(fieldErrors.password)}
                aria-describedby={
                  fieldErrors.password ? 'password-error' : 'password-hint'
                }
                className={`h-11 w-full rounded-lg border bg-white px-3.5 pr-16 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-2 ${
                  fieldErrors.password
                    ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                    : 'border-slate-300 focus:border-blue-500 focus:ring-blue-100'
                }`}
              />

              <button
                type="button"
                onClick={() => setShowPassword((previous) => !previous)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-blue-600 hover:text-blue-700"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>

            {fieldErrors.password ? (
              <p
                id="password-error"
                role="alert"
                className="mt-1 text-xs text-red-600"
              >
                {fieldErrors.password}
              </p>
            ) : (
              <p
                id="password-hint"
                className="mt-1.5 text-xs text-slate-400"
              >
                Use at least 8 characters.
              </p>
            )}
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex h-11 w-full items-center justify-center rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'Creating account...' : 'Create account'}
          </button>

        </form>

        {/* Footer */}
        <footer className="mt-6 border-t border-slate-100 pt-5">
          <p className="text-center text-sm text-slate-600">
            Already have an account?{' '}
            <a
              href="/login"
              className="font-semibold text-blue-600 transition hover:text-blue-700"
            >
              Sign in
            </a>
          </p>
        </footer>

      </section>
    </main>
  );
}

export default Register;
