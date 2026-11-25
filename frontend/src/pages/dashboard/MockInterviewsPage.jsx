import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Mic, Sparkles, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { apiClient, getApiErrorMessage } from '../../api/client.js';
import { LoadingSpinner } from '../../components/common/LoadingSpinner.jsx';
import { useToast } from '../../context/ToastContext.jsx';

export function MockInterviewsPage() {
  const [params] = useSearchParams();
  const [interviews, setInterviews] = useState([]);
  const [careers, setCareers] = useState({ roles: [], examinations: [] });
  const [targetId, setTargetId] = useState(params.get('targetId') || '');
  const [roundType, setRoundType] = useState('');
  const [responses, setResponses] = useState({});
  const [evaluations, setEvaluations] = useState({});
  const [showSample, setShowSample] = useState({});
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    Promise.all([
      apiClient.get('/interviews', {
        params: {
          ...(targetId ? { targetId } : {}),
          ...(roundType ? { roundType } : {}),
        },
      }),
      apiClient.get('/careers'),
    ])
      .then(([iRes, cRes]) => {
        setInterviews(iRes.data.interviews || []);
        setCareers(cRes.data);
      })
      .catch((err) => showToast(getApiErrorMessage(err), 'error'))
      .finally(() => setLoading(false));
  }, [targetId, roundType, showToast]);

  const handleEvaluate = async (id) => {
    const userAnswer = responses[id] || '';
    setEvaluations((prev) => ({ ...prev, [id]: { loading: true, result: null } }));
    try {
      const res = await apiClient.post(`/interviews/${id}/evaluate`, { userAnswer });
      setEvaluations((prev) => ({
        ...prev,
        [id]: { loading: false, result: res.data },
      }));
      setInterviews((prev) =>
        prev.map((item) => (item._id === id ? { ...item, isPracticed: true } : item))
      );
      showToast('Interview answer evaluated!', 'success');
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
      setEvaluations((prev) => ({ ...prev, [id]: { loading: false, result: null } }));
    }
  };

  if (loading) return <LoadingSpinner label="Loading mock interview rounds..." />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Mock Interview Practice
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Practice role-specific Technical and HR questions with AI-assisted evaluation and sample answers.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <select
            value={targetId}
            onChange={(e) => setTargetId(e.target.value)}
            className="input-field w-auto"
          >
            <option value="">All Roles & Exams</option>
            <optgroup label="Software Roles">
              {careers.roles.map((r) => (
                <option key={r._id} value={r._id}>
                  {r.name}
                </option>
              ))}
            </optgroup>
            <optgroup label="Government Exams">
              {careers.examinations.map((ex) => (
                <option key={ex._id} value={ex._id}>
                  {ex.name}
                </option>
              ))}
            </optgroup>
          </select>

          <select
            value={roundType}
            onChange={(e) => setRoundType(e.target.value)}
            className="input-field w-auto"
          >
            <option value="">All Rounds</option>
            <option value="Technical">Technical</option>
            <option value="HR">HR</option>
            <option value="System & Problem Solving">System & Problem Solving</option>
            <option value="Personality Test">Personality Test</option>
          </select>
        </div>
      </div>

      <div className="space-y-5">
        {interviews.map((item) => {
          const evalState = evaluations[item._id];
          const sampleVisible = showSample[item._id];

          return (
            <div key={item._id} className="card-surface p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                    {item.targetName}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {item.roundType} Round
                  </span>
                  <span className="text-xs uppercase font-semibold text-slate-400">
                    {item.difficulty}
                  </span>
                </div>
                {item.isPracticed && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
                    <CheckCircle2 className="w-4 h-4" /> Practiced
                  </span>
                )}
              </div>

              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-start gap-2">
                  <Mic className="w-4 h-4 text-indigo-600 mt-1 shrink-0" />
                  <span>{item.question}</span>
                </h2>
              </div>

              <textarea
                rows={4}
                value={responses[item._id] || ''}
                onChange={(e) =>
                  setResponses((prev) => ({ ...prev, [item._id]: e.target.value }))
                }
                placeholder="Type your interview answer here as you would speak it..."
                className="input-field"
              />

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleEvaluate(item._id)}
                  disabled={evalState?.loading}
                  className="btn-primary text-xs"
                >
                  <Sparkles className="w-4 h-4" />
                  {evalState?.loading ? 'Evaluating...' : 'Evaluate My Answer'}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setShowSample((prev) => ({ ...prev, [item._id]: !prev[item._id] }))
                  }
                  className="btn-secondary text-xs"
                >
                  {sampleVisible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  {sampleVisible ? 'Hide Sample Answer' : 'View Sample Answer & Tips'}
                </button>
              </div>

              {evalState?.result && (
                <div className="p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 space-y-2.5 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-indigo-900 dark:text-indigo-200">
                      Evaluation: {evalState.result.evaluation.verdict}
                    </span>
                    <span className="font-extrabold text-indigo-700 dark:text-indigo-300">
                      Score: {evalState.result.evaluation.score}/100
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300">
                    {evalState.result.evaluation.feedback}
                  </p>
                  {evalState.result.evaluation.strengths?.length > 0 && (
                    <div className="text-xs text-emerald-700 dark:text-emerald-300">
                      <strong>Strengths:</strong>{' '}
                      {evalState.result.evaluation.strengths.join(' · ')}
                    </div>
                  )}
                  {evalState.result.evaluation.improvements?.length > 0 && (
                    <div className="text-xs text-amber-700 dark:text-amber-300">
                      <strong>Improve:</strong>{' '}
                      {evalState.result.evaluation.improvements.join(' · ')}
                    </div>
                  )}
                </div>
              )}

              {sampleVisible && (
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Model Answer
                  </p>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {item.sampleAnswer}
                  </p>
                  {item.tips?.length > 0 && (
                    <div className="pt-2 text-xs text-slate-600 dark:text-slate-400">
                      <strong>Interview Tips:</strong> {item.tips.join(' • ')}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
