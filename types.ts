
export enum AppView {
  HOME = 'HOME',
  LEARNING = 'LEARNING',
  SIMULATOR = 'SIMULATOR',
  INFO_LEGAL = 'INFO_LEGAL',
  ADMIN = 'ADMIN',
  RECEPTION = 'RECEPTION'
}

export interface PlanningItem {
  id: string;
  time: string;
  activity: string;
  instructor: string;
  status: 'upcoming' | 'live' | 'finished';
}

export interface Appointment {
  id: string;
  studentName: string;
  instructor: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  type: 'practice' | 'exam' | 'eval';
  duration: number; // in minutes
}

export interface NewsItem {
  id: string;
  title: string;
  category: 'CODE' | 'INFO';
  date: string;
  image?: string;
}

export interface LearningModule {
  id: string;
  title: string;
  duration: string;
  link: string;
}

export interface MarketingData {
  // Identity
  schoolName: string;
  schoolNameHighlight: string;
  
  // Home Content
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  successCount: number;
  successLabel: string;
  bookingLink: string; // New field for booking URL
  
  // Simulator Links
  simulatorDrivingLink: string;
  simulatorVRLink: string;
  simulatorExamLink: string;

  // Contact Info
  address: string;
  phone: string;
  email: string;
}

export interface AppTheme {
  primaryColor: string;
  accentColor: string;
}
