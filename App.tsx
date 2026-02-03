import React, { useState } from 'react';
import Navigation from './components/Navigation';
import KioskHeader from './components/KioskHeader';
import HomeView from './views/HomeView';
import LearningView from './views/LearningView';
import SimulatorView from './views/SimulatorView';
import InfoView from './views/InfoView';
import AdminView from './views/AdminView';
import ReceptionView from './views/ReceptionView';
import { AppView } from './types';
import { AppProvider } from './contexts/AppContext';

const KioskContent: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.HOME);

  // Determine which component to render
  const renderView = () => {
    switch (currentView) {
      case AppView.HOME:
        return <HomeView />;
      case AppView.LEARNING:
        return <LearningView />;
      case AppView.SIMULATOR:
        return <SimulatorView />;
      case AppView.INFO_LEGAL:
        return <InfoView 
            onAdminRequest={() => setCurrentView(AppView.ADMIN)} 
            onReceptionRequest={() => setCurrentView(AppView.RECEPTION)}
        />;
      case AppView.ADMIN:
        return <AdminView onExit={() => setCurrentView(AppView.HOME)} />;
      case AppView.RECEPTION:
        return <ReceptionView onExit={() => setCurrentView(AppView.HOME)} />;
      default:
        return <HomeView />;
    }
  };

  // Views where we hide the main header/nav
  const isFullScreenMode = currentView === AppView.ADMIN || currentView === AppView.RECEPTION;

  return (
    // Full screen container for 43" Kiosk
    // Optimization: Used radial-gradient in class instead of heavy blur divs
    <div className="flex justify-center min-h-screen bg-white overflow-hidden font-sans">
      <div className="w-full h-screen bg-gray-50 flex flex-col relative overflow-hidden text-gray-900 bg-[radial-gradient(circle_at_top_left,_var(--tw-gradient-stops))] from-brand-500/5 via-transparent to-accent-400/5">
        
        {!isFullScreenMode && (
             <div className="px-10 pt-4 z-10 shrink-0">
                <KioskHeader />
             </div>
        )}

        <div className="flex-1 flex flex-col px-10 z-10 overflow-hidden">
          <main className="flex-1 overflow-y-auto no-scrollbar scroll-smooth pt-4 will-change-transform">
            {renderView()}
          </main>
        </div>

        {!isFullScreenMode && (
            <Navigation currentView={currentView} onNavigate={setCurrentView} />
        )}
      </div>
    </div>
  );
};

const App: React.FC = () => {
    return (
        <AppProvider>
            <KioskContent />
        </AppProvider>
    );
}

export default App;