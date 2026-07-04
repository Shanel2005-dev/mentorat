import { Link } from 'react-router-dom';
import { GraduationCap, Phone, Mail, MapPin, Heart } from 'lucide-react';

const PRIMARY = '#D97706';
const BG = '#0F172A';

export default function Footer() {
  return (
    <footer className="text-gray-400" style={{ backgroundColor: BG }}>
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: PRIMARY }}>
              <GraduationCap size={16} className="text-white" />
            </div>
            <span className="text-white font-extrabold text-base">Mentorat<span style={{ color: PRIMARY }}>BJ</span></span>
          </div>
          <p className="text-sm leading-relaxed">Connectez-vous avec les meilleurs mentors du Bénin pour accélérer votre carrière et développer vos compétences.</p>
        </div>

        <div>
          <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">Trouver</h4>
          <ul className="space-y-2 text-sm">
            {[{ to: '/mentors', l: 'Nos mentors' }, { to: '/dashboard', l: 'Mon espace' }, { to: '/resources', l: 'Ressources' }].map(({ to, l }) => (
              <li key={l}><Link to={to} className="hover:text-white transition-colors">{l}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">Domaines</h4>
          <ul className="space-y-2 text-sm">
            {['Tech & Digital', 'Entrepreneuriat', 'Finance', 'Marketing', 'Leadership'].map((s) => (
              <li key={s}><Link to="/mentors" className="hover:text-white transition-colors">{s}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2"><MapPin size={14} className="mt-0.5 shrink-0" style={{ color: PRIMARY }} /><span>Cotonou, Bénin</span></li>
            <li className="flex items-center gap-2"><Phone size={14} style={{ color: PRIMARY }} /><span>+229 21 31 00 00</span></li>
            <li className="flex items-center gap-2"><Mail size={14} style={{ color: PRIMARY }} /><span>contact@mentoratbj.com</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs">
          <p>© 2026 MentoratBJ. Tous droits réservés.</p>
          <p className="flex items-center gap-1">Fait avec <Heart size={10} fill={PRIMARY} style={{ color: PRIMARY }} /> au Bénin</p>
        </div>
      </div>
    </footer>
  );
}
