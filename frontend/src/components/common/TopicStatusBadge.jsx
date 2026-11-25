export function TopicStatusBadge({ status, percentage }) {
  const styles = {
    GREEN:
      'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
    YELLOW:
      'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
    RED: 'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800',
  };

  const labels = {
    GREEN: 'Strong',
    YELLOW: 'Average',
    RED: 'Needs Focus',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
        styles[status] || styles.YELLOW
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          status === 'GREEN'
            ? 'bg-emerald-500'
            : status === 'RED'
            ? 'bg-rose-500'
            : 'bg-amber-500'
        }`}
      />
      {labels[status] || status}
      {typeof percentage === 'number' ? ` · ${percentage}%` : ''}
    </span>
  );
}
