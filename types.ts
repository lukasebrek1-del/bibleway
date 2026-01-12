
export type Theme = 'light' | 'dark';

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

export interface Verse {
  id: string;
  book: string;
  chapter: number;
  verse: number;
  text: string;
  translation: string;
  textByLang?: Record<string, string>;
}

export interface BibleTranslation {
  code: string;
  name: string;
  lang: string;
}

export interface BookmarkedVerse {
  id: string;
  book: string;
  chapter: number;
  verse: number;
  text: string;
  timestamp: number;
}

export interface Highlight {
  id: string;
  color: 'yellow' | 'green' | 'blue' | 'pink';
}

export interface Church {
  id: string;
  name: string;
  denomination: string;
  address: string;
  distance: string;
  mapUri?: string;
}

export interface Language {
  code: string;
  name: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
}

export interface UserStreak {
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string;
}

export interface UserBadge {
  badgeId: string;
  earnedAt: string;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  iconName: string;
  color: string;
  category: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

// Fix: Adding missing types for Community, Bible and Learn pages
export interface CrossReference {
  verse: string;
  text: string;
}

export interface PrayerRequest {
  id: string;
  authorName: string;
  text: string;
  category: 'Health' | 'Family' | 'Faith' | 'General';
  prayerCount: number;
  createdAt: string;
  isAnonymous: boolean;
  type: 'Request' | 'Praise';
}

export interface Testimony {
  id: string;
  authorName: string;
  title: string;
  body: string;
  likes: number;
  createdAt: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  verseReference: string;
}

export interface Quiz {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  questions: QuizQuestion[];
}
