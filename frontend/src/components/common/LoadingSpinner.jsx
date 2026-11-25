import { Loader2 } from 'lucide-react';

export function LoadingSpinner({ label = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3 text-slate-500 dark:text-slate-400">
      <Loader2 className="w-7 h-7 animate-spin text-indigo-600 dark:text-indigo-400" />
      <p className="text-sm font-medium">{label}</p>
    </div>
  );
}
