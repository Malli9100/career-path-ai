import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  Clock,
  Flag,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { apiClient, getApiErrorMessage } from '../../api/client.js';
import { LoadingSpinner } from '../../components/common/LoadingSpinner.jsx';
import { useToast } from '../../context/ToastContext.jsx';

export function QuizPage() {
  const { attemptId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [quiz, setQuiz] = useState(location.state?.initialQuiz || null);
  const [loading, setLoading] = useState(!location.state?.initialQuiz);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({}); // questionId -> selectedDisplayIndex
  const [reviewFlags, setReviewFlags] = useState({}); // questionId -> boolean
  const [secondsLeft, setSecondsLeft] = useState(900);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const submittedRef = useRef(false);

  useEffect(() => {
    if (quiz) {
      const elapsed = Math.floor((Date.now() - new Date(quiz.startedAt).getTime()) / 1000);
      setSecondsLeft(Math.max(10, (quiz.durationSeconds || 900) - elapsed));
      return;
    }

    apiClient
      .get(`/quizzes/attempts/${attemptId}`)
      .then((res) => {
        if (res.data.status === 'submitted') {
          navigate(`/quiz-result/${attemptId}`, { replace: true });
          return;
        }
        setQuiz(res.data);
        const elapsed = Math.floor((Date.now() - new Date(res.data.startedAt).getTime()) / 1000);
        setSecondsLeft(Math.max(10, (res.data.durationSeconds || 900) - elapsed));
      })
      .catch((err) => {
        showToast(getApiErrorMessage(err), 'error');
        navigate('/practice-quizzes');
      })
      .finally(() => setLoading(false));
  }, [attemptId, quiz, navigate, showToast]);

  const handleSubmit = useCallback(
    async (isAuto = false) => {
      if (!quiz || submittedRef.current) return;
      submittedRef.current = true;
      setSubmitting(true);
      setConfirmOpen(false);

      const elapsed = Math.max(
        1,
        Math.round((Date.now() - new Date(quiz.startedAt).getTime()) / 1000)
      );

      const payload = {
        timeTakenSeconds: elapsed,
        answers: quiz.questions.map((q) => ({
          questionId: q.questionId,
          selectedDisplayIndex:
            answers[q.questionId] !== undefined ? answers[q.questionId] : null,
          markedForReview: Boolean(reviewFlags[q.questionId]),
        })),
      };

      try {
        await apiClient.post(`/quizzes/attempts/${attemptId}/submit`, payload);
        showToast(
          isAuto ? 'Time is up! Quiz submitted automatically.' : 'Quiz submitted successfully!',
          'success'
        );
        navigate(`/quiz-result/${attemptId}`, { replace: true });
      } catch (err) {
        submittedRef.current = false;
        setSubmitting(false);
        showToast(getApiErrorMessage(err), 'error');
      }
    },
    [quiz, answers, reviewFlags, attemptId, navigate, showToast]
  );

  useEffect(() => {
    if (!quiz) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [quiz, handleSubmit]);

  if (loading || !quiz) return <LoadingSpinner label="Preparing your randomized quiz..." />;

  const questions = quiz.questions || [];
  const currentQ = questions[currentIdx];
  const answeredCount = questions.filter((q) => answers[q.questionId] !== undefined).length;
  const reviewCount = questions.filter((q) => reviewFlags[q.questionId]).length;

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const selectOption = (optIndex) => {
    setAnswers((prev) => ({ ...prev, [currentQ.questionId]: optIndex }));
  };

  const clearSelection = () => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[currentQ.questionId];
      return next;
    });
  };

  const toggleReview = () => {
    setReviewFlags((prev) => ({
      ...prev,
      [currentQ.questionId]: !prev[currentQ.questionId],
    }));
  };

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="card-surface p-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            {quiz.mode === 'weak_topic_recovery' ? 'Weak-Topic Recovery Quiz' : 'Personalized Assessment'}
          </span>
          <h1 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            {quiz.targetName}
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <div
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg font-mono text-sm font-bold border ${
              secondsLeft <= 120
                ? 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800'
                : 'bg-slate-100 text-slate-800 border-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>{formatTime(secondsLeft)}</span>
          </div>

          <button
            onClick={() => setConfirmOpen(true)}
            disabled={submitting}
            className="btn-primary"
          >
            <CheckCircle2 className="w-4 h-4" />
            Submit Quiz
          </button>
        </div>
      </div>

      {/* Main Split */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Question Card */}
        <div className="lg:col-span-3 card-surface p-6 flex flex-col justify-between min-h-[420px]">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-bold">
                  Question {currentIdx + 1} of {questions.length}
                </span>
                <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-medium">
                  {currentQ.topicName}
                </span>
                <span className="px-2 py-0.5 rounded text-[11px] uppercase font-semibold bg-slate-100 dark:bg-slate-800 text-slate-500">
                  {currentQ.difficulty}
                </span>
              </div>

              <button
                type="button"
                onClick={toggleReview}
                className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border transition ${
                  reviewFlags[currentQ.questionId]
                    ? 'bg-amber-50 text-amber-800 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-700'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                {reviewFlags[currentQ.questionId] ? 'Marked for Review' : 'Mark for Review'}
              </button>
            </div>

            <h2 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white mt-5 leading-relaxed">
              {currentQ.prompt}
            </h2>

            <div className="mt-6 space-y-3">
              {currentQ.options.map((optText, optIdx) => {
                const selected = answers[currentQ.questionId] === optIdx;
                const letter = ['A', 'B', 'C', 'D'][optIdx];
                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() => selectOption(optIdx)}
                    className={`w-full text-left p-4 rounded-xl border flex items-start gap-3.5 transition ${
                      selected
                        ? 'border-indigo-600 bg-indigo-50/80 dark:bg-indigo-950/50 dark:border-indigo-500 ring-2 ring-indigo-500/20'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                        selected
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {letter}
                    </span>
                    <span className="text-sm text-slate-800 dark:text-slate-200 pt-0.5">
                      {optText}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={clearSelection}
              disabled={answers[currentQ.questionId] === undefined}
              className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 disabled:opacity-40"
            >
              Clear Response
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                disabled={currentIdx === 0}
                className="btn-secondary"
              >
                <ChevronLeft className="w-4 h-4" /> Previous
              </button>
              {currentIdx < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                  className="btn-primary"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmOpen(true)}
                  className="btn-primary"
                >
                  Finish & Submit
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Question Navigation Palette */}
        <div className="card-surface p-5 h-fit">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-3">
            Question Navigator
          </h3>
          <div className="grid grid-cols-5 gap-2">
            {questions.map((q, idx) => {
              const isAnswered = answers[q.questionId] !== undefined;
              const isMarked = Boolean(reviewFlags[q.questionId]);
              const isCurrent = idx === currentIdx;

              let cls =
                'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700';
              if (isMarked) {
                cls =
                  'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-700';
              } else if (isAnswered) {
                cls =
                  'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-700';
              }

              return (
                <button
                  key={q.questionId}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-10 rounded-lg border text-xs font-bold transition ${cls} ${
                    isCurrent ? 'ring-2 ring-indigo-600 ring-offset-1 dark:ring-offset-slate-900' : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2 text-xs text-slate-600 dark:text-slate-400">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-emerald-400 inline-block" /> Answered
              </span>
              <span className="font-bold">{answeredCount}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-amber-400 inline-block" /> Marked Review
              </span>
              <span className="font-bold">{reviewCount}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-slate-300 dark:bg-slate-700 inline-block" /> Unanswered
              </span>
              <span className="font-bold">{questions.length - answeredCount}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {confirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="card-surface max-w-md w-full p-6">
            <div className="flex items-center gap-3 mb-3">
              <AlertTriangle className="w-6 h-6 text-amber-500" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Submit Assessment?
              </h3>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              You have answered <strong>{answeredCount}</strong> out of{' '}
              <strong>{questions.length}</strong> questions
              {questions.length - answeredCount > 0
                ? ` (${questions.length - answeredCount} unanswered)`
                : ''}
              . Once submitted, answers cannot be changed.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="btn-secondary"
              >
                Review Answers
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={() => handleSubmit(false)}
                className="btn-primary"
              >
                {submitting ? 'Scoring...' : 'Confirm & Submit'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
