
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { PlanningItem, MarketingData, AppTheme, Appointment, LearningModule } from '../types';
import { MOCK_PLANNING, MOCK_LEARNING_MODULES } from '../constants';
import { colord } from 'colord';

interface AppContextType {
  theme: AppTheme;
  setThemeColors: (primary: string, accent: string) => void;
  
  marketing: MarketingData;
  updateMarketing: (data: Partial<MarketingData>) => void;
  
  planning: PlanningItem[];
  setPlanning: (planning: PlanningItem[]) => void;
  
  appointments: Appointment[];
  addAppointment: (apt: Appointment) => void;
  removeAppointment: (id: string) => void;

  learningModules: LearningModule[];
  setLearningModules: (modules: LearningModule[]) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Initial Marketing Data
const INITIAL_MARKETING: MarketingData = {
  schoolName: "DRIVE",
  schoolNameHighlight: "MASTER",
  heroTitle: "Conduisez avec confiance.",
  heroSubtitle: "Rejoignez l'élite de la conduite. 98% de réussite au premier passage grâce à notre méthode.",
  heroImage: "https://images.unsplash.com/photo-1580273916550-e323be2ebed9?q=80&w=2000&auto=format&fit=crop",
  successCount: 45,
  successLabel: "Nouvelle Promo",
  bookingLink: "https://www.vroomvroom.fr", // Default link
  simulatorDrivingLink: "https://sarool.fr",
  simulatorVRLink: "https://www.google.com",
  simulatorExamLink: "https://www.google.com",
  address: "1234 Safety Blvd, Tomblaine",
  phone: "03 83 12 34 56",
  email: "hello@drivemaster.fr"
};

const INITIAL_APPOINTMENTS: Appointment[] = [
  { id: '1', studentName: 'Alice Dupont', instructor: 'Sarah', date: new Date().toISOString().split('T')[0], time: '10:00', type: 'practice', duration: 60 },
  { id: '2', studentName: 'Thomas Martin', instructor: 'Marc', date: new Date().toISOString().split('T')[0], time: '14:00', type: 'eval', duration: 60 },
];

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // --- STATE ---
  const [theme, setTheme] = useState<AppTheme>({ 
    primaryColor: '#135bec', // New Primary Blue
    accentColor: '#FACC15'   // New Safety Yellow
  });
  const [marketing, setMarketing] = useState<MarketingData>(INITIAL_MARKETING);
  const [planning, setPlanning] = useState<PlanningItem[]>(MOCK_PLANNING);
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [learningModules, setLearningModules] = useState<LearningModule[]>(MOCK_LEARNING_MODULES);

  // --- ACTIONS ---
  
  const updateMarketing = (data: Partial<MarketingData>) => {
    setMarketing(prev => ({ ...prev, ...data }));
  };

  const addAppointment = (apt: Appointment) => {
    setAppointments(prev => [...prev, apt]);
  };

  const removeAppointment = (id: string) => {
    setAppointments(prev => prev.filter(a => a.id !== id));
  };

  const setThemeColors = (primary: string, accent: string) => {
    setTheme({ primaryColor: primary, accentColor: accent });
    
    const root = document.documentElement;

    // Generate Primary Palette
    const base = colord(primary);
    const palette = {
      50: base.lighten(0.45).toRgb(),
      100: base.lighten(0.4).toRgb(),
      500: base.toRgb(),
      600: base.darken(0.1).toRgb(),
      700: base.darken(0.2).toRgb(),
      900: base.darken(0.3).toRgb(),
    };

    Object.entries(palette).forEach(([key, rgb]) => {
      root.style.setProperty(`--brand-${key}`, `${rgb.r} ${rgb.g} ${rgb.b}`);
    });

    // Set Accent Color (Simple override)
    root.style.setProperty('--brand-accent-500', accent);
  };

  // --- INITIALIZATION ---
  useEffect(() => {
    // Set initial colors
    setThemeColors(theme.primaryColor, theme.accentColor);
  }, []);

  return (
    <AppContext.Provider value={{
      theme,
      setThemeColors,
      marketing,
      updateMarketing,
      planning,
      setPlanning,
      appointments,
      addAppointment,
      removeAppointment,
      learningModules,
      setLearningModules
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
