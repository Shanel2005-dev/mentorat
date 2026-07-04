import { BookOpen, Video, Headphones, FileText } from 'lucide-react';
import { mockResources } from '../data/mock';
import { useState } from 'react';

const typeIcons = { article: FileText, video: Video, podcast: Headphones, guide: BookOpen };
const typeColors: Record<string, string> = { article: '#3B82F6', video: '#EF4444', podcast: '#8B5CF6', guide: '#D97706' };
const types = ['Tous', 'article', 'video', 'podcast', 'guide'];

export default function ResourcesPage() {
  const [activeType, setActiveType] = useState('Tous');

  const filtered = mockResources.filter(r => activeType === 'Tous' || r.type === activeType);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0F172A' }}>
      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-white mb-2">Ressources</h1>
        <p className="text-slate-400 mb-8">Contenus créés par nos mentors pour accélérer votre développement</p>

        <div className="flex gap-2 flex-wrap mb-8">
          {types.map(t => (
            <button key={t} onClick={() => setActiveType(t)}
              className="px-4 py-1.5 rounded-full text-sm font-medium transition-all capitalize"
              style={activeType === t ? { backgroundColor: '#D97706', color: 'white' } : { backgroundColor: '#1e293b', color: '#94a3b8' }}>
              {t}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map(resource => {
            const Icon = typeIcons[resource.type];
            const color = typeColors[resource.type];
            return (
              <div key={resource.id} className="rounded-2xl p-5" style={{ backgroundColor: '#1e293b' }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${color}20` }}>
                    <Icon size={18} style={{ color }} />
                  </div>
                  <div>
                    <span className="text-xs capitalize text-slate-400">{resource.type}</span>
                    <span className="text-xs text-slate-500 ml-2">· {resource.duration}</span>
                  </div>
                  <span className="ml-auto text-xs px-2 py-0.5 rounded-full bg-slate-700 text-slate-300">{resource.category}</span>
                </div>
                <h3 className="font-bold text-white mb-2">{resource.title}</h3>
                <p className="text-slate-400 text-sm mb-4">{resource.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500">Par {resource.author}</span>
                  <button className="text-sm font-medium px-4 py-1.5 rounded-lg" style={{ backgroundColor: '#D97706', color: 'white' }}>
                    Accéder
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
