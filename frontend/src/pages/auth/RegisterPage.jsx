import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, ArrowRight, MailCheck, CheckCircle2, Sparkles } from 'lucide-react';
import { PublicNavbar } from '../../components/layout/PublicNavbar.jsx';
import { apiClient, getApiErrorMessage } from '../../api/client.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';

const EDUCATION_LEVELS = [
  'B.Tech 1st Year',
  'B.Tech 2nd Year',
  'B.Tech 3rd Year',
  'B.Tech 4th Year',
  'Graduate',
  'Other',
];

export function RegisterPage() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    educationLevel: 'B.Tech 3rd Year',
    collegeName: '',
    graduationYear: new Date().getFullYear() + 1,
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const { setSession } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [registeredSuccess, setRegisteredSuccess] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState('');
  const [devVerifyToken, setDevVerifyToken] = useState('');

  const [confirmingOnDevice, setConfirmingOnDevice] = useState(false);

  const updateField = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await apiClient.post('/auth/register', {
        ...form,
        graduationYear: Number(form.graduationYear),
      });
      setRegisteredSuccess(true);
      setRegisteredEmail(form.email);
      if (res.data.verificationTokenPreview) {
        setDevVerifyToken(res.data.verificationTokenPreview);
      }
      showToast('Registration successful! Please confirm your email.', 'success');
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleInstantConfirmOnDevice = async () => {
    if (!devVerifyToken) return;
    setConfirmingOnDevice(true);
    try {
      await apiClient.post('/auth/verify-email', { token: devVerifyToken });
      showToast('Email verified successfully! You can now sign in.', 'success');
      navigate('/login');
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setConfirmingOnDevice(false);
    }
  };

  const handleResend = async () => {
    try {
      const res = await apiClient.post('/auth/resend-verification', { email: registeredEmail });
      showToast(res.data.message || 'Verification email resent!', 'success');
      if (res.data.verificationTokenPreview) {
        setDevVerifyToken(res.data.verificationTokenPreview);
      }
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    }
  };

  if (registeredSuccess) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
        <PublicNavbar />
        <div className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="card-surface w-full max-w-lg p-6 sm:p-8 text-center animate-fade-in shadow-xl border border-indigo-100 dark:border-indigo-900/40">
            <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto mb-4 ring-8 ring-indigo-50/50 dark:ring-indigo-950/30">
              <MailCheck className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Check Your Inbox!
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 max-w-md mx-auto">
              We sent a verification link to <strong className="text-indigo-600 dark:text-indigo-400">{registeredEmail}</strong>.
            </p>

            <div className="my-6 p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-left text-xs text-amber-900 dark:text-amber-200 space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm">
                <CheckCircle2 className="w-4 h-4 text-amber-600" /> Confirmation Required Before Login
              </div>
              <p>
                1. Check the inbox (or spam folder) for <strong>{registeredEmail}</strong> on your mobile phone or computer.<br />
                2. Click the <strong>Confirm Email Address</strong> button to activate your account.<br />
                3. If the email has not arrived yet, you can also <strong>confirm immediately on this device below</strong>!
              </p>
            </div>

            {devVerifyToken && (
              <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/40 dark:to-teal-950/40 border border-emerald-300 dark:border-emerald-800 text-left space-y-2 shadow-xs">
                <p className="font-bold text-sm text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Email not received? Confirm Right Here:
                </p>
                <p className="text-xs text-emerald-800 dark:text-emerald-300">
                  Click the button below to verify your email instantly on this device without waiting for your email provider:
                </p>
                <button
                  type="button"
                  onClick={handleInstantConfirmOnDevice}
                  disabled={confirmingOnDevice}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-4 text-xs shadow-sm transition active:scale-[0.99]"
                >
                  <Sparkles className="w-4 h-4" />
                  {confirmingOnDevice ? 'Confirming On This Device...' : 'Click Here To Confirm On This Device & Login'}
                </button>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                type="button"
                onClick={handleResend}
                className="btn-secondary text-xs py-2.5 px-4"
              >
                Resend Email
              </button>
              <Link to="/login" className="btn-primary text-xs py-2.5 px-6">
                Go to Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <PublicNavbar />
      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="card-surface w-full max-w-lg p-6 sm:p-8">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                Create Student Account
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Personalized exam & software role preparation starts here
              </p>
            </div>
          </div>

          {error && (
            <div className="mb-4 rounded-lg border border-rose-200 bg-rose-50 dark:border-rose-800 dark:bg-rose-950/50 px-3.5 py-2.5 text-sm text-rose-700 dark:text-rose-300">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                required
                value={form.fullName}
                onChange={updateField('fullName')}
                placeholder="e.g. Priya Reddy"
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={updateField('email')}
                placeholder="priya@college.edu"
                className="input-field"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Current Education Level
                </label>
                <select
                  value={form.educationLevel}
                  onChange={updateField('educationLevel')}
                  className="input-field"
                >
                  {EDUCATION_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Graduation Year
                </label>
                <input
                  type="number"
                  required
                  min={1990}
                  max={2040}
                  value={form.graduationYear}
                  onChange={updateField('graduationYear')}
                  className="input-field"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                College / University Name
              </label>
              <input
                type="text"
                required
                value={form.collegeName}
                onChange={updateField('collegeName')}
                placeholder="e.g. Andhra University College of Engineering"
                className="input-field"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={form.password}
                  onChange={updateField('password')}
                  placeholder="Min 8 chars, letter + number"
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Confirm Password
                </label>
                <input
                  type="password"
                  required
                  value={form.confirmPassword}
                  onChange={updateField('confirmPassword')}
                  placeholder="Re-enter password"
                  className="input-field"
                />
              </div>
            </div>

            <button type="submit" disabled={submitting} className="btn-primary w-full py-2.5">
              {submitting ? 'Creating Account...' : 'Create Account'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
