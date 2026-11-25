import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Play,
  CheckCircle2,
  BookOpen,
  Mic,
  Layers,
  Clock,
  ArrowLeft,
} from 'lucide-react';
import { apiClient, getApiErrorMessage } from '../../api/client.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { LoadingSpinner } from '../../components/common/LoadingSpinner.jsx';

export function TrackDetailPage() {
  const { targetType, slug } = useParams();
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [starting, setStarting] = useState(false);
  const [settingGoal, setSettingGoal] = useState(false);
  const { user, updateUser } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    apiClient
      .get(`/careers/${targetType}/${slug}`)
      .then((res) => setDetails(res.data))
      .catch((err) => showToast(getApiErrorMessage(err), 'error'))
      .finally(() => setLoading(false));
  }, [targetType, slug, showToast]);

  const handleSetGoal = async () => {
    if (!details?.track) return;
    setSettingGoal(true);
    try {
      const res = await apiClient.post('/careers/select-goal', {
        targetType,
        targetId: details.track._id,
      });
      updateUser(res.data.user);
      showToast(res.data.message, 'success');
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setSettingGoal(false);
    }
  };

  const handleStartQuiz = async () => {
    if (!details?.track) return;
    setStarting(true);
    try {
      const res = await apiClient.post('/quizzes/generate', {
        targetType,
        targetId: details.track._id,
        mode: 'standard',
      });
      navigate(`/quiz/${res.data.attemptId}`, { state: { initialQuiz: res.data } });
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setStarting(false);
    }
  };

  if (loading) return <LoadingSpinner label="Loading track syllabus..." />;
  if (!details) return null;

  const { track, subjects, stats } = details;
  const isGoal = user?.selectedCareerGoal?.targetId === track._id;

  return (
    <div className="space-y-6">
      <Link
        to={targetType === 'exam' ? '/government-exams' : '/software-roles'}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-600"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to {targetType === 'exam' ? 'Government Exams' : 'Software Roles'}
      </Link>

      {/* Header Card */}
      <div className="card-surface p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="max-w-2xl">
          <span className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 mb-2">
            {targetType === 'exam' ? 'Government Examination' : 'Software Job Role'}
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            {track.name}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">{track.description}</p>
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-indigo-500" /> {stats.questionCount} Bank Questions
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-emerald-500" /> {stats.materialCount} Study Guides
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Mic className="w-4 h-4 text-amber-500" /> {stats.interviewCount} Interview Q&As
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-sky-500" /> {track.recommendedDurationMinutes || 15} mins / 10 Qs
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            onClick={handleSetGoal}
            disabled={isGoal || settingGoal}
            className="btn-secondary"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            {isGoal ? 'Active Career Goal' : settingGoal ? 'Setting...' : 'Set as My Goal'}
          </button>
          <button onClick={handleStartQuiz} disabled={starting} className="btn-primary">
            <Play className="w-4 h-4" />
            {starting ? 'Generating Quiz...' : 'Start 10-Question Quiz'}
          </button>
        </div>
      </div>

      {/* Skills / Syllabus Topics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Subjects & Syllabus Topics
          </h2>
          {subjects.map((subj) => (
            <div key={subj._id} className="card-surface p-5">
              <h3 className="font-bold text-slate-900 dark:text-white mb-3">{subj.name}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {subj.topics.map((topic) => (
                  <Link
                    key={topic._id}
                    to={`/learning-resources?targetId=${track._id}&topic=${topic.slug}`}
                    className="flex items-center justify-between p-3 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-indigo-400 transition"
                  >
                    <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                      {topic.name}
                    </span>
                    <span className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">
                      Study →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Quiz Distribution */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Dynamic 10-Question Blueprint
          </h2>
          <div className="card-surface p-5">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              Every attempt draws fresh randomized questions and shuffled answer options matching this distribution:
            </p>
            <div className="space-y-2.5">
              {(track.quizDistribution || []).map((d) => (
                <div
                  key={d.topicSlug}
                  className="flex items-center justify-between text-sm py-1.5 border-b border-slate-100 dark:border-slate-800 last:border-none"
                >
                  <span className="text-slate-700 dark:text-slate-300">{d.topicName}</span>
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">
                    {d.count} Q{d.count > 1 ? 's' : ''}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2">
              <Link
                to={`/learning-resources?targetId=${track._id}`}
                className="btn-secondary w-full text-xs"
              >
                <BookOpen className="w-4 h-4" /> View All Learning Guides
              </Link>
              <Link
                to={`/mock-interviews?targetId=${track._id}`}
                className="btn-secondary w-full text-xs"
              >
                <Mic className="w-4 h-4" /> Practice Mock Interviews
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
