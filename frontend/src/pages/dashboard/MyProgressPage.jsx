import { useEffect, useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  Cell,
} from 'recharts';
import { Award, TrendingUp, CheckCircle2, Flame } from 'lucide-react';
import { apiClient, getApiErrorMessage } from '../../api/client.js';
import { LoadingSpinner } from '../../components/common/LoadingSpinner.jsx';
import { TopicStatusBadge } from '../../components/common/TopicStatusBadge.jsx';
import { useToast } from '../../context/ToastContext.jsx';

export function MyProgressPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    apiClient
      .get('/analytics/progress')
      .then((res) => setData(res.data))
      .catch((err) => showToast(getApiErrorMessage(err), 'error'))
      .finally(() => setLoading(false));
  }, [showToast]);

  if (loading) return <LoadingSpinner label="Loading progress analytics..." />;
  if (!data) return null;

  const { summary, scoreTrend, topicStats, recoveredTopics } = data;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          My Preparation Progress
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Track score trends, topic mastery recovery, learning completion, and daily consistency.
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Quizzes', value: summary.totalQuizzesAttempted, icon: Award },
          { label: 'Average / Highest', value: `${summary.averageScore}% / ${summary.highestScore}%`, icon: TrendingUp },
          {
            label: 'Learning Completion',
            value: `${summary.learningCompletionPercentage}% (${summary.completedMaterialsCount}/${summary.totalMaterialsCount})`,
            icon: CheckCircle2,
          },
          {
            label: 'Streak & Recovered',
            value: `${summary.currentStreakDays}d · ${summary.recoveredTopicsCount} recovered`,
            icon: Flame,
          },
        ].map((card) => (
          <div key={card.label} className="card-surface p-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">{card.label}</p>
              <p className="text-xl font-bold text-slate-900 dark:text-white mt-1">{card.value}</p>
            </div>
            <card.icon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card-surface p-5">
          <h2 className="font-bold text-slate-900 dark:text-white mb-4">Quiz Score Trend</h2>
          {scoreTrend.length === 0 ? (
            <p className="text-sm text-slate-500 py-12 text-center">
              Complete at least one quiz to visualize your score trajectory.
            </p>
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={scoreTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.25} />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="score"
                    stroke="#4f46e5"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="card-surface p-5">
          <h2 className="font-bold text-slate-900 dark:text-white mb-4">
            Topic Accuracy Overview (%)
          </h2>
          {topicStats.length === 0 ? (
            <p className="text-sm text-slate-500 py-12 text-center">
              Topic mastery metrics appear here after your first quiz submission.
            </p>
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topicStats.slice(0, 8)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.25} />
                  <XAxis dataKey="topicName" tick={{ fontSize: 10 }} interval={0} angle={-15} textAnchor="end" height={50} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="accuracyPercentage" radius={[6, 6, 0, 0]}>
                    {topicStats.slice(0, 8).map((entry, idx) => (
                      <Cell
                        key={idx}
                        fill={
                          entry.status === 'GREEN'
                            ? '#10b981'
                            : entry.status === 'RED'
                            ? '#f43f5e'
                            : '#f59e0b'
                        }
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Topic Table */}
      {topicStats.length > 0 && (
        <div className="card-surface p-5">
          <h2 className="font-bold text-slate-900 dark:text-white mb-4">
            Topic Mastery & Recovery Status
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs uppercase text-slate-500 border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="py-2.5 pr-4">Topic</th>
                  <th className="py-2.5 pr-4">Track</th>
                  <th className="py-2.5 pr-4">Solved</th>
                  <th className="py-2.5 pr-4">Status</th>
                  <th className="py-2.5">Recovery</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {topicStats.map((t) => (
                  <tr key={`${t.targetId}-${t.topicSlug}`}>
                    <td className="py-2.5 pr-4 font-semibold text-slate-900 dark:text-white">
                      {t.topicName}
                    </td>
                    <td className="py-2.5 pr-4 text-xs text-slate-500">{t.targetName}</td>
                    <td className="py-2.5 pr-4">
                      {t.questionsCorrect}/{t.questionsAnswered}
                    </td>
                    <td className="py-2.5 pr-4">
                      <TopicStatusBadge status={t.status} percentage={t.accuracyPercentage} />
                    </td>
                    <td className="py-2.5 text-xs">
                      {t.recovered ? (
                        <span className="text-emerald-600 font-semibold">Recovered to Strong!</span>
                      ) : t.status === 'RED' ? (
                        <span className="text-rose-600 font-semibold">Needs Practice</span>
                      ) : (
                        <span className="text-slate-400">On Track</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {recoveredTopics.length > 0 && (
            <p className="text-xs text-emerald-600 mt-3 font-semibold">
              You have recovered {recoveredTopics.length} previously weak topic(s) into Strong status!
            </p>
          )}
        </div>
      )}
    </div>
  );
}
