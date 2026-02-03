import React from 'react';
import { Home, GraduationCap, Info, Car } from 'lucide-react';
import { AppView } from '../types';

interface NavigationProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, onNavigate }) => {
  const navItems = [
    { id: AppView.HOME, label: 'Accueil', icon: Home },
    { id: AppView.LEARNING, label: 'Cours', icon: GraduationCap },
    { id: AppView.SIMULATOR, label: 'Simulateurs', icon: Car },
    { id: AppView.INFO_LEGAL, label: 'Infos', icon: Info },
  ];

  return (
    <nav className="shrink-0 bg-white border-t border-gray-200 h-28 flex justify-around items-center z-50 pb-2 shadow-[0_-5px_20px_rgba(0,0,0,0.02)]">
      {navItems.map((item) => {
        const isActive = currentView === item.id;
        const Icon = item.icon;
        
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className="flex flex-col items-center justify-center w-full h-full relative group"
          >
            {isActive && (
                <div className="absolute top-0 w-16 h-1 bg-brand-600 rounded-b-lg shadow-[0_0_10px_rgba(19,91,236,0.4)]" />
            )}
            
            <div className={`p-3 rounded-xl transition-all duration-300 ${
                isActive 
                ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/25 translate-y-[-4px]' 
                : 'text-gray-400 group-hover:text-gray-600'
            }`}>
                <Icon size={32} strokeWidth={isActive ? 2.5 : 2} />
            </div>
            
            <span className={`text-xs mt-2 font-bold tracking-wider uppercase transition-colors duration-300 ${
                isActive ? 'text-brand-700' : 'text-gray-400'
            }`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};

export default Navigation;