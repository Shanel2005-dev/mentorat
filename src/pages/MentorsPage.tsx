import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Star, Globe } from 'lucide-react';
import { mockMentors, expertises } from '../data/mock';

export default function MentorsPage() {
  const [search, setSearch] = useState('');
  const [activeExp, setActiveExp] = useState('Tous');

  const filtered = mockMentors.filter(m => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.expertise.some(e => e.toLowerCase().includes(search.toLowerCase()));
    const matchExp = activeExp === 'Tous' || m.expertise.some(e => e.toLowerCase().includes(activeExp.toLowerCase()));
    return matchSearch && matchExp;
  });

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0F172A' }}>
      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-white mb-6">Nos mentors africains</h1>

        <div className="rounded-2xl p-5 mb-6" style={{ backgroundColor: '#1e293b' }}>
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Nom, expertise..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl outline-none text-sm text-white"
              style={{ backgroundColor: '#0F172A', border: '1px solid #334155' }} />
          </div>
          <div className="flex gap-2 flex-wrap">
            {expertises.map(exp => (
              <button key={exp} onClick={() => setActiveExp(exp)}
                className="px-4 py-1.5 rounded-full text-sm font-medium transition-all"
                style={activeExp === exp ? { backgroundColor: '#D97706', color: 'white' } : { backgroundColor: '#0F172A', color: '#94a3b8' }}>
                {exp}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map(mentor => (
            <Link key={mentor.id} to={`/mentors/${mentor.id}`} className="rounded-2xl p-5 hover:scale-[1.01] transition-transform" style={{ backgroundColor: '#1e293b' }}>
              <div className="flex gap-4 mb-4">
                <img src={mentor.avatar} alt={mentor.name} className="w-16 h-16 rounded-2xl object-cover" />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-white">{mentor.name}</p>
                    {mentor.available ? (
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: 'rgba(217,119,6,0.2)', color: '#D97706' }}>Disponible</span>
                    ) : (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-slate-700 text-slate-400">Indisponible</span>
                    )}
                  </div>
                  <p className="text-slate-400 text-sm">{mentor.title}</p>
                  <p className="text-slate-500 text-xs">{mentor.company}</p>
                  <p className="text-xs mt-1 flex items-center gap-1 text-slate-400"><Globe size={11} />{mentor.country} · {mentor.languages.join(', ')}</p>
                </div>
              </div>
              <p className="text-slate-400 text-sm mb-4 line-clamp-2">{mentor.bio}</p>
              <div className="flex flex-wrap gap-1 mb-3">
                {mentor.expertise.map(e => (
                  <span key={e} className="text-xs px-2 py-0.5 rounded-full bg-slate-700 text-slate-300">{e}</span>
                ))}
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-slate-700 text-sm">
                <span className="flex items-center gap-1 text-yellow-400 font-medium"><Star size={14} fill="currentColor" />{mentor.rating} ({mentor.reviewCount})</span>
                <span className="font-bold" style={{ color: '#D97706' }}>{mentor.sessionPrice.toLocaleString()} FCFA/session</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
