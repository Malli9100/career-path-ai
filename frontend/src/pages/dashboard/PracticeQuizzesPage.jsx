import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Play, History, ArrowRight } from 'lucide-react';
import { apiClient, getApiErrorMessage } from '../../api/client.js';
import { LoadingSpinner } from '../../components/common/LoadingSpinner.jsx';
import { useToast } from '../../context/ToastContext.jsx';

export function PracticeQuizzesPage() {
  const [careers, setCareers] = useState({ examinations: [], roles: [] });
  const [history, setHistory] = useState([]);
  const [selected, setSelected] = useState('');
  const [loading, setLoading] = useState(true);
  const [starting, setStarting] = useState(false);
  const { showToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([apiClient.get('/careers'), apiClient.get('/quizzes/history')])
      .then(([cRes, hRes]) => {
        setCareers(cRes.data);
        setHistory(hRes.data.attempts || []);
        if (cRes.data.roles?.length > 0) {
          setSelected(`role:${cRes.data.roles[0]._id}`);
        }
      })
      .catch((err) => showToast(getApiErrorMessage(err), 'error'))
      .finally(() => setLoading(false));
  }, [showToast]);

  const handleLaunch = async (e) => {
    e.preventDefault();
    if (!selected) return;
    const [targetType, targetId] = selected.split(':');
    setStarting(true);
    try {
      const res = await apiClient.post('/quizzes/generate', {
        targetType,
        targetId,
        mode: 'standard',
      });
      navigate(`/quiz/${res.data.attemptId}`, { state: { initialQuiz: res.data } });
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setStarting(false);
    }
  };

  if (loading) return <LoadingSpinner label="Loading quiz engine..." />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Practice Quizzes</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Every quiz draws 10 randomized, role-specific questions with shuffled answer choices.
        </p>
      </div>

      {/* Quick Generator */}
      <form onSubmit={handleLaunch} className="card-surface p-6 flex flex-col sm:flex-row gap-4 items-end">
        <div className="flex-1 w-full">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Select Examination or Software Job Role
          </label>
          <select
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
            className="input-field"
          >
            <optgroup label="Software Job Roles">
              {careers.roles.map((r) => (
                <option key={r._id} value={`role:${r._id}`}>
                  {r.name}
                </option>
              ))}
            </optgroup>
            <optgroup label="Government Examinations">
              {careers.examinations.map((ex) => (
                <option key={ex._id} value={`exam:${ex._id}`}>
                  {ex.name}
                </option>
              ))}
            </optgroup>
          </select>
        </div>

        <button type="submit" disabled={starting} className="btn-primary w-full sm:w-auto py-2.5 px-6">
          <Play className="w-4 h-4" />
          {starting ? 'Generating 10 Questions...' : 'Generate & Start Quiz'}
        </button>
      </form>

      {/* Attempt History */}
      <div className="card-surface p-6">
        <div className="flex items-center gap-2 mb-4">
          <History className="w-5 h-5 text-indigo-600" />
          <h2 className="font-bold text-slate-900 dark:text-white">Previous Quiz Attempts</h2>
        </div>

        {history.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            No completed quizzes yet. Generate your first 10-question assessment above!
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs uppercase text-slate-500 border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="py-3 pr-4">Track / Exam</th>
                  <th className="py-3 pr-4">Mode</th>
                  <th className="py-3 pr-4">Score</th>
                  <th className="py-3 pr-4">Correct / Total</th>
                  <th className="py-3 pr-4">Date</th>
                  <th className="py-3 text-right">Report</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {history.map((att) => (
                  <tr key={att._id}>
                    <td className="py-3 pr-4 font-semibold text-slate-900 dark:text-white">
                      {att.targetName}
                    </td>
                    <td className="py-3 pr-4 text-xs text-slate-500">
                      {att.mode === 'weak_topic_recovery' ? 'Weak-Topic Recovery' : 'Standard'}
                    </td>
                    <td className="py-3 pr-4 font-bold">{att.scorePercentage}%</td>
                    <td className="py-3 pr-4">
                      {att.correctCount} / {att.totalQuestions}
                    </td>
                    <td className="py-3 pr-4 text-xs text-slate-500">
                      {new Date(att.submittedAt).toLocaleDateString()}
                    </td>
                    <td className="py-3 text-right">
                      <Link
                        to={`/quiz-result/${att._id}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                      >
                        View Report <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
