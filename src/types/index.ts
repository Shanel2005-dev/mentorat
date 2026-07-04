export interface Mentor {
  id: string;
  name: string;
  avatar: string;
  title: string;
  company: string;
  expertise: string[];
  country: string;
  languages: string[];
  sessionPrice: number;
  rating: number;
  reviewCount: number;
  sessions: number;
  bio: string;
  available: boolean;
  nextSlot: string;
}

export interface MentoringSession {
  id: string;
  mentorId: string;
  mentorName: string;
  date: string;
  time: string;
  topic: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  notes?: string;
}

export interface Resource {
  id: string;
  title: string;
  type: 'article' | 'video' | 'podcast' | 'guide';
  category: string;
  author: string;
  duration?: string;
  url: string;
  description: string;
}

export interface Goal {
  id: string;
  title: string;
  deadline: string;
  progress: number;
  status: 'active' | 'completed';
}
