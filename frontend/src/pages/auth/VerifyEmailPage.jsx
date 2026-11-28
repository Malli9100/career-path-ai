import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, AlertCircle, Smartphone, ArrowRight, Sparkles } from 'lucide-react';
import { PublicNavbar } from '../../components/layout/PublicNavbar.jsx';
import { apiClient, getApiErrorMessage } from '../../api/client.js';

export function VerifyEmailPage() {
  const [params] = useSearchParams();
  const token = params.get('token') || '';
  const [status, setStatus] = useState(token ? 'verifying' : 'missing');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!token) return;
    apiClient
      .post('/auth/verify-email', { token })
      .then((res) => {
        setStatus('success');
        setMessage(res.data.message || 'Email verified successfully! You can now log in.');
      })
      .catch((err) => {
        setStatus('error');
        setMessage(getApiErrorMessage(err));
      });
  }, [token]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <PublicNavbar />
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="card-surface w-full max-w-md p-8 text-center shadow-xl border border-indigo-100 dark:border-indigo-900/30">
          {status === 'verifying' && (
            <div className="py-6 space-y-3">
              <div className="w-12 h-12 rounded-full border-4 border-indigo-600 border-t-transparent animate-spin mx-auto" />
              <p className="text-base font-semibold text-slate-800 dark:text-slate-200">
                Confirming your email address...
              </p>
              <p className="text-xs text-slate-500">Works across both mobile and desktop browsers</p>
            </div>
          )}

          {status === 'success' && (
            <div className="space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto ring-8 ring-emerald-50/50 dark:ring-emerald-950/20">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                Email Confirmed!
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {message}
              </p>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-left text-xs text-slate-600 dark:text-slate-400 flex items-center gap-2.5">
                <Smartphone className="w-5 h-5 text-indigo-600 shrink-0" />
                <span>
                  Your account is now fully active. You can log in from this phone or any device with your registered credentials.
                </span>
              </div>

              <div className="pt-2">
                <Link to="/login" className="btn-primary w-full py-3 text-sm">
                  Log In to CareerPath AI <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
          )}

          {(status === 'error' || status === 'missing') && (
            <div className="space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto ring-8 ring-rose-50/50 dark:ring-rose-950/20">
                <AlertCircle className="w-9 h-9" />
              </div>
              <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                Verification Failed
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {message || 'The verification link is invalid, already used, or expired.'}
              </p>
              <div className="pt-2 flex flex-col gap-2">
                <Link to="/login" className="btn-primary w-full text-xs py-2.5">
                  Try Logging In
                </Link>
                <Link to="/register" className="btn-secondary w-full text-xs py-2.5">
                  Register Again
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
