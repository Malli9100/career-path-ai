import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, AlertCircle } from 'lucide-react';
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
        setMessage(res.data.message);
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
        <div className="card-surface w-full max-w-md p-8 text-center">
          {status === 'verifying' && (
            <p className="text-sm text-slate-600 dark:text-slate-300">Verifying your email...</p>
          )}
          {status === 'success' && (
            <>
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">Email Verified</h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">{message}</p>
              <Link to="/login" className="btn-primary mt-6 inline-flex">
                Proceed to Login
              </Link>
            </>
          )}
          {(status === 'error' || status === 'missing') && (
            <>
              <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-3" />
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                Verification Failed
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                {message || 'Verification token is missing or invalid.'}
              </p>
              <Link to="/login" className="btn-secondary mt-6 inline-flex">
                Back to Login
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
