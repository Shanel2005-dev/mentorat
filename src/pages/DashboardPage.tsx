import { Calendar, Target, CheckCircle, TrendingUp } from 'lucide-react';
import { mockSessions, mockGoals } from '../data/mock';
import { Link } from 'react-router-dom';

export default function DashboardPage() {
  const upcoming = mockSessions.filter(s => s.status === 'upcoming');
  const completed = mockSessions.filter(s => s.status === 'completed');

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0F172A' }}>
      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-white mb-2">Mon parcours</h1>
        <p className="text-slate-400 mb-8">Bienvenue, Fatou ! Suivez votre progression de mentorat</p>

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: Calendar, label: 'Sessions réalisées', value: completed.length.toString(), color: '#D97706' },
            { icon: Target, label: 'Objectifs actifs', value: mockGoals.filter(g => g.status === 'active').length.toString(), color: '#7C3AED' },
            { icon: CheckCircle, label: 'Objectifs atteints', value: mockGoals.filter(g => g.status === 'completed').length.toString(), color: '#10B981' },
            { icon: TrendingUp, label: 'Heures de mentorat', value: (mockSessions.length * 1).toString(), color: '#3B82F6' },
          ].map(kpi => (
            <div key={kpi.label} className="rounded-2xl p-4" style={{ backgroundColor: '#1e293b' }}>
              <kpi.icon size={20} style={{ color: kpi.color }} className="mb-2" />
              <p className="text-2xl font-bold text-white">{kpi.value}</p>
              <p className="text-xs text-slate-400">{kpi.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Sessions */}
          <div className="rounded-2xl p-5" style={{ backgroundColor: '#1e293b' }}>
            <h2 className="font-bold text-white mb-4 flex items-center gap-2">
              <Calendar size={18} style={{ color: '#D97706' }} />Sessions
            </h2>
            <div className="space-y-3">
              {mockSessions.map(session => (
                <div key={session.id} className="p-3 rounded-xl" style={{ backgroundColor: '#0F172A' }}>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-white text-sm">{session.topic}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{session.mentorName} · {session.date} {session.time}</p>
                      {session.notes && <p className="text-xs text-slate-500 mt-1 italic">{session.notes}</p>}
                    </div>
                    <span className="text-xs px-2 py-0.5 rounded-full font-medium shrink-0 ml-2"
                      style={session.status === 'upcoming'
                        ? { backgroundColor: 'rgba(217,119,6,0.2)', color: '#D97706' }
                        : { backgroundColor: 'rgba(16,185,129,0.2)', color: '#10B981' }}>
                      {session.status === 'upcoming' ? 'À venir' : 'Terminée'}
                    </span>
                  </div>
                </div>
              ))}
              <Link to="/mentors" className="block text-center text-sm py-2 rounded-xl border border-slate-700 text-slate-400 hover:border-amber-500 hover:text-amber-400 transition-colors">
                + Réserver une session
              </Link>
            </div>
          </div>

          {/* Goals */}
          <div className="rounded-2xl p-5" style={{ backgroundColor: '#1e293b' }}>
            <h2 className="font-bold text-white mb-4 flex items-center gap-2">
              <Target size={18} style={{ color: '#D97706' }} />Objectifs
            </h2>
            <div className="space-y-4">
              {mockGoals.map(goal => (
                <div key={goal.id} className="p-3 rounded-xl" style={{ backgroundColor: '#0F172A' }}>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0 mr-2">
                      <p className="font-medium text-white text-sm">{goal.title}</p>
                      <p className="text-xs text-slate-400 mt-0.5">Deadline : {goal.deadline}</p>
                    </div>
                    {goal.status === 'completed' && <CheckCircle size={16} className="text-green-400 shrink-0" />}
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all" style={{ width: `${goal.progress}%`, backgroundColor: goal.status === 'completed' ? '#10B981' : '#D97706' }} />
                    </div>
                    <span className="text-xs text-slate-400">{goal.progress}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
