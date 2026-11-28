import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BookOpen, CheckCircle2, Sparkles, ChevronDown, ChevronUp, Youtube, ExternalLink } from 'lucide-react';
import { apiClient, getApiErrorMessage } from '../../api/client.js';
import { LoadingSpinner } from '../../components/common/LoadingSpinner.jsx';
import { TopicStatusBadge } from '../../components/common/TopicStatusBadge.jsx';
import { useToast } from '../../context/ToastContext.jsx';

export function LearningResourcesPage() {
  const [params] = useSearchParams();
  const [materials, setMaterials] = useState([]);
  const [careers, setCareers] = useState({ roles: [], examinations: [] });
  const [filterTargetId, setFilterTargetId] = useState(params.get('targetId') || '');
  const [searchText, setSearchText] = useState(params.get('topic') || '');
  const [expandedId, setExpandedId] = useState(null);
  const [aiCache, setAiCache] = useState({});
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    Promise.all([
      apiClient.get('/learning', {
        params: filterTargetId ? { targetId: filterTargetId } : {},
      }),
      apiClient.get('/careers'),
    ])
      .then(([mRes, cRes]) => {
        setMaterials(mRes.data.materials || []);
        setCareers(cRes.data);
        if (mRes.data.materials?.length > 0 && !expandedId) {
          setExpandedId(mRes.data.materials[0]._id);
        }
      })
      .catch((err) => showToast(getApiErrorMessage(err), 'error'))
      .finally(() => setLoading(false));
  }, [filterTargetId, showToast]);

  const handleMarkComplete = async (matId) => {
    try {
      const res = await apiClient.post(`/learning/${matId}/complete`);
      setMaterials((prev) =>
        prev.map((m) => (m._id === matId ? { ...m, isCompleted: true } : m))
      );
      showToast(res.data.message, 'success');
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    }
  };

  const handleAskAI = async (mat) => {
    setAiCache((prev) => ({ ...prev, [mat._id]: { loading: true, text: '' } }));
    try {
      const res = await apiClient.post('/learning/ai-explain', {
        topicName: mat.topicName,
        targetName: mat.title,
        topicSlug: mat.topicSlug,
        accuracyPercentage: mat.topicAccuracy ?? 45,
      });
      setAiCache((prev) => ({
        ...prev,
        [mat._id]: { loading: false, text: res.data.explanation },
      }));
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
      setAiCache((prev) => ({ ...prev, [mat._id]: { loading: false, text: '' } }));
    }
  };

  if (loading) return <LoadingSpinner label="Loading learning guides..." />;

  const q = searchText.trim().toLowerCase();
  const filtered = materials.filter(
    (m) =>
      !q ||
      m.title.toLowerCase().includes(q) ||
      m.topicName.toLowerCase().includes(q) ||
      m.topicSlug.toLowerCase().includes(q) ||
      m.summary.toLowerCase().includes(q)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Learning Resources & Weak Topic Recovery
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Weak topics from your quiz assessments are prioritized automatically at the top.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <select
            value={filterTargetId}
            onChange={(e) => setFilterTargetId(e.target.value)}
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

          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Filter by topic..."
            className="input-field w-48"
          />
        </div>
      </div>

      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="card-surface p-8 text-center text-sm text-slate-500">
            No learning materials matched your filter.
          </div>
        ) : (
          filtered.map((mat) => {
            const isOpen = expandedId === mat._id;
            return (
              <div key={mat._id} className="card-surface overflow-hidden">
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : mat._id)}
                  className="w-full p-5 text-left flex items-start justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                        {mat.topicName}
                      </span>
                      {mat.topicStatus && (
                        <TopicStatusBadge status={mat.topicStatus} percentage={mat.topicAccuracy} />
                      )}
                      {mat.isCompleted && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Completed
                        </span>
                      )}
                    </div>
                    <h2 className="font-bold text-base text-slate-900 dark:text-white">
                      {mat.title}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{mat.summary}</p>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-slate-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 pt-2 border-t border-slate-100 dark:border-slate-800 space-y-5">
                    <div className="text-sm text-slate-700 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                      {mat.content}
                    </div>

                    {mat.realWorldExamples?.length > 0 && (
                      <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                          Real-World Examples
                        </h3>
                        <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700 dark:text-slate-300">
                          {mat.realWorldExamples.map((ex, i) => (
                            <li key={i}>{ex}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* YouTube Video Preparation Tutorial Link */}
                    {mat.youtubeVideo?.url && (
                      <div className="p-4 rounded-xl bg-rose-50/60 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                            <Youtube className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                              {mat.youtubeVideo.title || `${mat.title} Video Tutorial`}
                            </h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              Recommended preparation video · {mat.youtubeVideo.channel || 'YouTube'}
                            </p>
                          </div>
                        </div>
                        <a
                          href={mat.youtubeVideo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-xs transition"
                        >
                          Watch on YouTube <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    )}

                    {mat.interviewQuestions?.length > 0 && (
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                          Frequently Asked Interview Questions
                        </h3>
                        <div className="space-y-2.5">
                          {mat.interviewQuestions.map((qa, i) => (
                            <div
                              key={i}
                              className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800"
                            >
                              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                Q: {qa.question}
                              </p>
                              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                                {qa.answer}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {aiCache[mat._id]?.text && (
                      <div className="p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-sm text-slate-700 dark:text-slate-300 whitespace-pre-line">
                        {aiCache[mat._id].text}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => handleMarkComplete(mat._id)}
                        disabled={mat.isCompleted}
                        className="btn-primary text-xs"
                      >
                        <BookOpen className="w-4 h-4" />
                        {mat.isCompleted ? 'Completed' : 'Mark Guide Completed'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleAskAI(mat)}
                        disabled={aiCache[mat._id]?.loading}
                        className="btn-secondary text-xs"
                      >
                        <Sparkles className="w-4 h-4 text-indigo-600" />
                        {aiCache[mat._id]?.loading ? 'Generating...' : 'AI Simplified Explanation'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
