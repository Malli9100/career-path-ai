import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  CheckCircle2,
  XCircle,
  MinusCircle,
  Clock,
  Sparkles,
  RefreshCw,
  BookOpen,
  ArrowLeft,
  Youtube,
  ExternalLink,
} from 'lucide-react';
import { apiClient, getApiErrorMessage } from '../../api/client.js';
import { LoadingSpinner } from '../../components/common/LoadingSpinner.jsx';
import { TopicStatusBadge } from '../../components/common/TopicStatusBadge.jsx';
import { useToast } from '../../context/ToastContext.jsx';

export function QuizResultPage() {
  const { attemptId } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [retaking, setRetaking] = useState(false);
  const [aiExplanations, setAiExplanations] = useState({}); // topicSlug -> { loading, data }

  useEffect(() => {
    apiClient
      .get(`/quizzes/attempts/${attemptId}`)
      .then((res) => {
        if (res.data.status === 'in_progress') {
          navigate(`/quiz/${attemptId}`, { replace: true });
          return;
        }
        setReport(res.data);
      })
      .catch((err) => showToast(getApiErrorMessage(err), 'error'))
      .finally(() => setLoading(false));
  }, [attemptId, navigate, showToast]);

  const handleRetakeWeakTopics = async () => {
    if (!report) return;
    const weakSlugs = report.topicBreakdown
      .filter((t) => t.status === 'RED' || t.status === 'YELLOW')
      .map((t) => t.topicSlug);

    setRetaking(true);
    try {
      const res = await apiClient.post('/quizzes/generate', {
        targetType: report.targetType,
        targetId: report.targetId,
        mode: weakSlugs.length > 0 ? 'weak_topic_recovery' : 'standard',
        focusTopicSlugs: weakSlugs,
      });
      navigate(`/quiz/${res.data.attemptId}`, { state: { initialQuiz: res.data } });
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setRetaking(false);
    }
  };

  const handleExplainTopic = async (tb) => {
    setAiExplanations((prev) => ({ ...prev, [tb.topicSlug]: { loading: true, data: null } }));
    try {
      const res = await apiClient.post('/learning/ai-explain', {
        topicName: tb.topicName,
        targetName: report.targetName,
        topicSlug: tb.topicSlug,
        accuracyPercentage: tb.percentage,
      });
      setAiExplanations((prev) => ({
        ...prev,
        [tb.topicSlug]: { loading: false, data: res.data },
      }));
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
      setAiExplanations((prev) => ({ ...prev, [tb.topicSlug]: { loading: false, data: null } }));
    }
  };

  if (loading) return <LoadingSpinner label="Analyzing your quiz performance..." />;
  if (!report) return null;

  const weakTopics = report.topicBreakdown.filter((t) => t.status === 'RED');
  const formatDuration = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}m ${s}s`;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/practice-quizzes"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-600"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> All Practice Quizzes
        </Link>

        <button onClick={handleRetakeWeakTopics} disabled={retaking} className="btn-primary">
          <RefreshCw className="w-4 h-4" />
          {retaking
            ? 'Generating...'
            : weakTopics.length > 0
            ? 'Retake Weak-Topic Recovery Quiz'
            : 'Attempt Another Randomized Quiz'}
        </button>
      </div>

      {/* Score Summary Card */}
      <div className="card-surface p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Performance Report · {report.targetName}
            </span>
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              {report.scorePercentage}% Score
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Completed on {new Date(report.submittedAt).toLocaleString()}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <p className="text-[11px] text-slate-500">Total Questions</p>
              <p className="text-lg font-bold text-slate-900 dark:text-white">
                {report.totalQuestions}
              </p>
            </div>
            <div className="px-4 py-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800">
              <p className="text-[11px] text-emerald-700 dark:text-emerald-300">Correct</p>
              <p className="text-lg font-bold text-emerald-800 dark:text-emerald-200">
                {report.correctCount}
              </p>
            </div>
            <div className="px-4 py-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800">
              <p className="text-[11px] text-rose-700 dark:text-rose-300">Incorrect</p>
              <p className="text-lg font-bold text-rose-800 dark:text-rose-200">
                {report.incorrectCount}
              </p>
            </div>
            <div className="px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <p className="text-[11px] text-slate-500 flex items-center gap-1">
                <Clock className="w-3 h-3" /> Time Taken
              </p>
              <p className="text-lg font-bold text-slate-900 dark:text-white">
                {formatDuration(report.timeTakenSeconds)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Topic-wise Breakdown & Automatic AI Concept Explanations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card-surface p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              Topic-Wise Mastery & Low-Score Diagnostics
            </h2>
            <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300">
              Auto AI Explanation
            </span>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            Topics where you scored below 75% are diagnosed below with instant concept recovery explanations, common mistakes, and real-world examples.
          </p>

          <div className="space-y-4">
            {report.topicBreakdown.map((tb) => {
              const explanationText =
                aiExplanations[tb.topicSlug]?.data?.explanation || tb.aiExplanation;

              return (
                <div
                  key={tb.topicSlug}
                  className={`p-4 rounded-xl border transition-all ${
                    tb.status === 'RED'
                      ? 'border-rose-200 bg-rose-50/30 dark:border-rose-900/40 dark:bg-rose-950/20'
                      : tb.status === 'YELLOW'
                      ? 'border-amber-200 bg-amber-50/30 dark:border-amber-900/40 dark:bg-amber-950/20'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-100">
                      {tb.topicName}{' '}
                      <span className="text-xs font-normal text-slate-500">
                        ({tb.correct}/{tb.total} Correct)
                      </span>
                    </span>
                    <div className="flex items-center gap-2">
                      <TopicStatusBadge status={tb.status} percentage={tb.percentage} />
                      <button
                        type="button"
                        onClick={() => handleExplainTopic(tb)}
                        className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
                      >
                        <Sparkles className="w-3 h-3" />
                        {explanationText ? 'Regenerate AI' : 'Explain Concept'}
                      </button>
                    </div>
                  </div>

                  <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden mb-3">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        tb.status === 'GREEN'
                          ? 'bg-emerald-500'
                          : tb.status === 'RED'
                          ? 'bg-rose-500'
                          : 'bg-amber-500'
                      }`}
                      style={{ width: `${Math.max(5, tb.percentage)}%` }}
                    />
                  </div>

                  {aiExplanations[tb.topicSlug]?.loading && (
                    <div className="p-3 rounded-lg bg-indigo-50/80 dark:bg-indigo-950/50 text-xs text-indigo-700 dark:text-indigo-300 animate-pulse flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 animate-spin" />
                      Analyzing your performance & generating concept breakdown...
                    </div>
                  )}

                  {explanationText && !aiExplanations[tb.topicSlug]?.loading && (
                    <div className="mt-2.5 p-3.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 shadow-sm">
                      <div className="flex items-center justify-between text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 pb-2 mb-2 border-b border-slate-100 dark:border-slate-800">
                        <span className="flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5" /> Concept Breakdown & Guidance
                        </span>
                        <span className="text-slate-400 font-normal">
                          {tb.aiSource === 'ai' ? 'AI Mentor' : 'Targeted Tutor'}
                        </span>
                      </div>
                      <div className="whitespace-pre-line leading-relaxed">
                        {explanationText}
                      </div>

                      {/* YouTube Video Preparation Recommendation */}
                      {tb.recommendedYoutube?.url && (
                        <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="p-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400">
                              <Youtube className="w-4 h-4" />
                            </span>
                            <div>
                              <p className="font-semibold text-slate-800 dark:text-slate-200">
                                {tb.recommendedYoutube.title || `${tb.topicName} Preparation Guide`}
                              </p>
                              <p className="text-[10px] text-slate-400">
                                Recommended YouTube Tutorial · {tb.recommendedYoutube.channel || 'Video Resource'}
                              </p>
                            </div>
                          </div>
                          <a
                            href={tb.recommendedYoutube.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 hover:text-rose-700 bg-rose-50 dark:bg-rose-950/50 hover:bg-rose-100 px-2.5 py-1.5 rounded-lg transition shrink-0"
                          >
                            Watch Tutorial <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="card-surface p-5 space-y-4">
          <h2 className="font-bold text-slate-900 dark:text-white">
            Personalized Recovery Recommendations
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
            {(report.recommendations || []).map((rec, i) => (
              <li
                key={i}
                className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700"
              >
                {rec}
              </li>
            ))}
          </ul>

          {report.recoveryMaterials?.length > 0 && (
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2.5 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-indigo-600" />
                Recommended Study Guides for Weak/Average Topics
              </h3>
              <div className="space-y-2">
                {report.recoveryMaterials.map((mat) => (
                  <Link
                    key={mat._id}
                    to={`/learning-resources?targetId=${report.targetId}&topic=${mat.topicSlug}`}
                    className="block p-3 rounded-lg border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/40 dark:bg-indigo-950/30 hover:border-indigo-400 transition"
                  >
                    <p className="text-sm font-semibold text-indigo-900 dark:text-indigo-200">
                      {mat.title}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      {mat.summary}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Question-by-Question Review */}
      <div className="card-surface p-6 space-y-5">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Detailed Question Review & Explanations
        </h2>
        <div className="space-y-4">
          {report.questions.map((q) => (
            <div
              key={q.questionId}
              className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-500">
                  Q{q.index + 1} · {q.topicName} ({q.difficulty})
                </span>
                {q.isCorrect ? (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" /> Correct
                  </span>
                ) : q.isUnanswered ? (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                    <MinusCircle className="w-4 h-4" /> Unanswered
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 dark:text-rose-400">
                    <XCircle className="w-4 h-4" /> Incorrect
                  </span>
                )}
              </div>

              <p className="text-sm font-semibold text-slate-900 dark:text-white">{q.prompt}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {q.options.map((opt, idx) => {
                  const isCorrectOpt = idx === q.correctDisplayIndex;
                  const isUserChoice = idx === q.selectedDisplayIndex;
                  let style = 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300';
                  if (isCorrectOpt) {
                    style =
                      'border-emerald-400 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200 dark:border-emerald-700 font-semibold';
                  } else if (isUserChoice && !isCorrectOpt) {
                    style =
                      'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200 dark:border-rose-700';
                  }
                  return (
                    <div key={idx} className={`p-2.5 rounded-lg border ${style}`}>
                      {['A', 'B', 'C', 'D'][idx]}. {opt}
                      {isCorrectOpt && ' ✓'}
                      {isUserChoice && !isCorrectOpt && ' (Your Answer)'}
                    </div>
                  );
                })}
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-lg">
                <strong>Explanation:</strong> {q.explanation}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
