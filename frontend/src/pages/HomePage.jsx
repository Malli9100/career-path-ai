import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Landmark,
  Code2,
  Target,
  BrainCircuit,
  TrendingUp,
  Mic,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { PublicNavbar } from '../components/layout/PublicNavbar.jsx';
import { apiClient } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';

export function HomePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [careers, setCareers] = useState({ examinations: [], roles: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient
      .get('/careers')
      .then((res) => setCareers(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleCardClick = (type, slug) => {
    if (user) {
      navigate(`/track/${type}/${slug}`);
    } else {
      navigate('/register', { state: { preferredTrack: { type, slug } } });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <PublicNavbar />

      {/* Hero Section */}
      <section className="relative border-b border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden">
        <div className="absolute inset-0 hero-glow pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-indigo-50 to-indigo-100/60 dark:from-indigo-950/80 dark:to-indigo-900/40 border border-indigo-200 dark:border-indigo-800/80 text-indigo-700 dark:text-indigo-300 text-xs font-semibold mb-6 shadow-sm">
              <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              Tailored for B.Tech 1st–4th Year & Graduates
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
              Elevate Your Prep for{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-indigo-500 to-indigo-700 dark:from-indigo-400 dark:via-indigo-300 dark:to-indigo-400">
                Software Roles
              </span>{' '}
              &{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-orange-500 to-amber-600 dark:from-amber-400 dark:via-orange-300 dark:to-amber-400">
                Govt Examinations
              </span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
              Say goodbye to generic mock tests. CareerPath AI generates role-specific 10-question assessments, pinpoints low marks, auto-explains weak concepts like an AI mentor, and prepares you for real technical & HR interviews.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to={user ? '/dashboard' : '/register'} className="btn-primary px-7 py-3.5 text-base shadow-lg shadow-indigo-500/20">
                {user ? 'Open My Dashboard' : 'Start Preparing Free'}
                <ArrowRight className="w-5 h-5 ml-1" />
              </Link>
              <a href="#government-exams" className="btn-secondary px-6 py-3.5 text-base">
                Explore Tracks
              </a>
            </div>

            <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-slate-200/80 dark:border-slate-800">
              {[
                { label: 'Govt Exam Tracks', value: '8+' },
                { label: 'Software Job Roles', value: '12+' },
                { label: 'Adaptive Quizzes', value: '10 Qs / Try' },
                { label: 'AI Weak Topic Help', value: 'Automated' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-black text-slate-900 dark:text-white">{stat.value}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Category A: Government Examinations */}
      <section id="government-exams" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 text-sm font-semibold mb-1">
              <Landmark className="w-4 h-4" />
              Category A · Competitive Public Sector
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Government Examinations
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Select an examination to view syllabus topics and attempt exam-specific randomized quizzes.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="card-surface p-5 h-36 animate-pulse" />
              ))
            : careers.examinations.map((exam) => (
                <button
                  key={exam._id}
                  onClick={() => handleCardClick('exam', exam.slug)}
                  className="card-surface p-5 text-left hover:border-indigo-400 dark:hover:border-indigo-500 hover:shadow-md transition group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="p-2 rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300">
                        <Landmark className="w-4 h-4" />
                      </span>
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        {exam.quizDistribution?.length || 0} Topics
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
                      {exam.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 line-clamp-2">
                      {exam.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    View Subjects & Practice <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              ))}
        </div>
      </section>

      {/* Category B: Software Job Roles */}
      <section id="software-roles" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 text-sm font-semibold mb-1">
            <Code2 className="w-4 h-4" />
            Category B · Tech & Placement Readiness
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Software Job Roles
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Role-tailored technical assessments, DSA, SQL, and interview Q&As built for real placements.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="card-surface p-5 h-40 animate-pulse" />
              ))
            : careers.roles.map((role) => (
                <button
                  key={role._id}
                  onClick={() => handleCardClick('role', role.slug)}
                  className="card-surface p-5 text-left hover:border-indigo-400 dark:hover:border-indigo-500 hover:shadow-md transition group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300">
                        <Code2 className="w-4 h-4" />
                      </span>
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        {role.skills?.length || 0} Skills
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
                      {role.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 line-clamp-2">
                      {role.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    Explore Skills & Quiz <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              ))}
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 py-16 mt-8"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white text-center mb-10">
            How CareerPath AI Personalizes Your Preparation
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                icon: Target,
                title: '1. Pick Your Target',
                desc: 'Choose a Government Exam (APPSC, SSC, Banking) or Software Job Role (Java, Python, Full Stack, AI/ML).',
              },
              {
                icon: BrainCircuit,
                title: '2. Dynamic 10-Q Quizzes',
                desc: 'Backend randomizes questions & answer options every attempt according to topic weightage.',
              },
              {
                icon: CheckCircle2,
                title: '3. Weak Topic Recovery',
                desc: 'Topics are graded GREEN, YELLOW, or RED with targeted guides, examples, and recovery retakes.',
              },
              {
                icon: Mic,
                title: '4. Mock Interviews & Tracking',
                desc: 'Practice Technical & HR interviews with instant feedback and track score growth over time.',
              },
            ].map((step) => (
              <div key={step.title} className="card-surface p-6">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4">
                  <step.icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">{step.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 dark:border-slate-800 py-8 text-center text-xs text-slate-500 dark:text-slate-400">
        CareerPath AI · Personalized Career Preparation & Job Readiness Platform
      </footer>
    </div>
  );
}
