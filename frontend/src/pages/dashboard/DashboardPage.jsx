import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Target,
  TrendingUp,
  Award,
  Flame,
  AlertTriangle,
  CheckCircle2,
  BookOpen,
  Play,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { apiClient, getApiErrorMessage } from '../../api/client.js';
import { LoadingSpinner } from '../../components/common/LoadingSpinner.jsx';
import { TopicStatusBadge } from '../../components/common/TopicStatusBadge.jsx';
import { useToast } from '../../context/ToastContext.jsx';

export function DashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [startingQuiz, setStartingQuiz] = useState(false);
  const { showToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    apiClient
      .get('/analytics/dashboard')
      .then((res) => setData(res.data))
      .catch((err) => showToast(getApiErrorMessage(err), 'error'))
      .finally(() => setLoading(false));
  }, [showToast]);

  const handleQuickStartQuiz = async (mode = 'standard', focusTopicSlugs = []) => {
    const goal = data?.user?.selectedCareerGoal;
    if (!goal?.targetId) {
      navigate('/explore');
      return;
    }
    setStartingQuiz(true);
    try {
      const res = await apiClient.post('/quizzes/generate', {
        targetType: goal.targetType,
        targetId: goal.targetId,
        mode,
        focusTopicSlugs,
      });
      navigate(`/quiz/${res.data.attemptId}`, { state: { initialQuiz: res.data } });
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setStartingQuiz(false);
    }
  };

  if (loading) return <LoadingSpinner label="Loading your personalized dashboard..." />;
  if (!data) return null;

  const { user, summary, strongTopics, weakTopics, recentAttempts, recommendedMaterials, dailyActivity, studyAdvice } = data;
  const goal = user.selectedCareerGoal;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="card-surface p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
              {user.educationLevel}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {user.collegeName} · Class of {user.graduationYear}
            </span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Welcome back, {user.fullName}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Selected Career Goal:{' '}
            {goal?.targetName ? (
              <Link
                to={`/track/${goal.targetType}/${goal.targetSlug}`}
                className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                {goal.targetName}
              </Link>
            ) : (
              <Link to="/explore" className="font-semibold text-amber-600 hover:underline">
                Not selected yet — Choose a Role or Exam
              </Link>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {goal?.targetId ? (
            <>
              <button
                onClick={() => handleQuickStartQuiz('standard')}
                disabled={startingQuiz}
                className="btn-primary"
              >
                <Play className="w-4 h-4" />
                {startingQuiz ? 'Generating...' : `Start ${goal.targetName} Quiz`}
              </button>
              {weakTopics.length > 0 && (
                <button
                  onClick={() =>
                    handleQuickStartQuiz(
                      'weak_topic_recovery',
                      weakTopics.slice(0, 3).map((t) => t.topicSlug)
                    )
                  }
                  disabled={startingQuiz}
                  className="btn-secondary border-rose-300 text-rose-700 dark:border-rose-800 dark:text-rose-300"
                >
                  Recover Weak Topics
                </button>
              )}
            </>
          ) : (
            <Link to="/explore" className="btn-primary">
              Select Career Goal <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>

      {/* KPI Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: 'Overall Preparation',
            value: `${summary.overallProgress}%`,
            sub: 'Topic mastery across attempts',
            icon: Target,
            color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 dark:text-indigo-400',
          },
          {
            label: 'Quizzes Attempted',
            value: summary.totalQuizzesAttempted,
            sub: `Highest score: ${summary.highestScore}%`,
            icon: Award,
            color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-400',
          },
          {
            label: 'Average Quiz Score',
            value: `${summary.averageScore}%`,
            sub: `${summary.completedMaterialsCount} guides completed`,
            icon: TrendingUp,
            color: 'text-sky-600 bg-sky-50 dark:bg-sky-950/60 dark:text-sky-400',
          },
          {
            label: 'Preparation Streak',
            value: `${summary.currentStreakDays} day${summary.currentStreakDays === 1 ? '' : 's'}`,
            sub: `${summary.practicedInterviewsCount} mock interviews practiced`,
            icon: Flame,
            color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/60 dark:text-amber-400',
          },
        ].map((kpi) => (
          <div key={kpi.label} className="card-surface p-5 flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{kpi.label}</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{kpi.value}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{kpi.sub}</p>
            </div>
            <div className={`p-2.5 rounded-xl ${kpi.color}`}>
              <kpi.icon className="w-5 h-5" />
            </div>
          </div>
        ))}
      </div>

      {/* Personalized AI Study Advice + Daily Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card-surface p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              Personalized Study Recommendations
            </h2>
            <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500">
              {studyAdvice?.source === 'ai' ? 'AI Mentor' : 'Adaptive Engine'}
            </span>
          </div>
          <div className="text-sm text-slate-700 dark:text-slate-300 whitespace-pre-line leading-relaxed">
            {studyAdvice?.advice}
          </div>
        </div>

        <div className="card-surface p-5">
          <h2 className="font-bold text-slate-900 dark:text-white mb-3">
            Daily Preparation Activity
          </h2>
          {dailyActivity.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Complete a quiz, guide, or mock interview today to start your activity log.
            </p>
          ) : (
            <div className="space-y-2.5">
              {dailyActivity
                .slice(-5)
                .reverse()
                .map((d) => (
                  <div
                    key={d.date}
                    className="flex items-center justify-between text-xs py-1.5 border-b border-slate-100 dark:border-slate-800 last:border-none"
                  >
                    <span className="font-medium text-slate-700 dark:text-slate-300">{d.date}</span>
                    <span className="text-slate-500 dark:text-slate-400">
                      {d.quizzesCompleted} quiz · {d.materialsCompleted} guide · {d.interviewsPracticed} interview
                    </span>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>

      {/* Strong vs Weak Topics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card-surface p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Strong Topics
            </h2>
            <Link to="/my-progress" className="text-xs font-semibold text-indigo-600 hover:underline">
              Full Analytics
            </Link>
          </div>
          {strongTopics.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Score 75%+ on any topic in a quiz to unlock your Strong Topics list.
            </p>
          ) : (
            <div className="space-y-3">
              {strongTopics.slice(0, 5).map((t) => (
                <div key={`${t.targetId}-${t.topicSlug}`} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {t.topicName}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{t.targetName}</p>
                  </div>
                  <TopicStatusBadge status={t.status} percentage={t.accuracyPercentage} />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card-surface p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              Weak Topics (Priority Recovery)
            </h2>
            <Link
              to="/learning-resources"
              className="text-xs font-semibold text-indigo-600 hover:underline"
            >
              Open Guides
            </Link>
          </div>
          {weakTopics.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No weak topics flagged yet. Take a quiz to diagnose knowledge gaps.
            </p>
          ) : (
            <div className="space-y-3">
              {weakTopics.slice(0, 5).map((t) => (
                <div key={`${t.targetId}-${t.topicSlug}`} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {t.topicName}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{t.targetName}</p>
                  </div>
                  <TopicStatusBadge status={t.status} percentage={t.accuracyPercentage} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Quizzes & Recommended Learning Materials */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card-surface p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-slate-900 dark:text-white">Recent Quiz Results</h2>
            <Link
              to="/practice-quizzes"
              className="text-xs font-semibold text-indigo-600 hover:underline"
            >
              View All
            </Link>
          </div>
          {recentAttempts.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No quizzes submitted yet. Start your first 10-question assessment above!
            </p>
          ) : (
            <div className="space-y-3">
              {recentAttempts.map((att) => (
                <Link
                  key={att._id}
                  to={`/quiz-result/${att._id}`}
                  className="flex items-center justify-between p-3 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-indigo-400 transition"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {att.targetName}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {att.correctCount}/{att.totalQuestions} correct ·{' '}
                      {new Date(att.submittedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <span
                    className={`text-sm font-bold px-2.5 py-1 rounded-lg ${
                      att.scorePercentage >= 75
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : att.scorePercentage >= 50
                        ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                        : 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                    }`}
                  >
                    {att.scorePercentage}%
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="card-surface p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-indigo-600" />
              Recommended Learning Materials
            </h2>
            <Link
              to="/learning-resources"
              className="text-xs font-semibold text-indigo-600 hover:underline"
            >
              Browse All
            </Link>
          </div>
          <div className="space-y-3">
            {recommendedMaterials.slice(0, 4).map((mat) => (
              <Link
                key={mat._id}
                to={`/learning-resources?topic=${mat.topicSlug}`}
                className="block p-3 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-indigo-400 transition"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {mat.title}
                  </p>
                  <span className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400 shrink-0">
                    {mat.estimatedMinutes} min
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                  {mat.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
