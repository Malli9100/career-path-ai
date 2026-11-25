import { useEffect, useState } from 'react';
import {
  Users,
  Layers,
  BookOpen,
  Mic,
  Award,
  Plus,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import { apiClient, getApiErrorMessage } from '../../api/client.js';
import { LoadingSpinner } from '../../components/common/LoadingSpinner.jsx';
import { useToast } from '../../context/ToastContext.jsx';

export function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [students, setStudents] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [careers, setCareers] = useState({ roles: [], examinations: [] });
  const [activeTab, setActiveTab] = useState('overview'); // overview | students | questions | add-question
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  // Add question form state
  const [qForm, setQForm] = useState({
    targetType: 'role',
    targetId: '',
    subjectId: '',
    topicId: '',
    difficulty: 'medium',
    prompt: '',
    options: ['', '', '', ''],
    correctOptionIndex: 0,
    explanation: '',
  });
  const [subjects, setSubjects] = useState([]);
  const [topics, setTopics] = useState([]);
  const [submittingQ, setSubmittingQ] = useState(false);

  const fetchAdminData = async () => {
    try {
      const [statsRes, studentsRes, careersRes, questionsRes] = await Promise.all([
        apiClient.get('/admin/stats'),
        apiClient.get('/admin/students'),
        apiClient.get('/careers'),
        apiClient.get('/admin/questions'),
      ]);
      setStats(statsRes.data);
      setStudents(studentsRes.data.students || []);
      setCareers(careersRes.data);
      setQuestions(questionsRes.data.questions || []);

      if (careersRes.data.roles?.length > 0 && !qForm.targetId) {
        const firstRole = careersRes.data.roles[0];
        setQForm((prev) => ({
          ...prev,
          targetType: 'role',
          targetId: firstRole._id,
        }));
        loadTrackHierarchy('role', firstRole.slug);
      }
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const loadTrackHierarchy = async (targetType, slug) => {
    try {
      const res = await apiClient.get(`/careers/${targetType}/${slug}`);
      setSubjects(res.data.subjects || []);
      setTopics(res.data.topics || []);
      if (res.data.subjects?.length > 0) {
        const s = res.data.subjects[0];
        const t = s.topics?.[0] || res.data.topics?.[0];
        setQForm((prev) => ({
          ...prev,
          subjectId: s._id,
          topicId: t ? t._id : '',
        }));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleTargetChange = (typeAndId) => {
    const [tType, tId] = typeAndId.split(':');
    const track =
      tType === 'role'
        ? careers.roles.find((r) => r._id === tId)
        : careers.examinations.find((e) => e._id === tId);
    setQForm((prev) => ({ ...prev, targetType: tType, targetId: tId }));
    if (track) {
      loadTrackHierarchy(tType, track.slug);
    }
  };

  const handleToggleStudent = async (studentId, currentStatus) => {
    try {
      await apiClient.patch(`/admin/students/${studentId}/status`, {
        isActive: !currentStatus,
      });
      showToast('Student account status updated.', 'success');
      setStudents((prev) =>
        prev.map((s) => (s.id === studentId ? { ...s, isActive: !currentStatus } : s))
      );
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    }
  };

  const handleDeleteQuestion = async (qId) => {
    if (!window.confirm('Delete this question from the question bank?')) return;
    try {
      await apiClient.delete(`/admin/questions/${qId}`);
      showToast('Question deleted.', 'success');
      setQuestions((prev) => prev.filter((q) => q._id !== qId));
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    }
  };

  const handleCreateQuestion = async (e) => {
    e.preventDefault();
    setSubmittingQ(true);
    try {
      await apiClient.post('/admin/questions', {
        ...qForm,
        correctOptionIndex: Number(qForm.correctOptionIndex),
      });
      showToast('New question successfully added to bank!', 'success');
      setQForm((prev) => ({
        ...prev,
        prompt: '',
        options: ['', '', '', ''],
        explanation: '',
      }));
      setActiveTab('questions');
      fetchAdminData();
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setSubmittingQ(false);
    }
  };

  if (loading) return <LoadingSpinner label="Loading admin dashboard..." />;

  const s = stats?.stats || {};

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
            Administrator Console
          </span>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
            Platform Management & Analytics
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Role-based access control: Manage students, question banks, tracks, and platform metrics.
          </p>
        </div>

        <div className="flex gap-2">
          {['overview', 'students', 'questions', 'add-question'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-xs font-semibold px-3 py-2 rounded-lg border capitalize transition ${
                activeTab === tab
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
              }`}
            >
              {tab.replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: 'Students', val: s.totalStudents, icon: Users },
          { label: 'Govt Exams', val: s.totalExams, icon: Award },
          { label: 'Software Roles', val: s.totalRoles, icon: Layers },
          { label: 'Questions', val: s.totalQuestions, icon: Plus },
          { label: 'Learning Guides', val: s.totalMaterials, icon: BookOpen },
          { label: 'Mock Interviews', val: s.totalInterviews, icon: Mic },
        ].map((item) => (
          <div key={item.label} className="card-surface p-4">
            <div className="flex items-center justify-between">
              <item.icon className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span className="text-xl font-bold text-slate-900 dark:text-white">{item.val}</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">{item.label}</p>
          </div>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card-surface p-5">
            <h2 className="font-bold text-slate-900 dark:text-white mb-3">Platform Performance</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">Total Submitted Quizzes</span>
                <span className="font-bold text-slate-900 dark:text-white">
                  {s.totalSubmittedQuizzes}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">Platform Average Score</span>
                <span className="font-bold text-indigo-600 dark:text-indigo-400">
                  {s.platformAverageScore}%
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">Active Student Accounts</span>
                <span className="font-bold text-emerald-600">
                  {students.filter((st) => st.isActive).length}
                </span>
              </div>
            </div>
          </div>

          <div className="card-surface p-5">
            <h2 className="font-bold text-slate-900 dark:text-white mb-3">Recent Student Attempts</h2>
            <div className="space-y-2.5">
              {(stats?.recentAttempts || []).map((att) => (
                <div
                  key={att._id}
                  className="flex items-center justify-between text-xs p-2.5 rounded-lg border border-slate-100 dark:border-slate-800"
                >
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      {att.userId?.fullName || 'Student'} ({att.userId?.educationLevel})
                    </p>
                    <p className="text-slate-500">{att.targetName}</p>
                  </div>
                  <span className="font-bold text-indigo-600">{att.scorePercentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'students' && (
        <div className="card-surface p-5">
          <h2 className="font-bold text-slate-900 dark:text-white mb-4">
            Registered Student Accounts ({students.length})
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs uppercase text-slate-500 border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="py-2.5 pr-4">Student</th>
                  <th className="py-2.5 pr-4">Email</th>
                  <th className="py-2.5 pr-4">Education</th>
                  <th className="py-2.5 pr-4">College</th>
                  <th className="py-2.5 pr-4">Career Goal</th>
                  <th className="py-2.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {students.map((st) => (
                  <tr key={st.id}>
                    <td className="py-3 pr-4 font-semibold text-slate-900 dark:text-white">
                      {st.fullName}
                    </td>
                    <td className="py-3 pr-4 text-xs text-slate-500">{st.email}</td>
                    <td className="py-3 pr-4 text-xs">
                      {st.educationLevel} ({st.graduationYear})
                    </td>
                    <td className="py-3 pr-4 text-xs text-slate-500">{st.collegeName}</td>
                    <td className="py-3 pr-4 text-xs font-medium text-indigo-600">
                      {st.selectedCareerGoal?.targetName || 'None'}
                    </td>
                    <td className="py-3 text-right">
                      <button
                        onClick={() => handleToggleStudent(st.id, st.isActive)}
                        className={`text-xs px-2.5 py-1 rounded font-semibold transition ${
                          st.isActive
                            ? 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'
                            : 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                        }`}
                      >
                        {st.isActive ? 'Deactivate' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'questions' && (
        <div className="card-surface p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-slate-900 dark:text-white">
              Question Bank ({questions.length} loaded)
            </h2>
            <button onClick={() => setActiveTab('add-question')} className="btn-primary text-xs">
              <Plus className="w-3.5 h-3.5" /> Add New Question
            </button>
          </div>
          <div className="space-y-3">
            {questions.map((q) => (
              <div
                key={q._id}
                className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 flex items-start justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {q.topicSlug}
                    </span>
                    <span className="text-[11px] uppercase text-slate-400 font-bold">
                      {q.difficulty}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{q.prompt}</p>
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">
                    Correct: {q.options[q.correctOptionIndex]}
                  </p>
                </div>
                <button
                  onClick={() => handleDeleteQuestion(q._id)}
                  className="text-rose-600 hover:text-rose-800 p-1.5"
                  title="Delete Question"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'add-question' && (
        <div className="card-surface p-6 max-w-2xl">
          <h2 className="font-bold text-lg text-slate-900 dark:text-white mb-4">
            Add New Question to Bank
          </h2>
          <form onSubmit={handleCreateQuestion} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Target Track
                </label>
                <select
                  value={`${qForm.targetType}:${qForm.targetId}`}
                  onChange={(e) => handleTargetChange(e.target.value)}
                  className="input-field"
                >
                  <optgroup label="Software Roles">
                    {careers.roles.map((r) => (
                      <option key={r._id} value={`role:${r._id}`}>
                        {r.name}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Government Exams">
                    {careers.examinations.map((ex) => (
                      <option key={ex._id} value={`exam:${ex._id}`}>
                        {ex.name}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Difficulty Level
                </label>
                <select
                  value={qForm.difficulty}
                  onChange={(e) => setQForm({ ...qForm, difficulty: e.target.value })}
                  className="input-field"
                >
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Subject
                </label>
                <select
                  value={qForm.subjectId}
                  onChange={(e) => setQForm({ ...qForm, subjectId: e.target.value })}
                  className="input-field"
                  required
                >
                  {subjects.map((s) => (
                    <option key={s._id} value={s._id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Topic
                </label>
                <select
                  value={qForm.topicId}
                  onChange={(e) => setQForm({ ...qForm, topicId: e.target.value })}
                  className="input-field"
                  required
                >
                  {topics.map((t) => (
                    <option key={t._id} value={t._id}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Question Prompt
              </label>
              <textarea
                rows={2}
                required
                value={qForm.prompt}
                onChange={(e) => setQForm({ ...qForm, prompt: e.target.value })}
                placeholder="Enter technical or exam question prompt..."
                className="input-field"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Multiple-Choice Options (4 required)
              </label>
              {qForm.options.map((opt, i) => (
                <div key={i} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="correctIdx"
                    checked={qForm.correctOptionIndex === i}
                    onChange={() => setQForm({ ...qForm, correctOptionIndex: i })}
                    title="Mark as correct answer"
                  />
                  <input
                    type="text"
                    required
                    value={opt}
                    onChange={(e) => {
                      const next = [...qForm.options];
                      next[i] = e.target.value;
                      setQForm({ ...qForm, options: next });
                    }}
                    placeholder={`Option ${['A', 'B', 'C', 'D'][i]}`}
                    className="input-field"
                  />
                </div>
              ))}
              <p className="text-[11px] text-slate-400">
                Select the radio button next to the correct answer.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Detailed Explanation
              </label>
              <textarea
                rows={2}
                required
                value={qForm.explanation}
                onChange={(e) => setQForm({ ...qForm, explanation: e.target.value })}
                placeholder="Explain why the correct answer is right and why others are wrong..."
                className="input-field"
              />
            </div>

            <button type="submit" disabled={submittingQ} className="btn-primary w-full">
              {submittingQ ? 'Saving Question...' : 'Save Question to Bank'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
