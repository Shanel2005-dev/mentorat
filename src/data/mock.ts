import type { Mentor, MentoringSession, Resource, Goal } from '../types';

export const mockMentors: Mentor[] = [
  { id: 'm1', name: 'Dr. Ama Nkrumah', avatar: 'https://i.pravatar.cc/150?img=5', title: 'CTO & Co-fondatrice', company: 'TechAfrica VC (Ghana)', expertise: ['Tech entrepreneuriat', 'Levée de fonds', 'Product management'], country: 'Ghana', languages: ['Français', 'Anglais'], sessionPrice: 25000, rating: 4.9, reviewCount: 89, sessions: 156, bio: 'Ancienne ingénieure chez Google, j\'ai co-fondé TechAfrica qui a investi dans 40+ startups africaines. Je mentor des entrepreneurs tech sur la création de produit et la recherche de financement.', available: true, nextSlot: '2026-06-20 09:00' },
  { id: 'm2', name: 'Ibrahima Coulibaly', avatar: 'https://i.pravatar.cc/150?img=12', title: 'Directeur Marketing Afrique', company: 'MTN Group (Sénégal)', expertise: ['Marketing digital', 'Growth hacking', 'Branding Afrique'], country: 'Sénégal', languages: ['Français', 'Wolof', 'Anglais'], sessionPrice: 18000, rating: 4.8, reviewCount: 67, sessions: 98, bio: 'Avec 15 ans en marketing dans les télécoms africains, j\'accompagne les startups dans leur stratégie go-to-market pour l\'Afrique de l\'Ouest.', available: true, nextSlot: '2026-06-21 14:00' },
  { id: 'm3', name: 'Kemi Adebayo', avatar: 'https://i.pravatar.cc/150?img=35', title: 'Avocate d\'affaires', company: 'KEMI Legal (Nigeria)', expertise: ['Droit des affaires', 'Propriété intellectuelle', 'Contrats startups'], country: 'Nigeria', languages: ['Français', 'Anglais', 'Yoruba'], sessionPrice: 30000, rating: 4.7, reviewCount: 45, sessions: 72, bio: 'Spécialiste du droit des affaires international et des contrats technologiques. J\'aide les startups à sécuriser leurs actifs et négocier leurs partenariats.', available: false, nextSlot: '2026-06-25 10:00' },
  { id: 'm4', name: 'Laurent Bossou', avatar: 'https://i.pravatar.cc/150?img=15', title: 'Expert Finance & Impact', company: 'Fondation Bénin Innovation', expertise: ['Finance d\'impact', 'ESG', 'Business plan'], country: 'Bénin', languages: ['Français', 'Fon'], sessionPrice: 15000, rating: 4.9, reviewCount: 34, sessions: 61, bio: 'Expert en finance d\'impact basé à Cotonou. J\'ai accompagné plus de 60 entrepreneurs béninois dans leur développement financier.', available: true, nextSlot: '2026-06-19 16:00' },
];

export const mockSessions: MentoringSession[] = [
  { id: 'ses1', mentorId: 'm1', mentorName: 'Dr. Ama Nkrumah', date: '2026-06-20', time: '09:00', topic: 'Stratégie levée de fonds seed', status: 'upcoming' },
  { id: 'ses2', mentorId: 'm4', mentorName: 'Laurent Bossou', date: '2026-06-10', time: '14:00', topic: 'Révision business plan Year 1', status: 'completed', notes: 'Revoir les projections revenue Q3. Identifier KPIs prioritaires.' },
  { id: 'ses3', mentorId: 'm2', mentorName: 'Ibrahima Coulibaly', date: '2026-05-28', time: '10:00', topic: 'Go-to-market Bénin & Togo', status: 'completed' },
];

export const mockResources: Resource[] = [
  { id: 'r1', title: 'Guide complet : Lever des fonds en Afrique', type: 'guide', category: 'Finance', author: 'Dr. Ama Nkrumah', duration: '45 min', url: '#', description: 'Guide pratique pour préparer sa levée de fonds Series A en Afrique de l\'Ouest.' },
  { id: 'r2', title: 'Startup Africa Podcast — Ep. 45', type: 'podcast', category: 'Entrepreneuriat', author: 'StartupBlog Africa', duration: '52 min', url: '#', description: 'Interview avec 3 fondateurs béninois sur leurs défis et succès en 2024.' },
  { id: 'r3', title: 'Legal 101 pour startups africaines', type: 'article', category: 'Juridique', author: 'Kemi Adebayo', duration: '12 min', url: '#', description: 'Les bases légales indispensables : statuts, IP, contrats fondateurs, vesting.' },
  { id: 'r4', title: 'Growth Hacking : Acquisition clients 0 budget', type: 'video', category: 'Marketing', author: 'Ibrahima Coulibaly', duration: '28 min', url: '#', description: 'Techniques de growth hacking adaptées aux marchés africains avec Mobile Money.' },
];

export const mockGoals: Goal[] = [
  { id: 'g1', title: 'Finaliser pitch deck pour investisseurs', deadline: '2026-06-30', progress: 70, status: 'active' },
  { id: 'g2', title: 'Atteindre 100 utilisateurs actifs', deadline: '2026-07-15', progress: 45, status: 'active' },
  { id: 'g3', title: 'Préparer legal kit startup', deadline: '2026-06-15', progress: 100, status: 'completed' },
];

export const expertises = ['Tous', 'Tech', 'Finance', 'Marketing', 'Juridique', 'Entrepreneuriat'];
