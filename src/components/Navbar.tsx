import { Link } from 'react-router-dom';
import { GraduationCap, Home, Users, BookOpen, Calendar, BarChart2 } from 'lucide-react';

export default function Navbar() {
  return (
    <nav style={{ backgroundColor: '#0F172A' }} className="text-white shadow-md sticky top-0 z-50 border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl">
          <GraduationCap size={22} style={{ color: '#D97706' }} />
          <span>Mentorat<span style={{ color: '#D97706' }}>Africa</span></span>
        </Link>
        <div className="flex items-center gap-5 text-sm font-medium">
          <Link to="/" className="flex items-center gap-1 hover:text-amber-400 transition-colors"><Home size={16} />Accueil</Link>
          <Link to="/mentors" className="flex items-center gap-1 hover:text-amber-400 transition-colors"><Users size={16} />Mentors</Link>
          <Link to="/resources" className="flex items-center gap-1 hover:text-amber-400 transition-colors"><BookOpen size={16} />Ressources</Link>
          <Link to="/dashboard" className="flex items-center gap-1 hover:text-amber-400 transition-colors"><BarChart2 size={16} />Mon parcours</Link>
        </div>
      </div>
    </nav>
  );
}
