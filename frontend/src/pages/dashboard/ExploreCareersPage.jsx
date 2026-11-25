import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Landmark, Code2, ArrowRight, CheckCircle2, Search } from 'lucide-react';
import { apiClient, getApiErrorMessage } from '../../api/client.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { LoadingSpinner } from '../../components/common/LoadingSpinner.jsx';

export function ExploreCareersPage({ filterType = 'all' }) {
  const [data, setData] = useState({ examinations: [], roles: [] });
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState(null);
  const { user, updateUser } = useAuth();
  const { showToast } = useToast();

  useEffect(() => {
    apiClient
      .get('/careers')
      .then((res) => setData(res.data))
      .catch((err) => showToast(getApiErrorMessage(err), 'error'))
      .finally(() => setLoading(false));
  }, [showToast]);

  const handleSetGoal = async (targetType, targetId) => {
    setSavingId(targetId);
    try {
      const res = await apiClient.post('/careers/select-goal', { targetType, targetId });
      updateUser(res.data.user);
      showToast(res.data.message, 'success');
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setSavingId(null);
    }
  };

  if (loading) return <LoadingSpinner label="Loading career tracks..." />;

  const q = search.trim().toLowerCase();
  const exams = data.examinations.filter(
    (e) => e.name.toLowerCase().includes(q) || e.description.toLowerCase().includes(q)
  );
  const roles = data.roles.filter(
    (r) =>
      r.name.toLowerCase().includes(q) ||
      r.description.toLowerCase().includes(q) ||
      (r.skills || []).some((s) => s.toLowerCase().includes(q))
  );

  const showExams = filterType === 'all' || filterType === 'exam';
  const showRoles = filterType === 'all' || filterType === 'role';

  const heading =
    filterType === 'exam'
      ? 'Government Examinations'
      : filterType === 'role'
      ? 'Software Job Roles'
      : 'Explore Career Paths & Examinations';

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{heading}</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Select a track to explore its subjects/topics, set it as your primary goal, or start a tailored 10-question quiz.
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search exams, roles, skills..."
            className="input-field pl-9"
          />
        </div>
      </div>

      {showExams && (
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-amber-700 dark:text-amber-300 font-semibold text-sm">
            <Landmark className="w-4 h-4" />
            <span>Government Examinations ({exams.length})</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {exams.map((exam) => {
              const isSelected = user?.selectedCareerGoal?.targetId === exam._id;
              return (
                <div key={exam._id} className="card-surface p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold text-slate-900 dark:text-white">{exam.name}</h3>
                      {isSelected && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                          <CheckCircle2 className="w-3 h-3" /> Active Goal
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                      {exam.description}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-2">
                      Eligibility: {exam.eligibility}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                    <button
                      onClick={() => handleSetGoal('exam', exam._id)}
                      disabled={savingId === exam._id || isSelected}
                      className="btn-secondary text-xs py-1.5 px-3"
                    >
                      {isSelected ? 'Goal Selected' : savingId === exam._id ? 'Saving...' : 'Set Goal'}
                    </button>
                    <Link
                      to={`/track/exam/${exam.slug}`}
                      className="btn-primary text-xs py-1.5 px-3"
                    >
                      Topics & Quiz <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {showRoles && (
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300 font-semibold text-sm">
            <Code2 className="w-4 h-4" />
            <span>Software Job Roles ({roles.length})</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {roles.map((role) => {
              const isSelected = user?.selectedCareerGoal?.targetId === role._id;
              return (
                <div key={role._id} className="card-surface p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold text-slate-900 dark:text-white">{role.name}</h3>
                      {isSelected && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                          <CheckCircle2 className="w-3 h-3" /> Active Goal
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                      {role.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {(role.skills || []).slice(0, 4).map((skill) => (
                        <span
                          key={skill}
                          className="text-[11px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                    <button
                      onClick={() => handleSetGoal('role', role._id)}
                      disabled={savingId === role._id || isSelected}
                      className="btn-secondary text-xs py-1.5 px-3"
                    >
                      {isSelected ? 'Goal Selected' : savingId === role._id ? 'Saving...' : 'Set Goal'}
                    </button>
                    <Link
                      to={`/track/role/${role.slug}`}
                      className="btn-primary text-xs py-1.5 px-3"
                    >
                      Skills & Quiz <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
