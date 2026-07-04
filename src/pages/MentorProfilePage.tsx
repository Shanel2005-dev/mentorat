import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Globe, Calendar, MessageCircle } from 'lucide-react';
import { mockMentors } from '../data/mock';
import { useState } from 'react';

const timeSlots = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'];

export default function MentorProfilePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const mentor = mockMentors.find(m => m.id === id);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [booked, setBooked] = useState(false);

  if (!mentor) return <div className="text-center py-20 text-slate-400">Mentor introuvable</div>;

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0F172A' }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-400 hover:text-white mb-6 text-sm">
          <ArrowLeft size={16} />Retour
        </button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main */}
          <div className="md:col-span-2 space-y-5">
            <div className="rounded-2xl p-6" style={{ backgroundColor: '#1e293b' }}>
              <div className="flex gap-5 mb-5">
                <img src={mentor.avatar} alt={mentor.name} className="w-20 h-20 rounded-2xl object-cover" />
                <div>
                  <h1 className="text-2xl font-bold text-white">{mentor.name}</h1>
                  <p className="text-slate-400">{mentor.title} · {mentor.company}</p>
                  <p className="text-sm text-slate-500 flex items-center gap-1 mt-1"><Globe size={13} />{mentor.country} · {mentor.languages.join(', ')}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm">
                    <span className="flex items-center gap-1 text-yellow-400"><Star size={13} fill="currentColor" />{mentor.rating} ({mentor.reviewCount} avis)</span>
                    <span className="text-slate-400">{mentor.sessions} sessions réalisées</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                {mentor.expertise.map(e => (
                  <span key={e} className="text-sm px-3 py-1 rounded-full" style={{ backgroundColor: 'rgba(217,119,6,0.2)', color: '#D97706' }}>{e}</span>
                ))}
              </div>
              <p className="text-slate-300 leading-relaxed">{mentor.bio}</p>
            </div>
          </div>

          {/* Booking */}
          <div>
            <div className="rounded-2xl p-5 sticky top-24" style={{ backgroundColor: '#1e293b' }}>
              <p className="text-3xl font-bold text-white mb-1">{mentor.sessionPrice.toLocaleString()}</p>
              <p className="text-slate-400 text-sm mb-5">FCFA par session de 60 min</p>

              {booked ? (
                <div className="text-center py-4">
                  <div className="text-4xl mb-3">🎉</div>
                  <p className="font-bold text-white">Session réservée !</p>
                  <p className="text-slate-400 text-sm mt-1">Créneau : {selectedSlot}</p>
                  <p className="text-slate-400 text-xs mt-1">Lien de visio envoyé par email</p>
                </div>
              ) : (
                <>
                  <p className="text-sm font-medium text-white mb-3">Choisir un créneau</p>
                  <div className="grid grid-cols-2 gap-2 mb-5">
                    {timeSlots.map(slot => (
                      <button key={slot}
                        onClick={() => setSelectedSlot(slot)}
                        className="py-2 rounded-xl text-sm font-medium transition-all"
                        style={selectedSlot === slot ? { backgroundColor: '#D97706', color: 'white' } : { backgroundColor: '#0F172A', color: '#94a3b8' }}>
                        {slot}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => selectedSlot && setBooked(true)}
                    disabled={!selectedSlot || !mentor.available}
                    className="w-full py-3 rounded-xl font-bold text-sm mb-3 disabled:opacity-40"
                    style={{ backgroundColor: '#D97706', color: 'white' }}
                  >
                    {!mentor.available ? 'Indisponible' : selectedSlot ? 'Réserver cette session' : 'Choisir un créneau'}
                  </button>
                  <button className="w-full py-3 rounded-xl font-medium text-sm flex items-center justify-center gap-2 border border-slate-600 text-white hover:border-amber-500 transition-colors">
                    <MessageCircle size={16} />Envoyer un message
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
