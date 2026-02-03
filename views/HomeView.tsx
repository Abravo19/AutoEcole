
import React from 'react';
import { ChevronRight, Clock, User, Star, Newspaper, CalendarPlus, ArrowUpRight, BookOpen, AlertCircle } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';
import { MOCK_NEWS } from '../constants';

const HomeView: React.FC = () => {
  const { marketing, planning } = useAppContext();

  return (
    <div className="flex flex-col gap-6 pb-32 animate-in fade-in duration-300 h-full">
      
      {/* 1. Hero Section (Compact) */}
      <div className="relative h-[32vh] min-h-[300px] rounded-3xl overflow-hidden shadow-lg bg-gray-900 group shrink-0 border border-gray-200 transform-gpu">
        <img 
          src={marketing.heroImage} 
          alt="School Hero" 
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent" />
        
        <div className="absolute top-6 right-6 bg-white/95 border border-white/50 px-4 py-2 rounded-xl flex items-center gap-3 shadow-md">
             <div className="bg-accent-400 text-white p-1.5 rounded-lg shadow-sm">
                <Star size={18} fill="currentColor" />
             </div>
             <div>
                <div className="text-gray-900 font-bold text-xs">98% Réussite</div>
             </div>
        </div>

        <div className="absolute bottom-0 left-0 p-8 w-full max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-600 border border-brand-500/50 w-fit mb-4 shadow-lg">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-white">{marketing.successLabel}</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-black text-white mb-3 leading-[1.1] drop-shadow-md">
            {marketing.heroTitle}
          </h2>
          <p className="text-gray-200 text-lg leading-relaxed border-l-4 border-accent-400 pl-4 drop-shadow-sm line-clamp-2">
            {marketing.heroSubtitle}
          </p>
        </div>
      </div>

      {/* 2. Content Grid: Planning | News | Booking */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-0">
        
        {/* Left Col: Daily Schedule */}
        <div className="bg-white rounded-3xl border border-gray-200 flex flex-col min-h-0 overflow-hidden shadow-lg">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between shrink-0 bg-gray-50/50">
                <div className="flex items-center gap-3">
                    <div className="size-10 bg-brand-50 rounded-lg flex items-center justify-center text-brand-600 border border-brand-100">
                        <Clock size={20} />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-gray-900">Planning du jour</h3>
                        <p className="text-gray-500 text-xs">Salle Principale</p>
                    </div>
                </div>
                <div className="bg-white border border-gray-200 px-3 py-1.5 rounded-lg shadow-sm">
                    <span className="text-[10px] text-brand-600 font-bold uppercase tracking-widest">En direct</span>
                </div>
            </div>
            
            <div className="p-5 space-y-3 overflow-y-auto flex-1 bg-white">
                {planning.length > 0 ? planning.map((item) => (
                    <div key={item.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-2xl border border-gray-100 hover:border-brand-200 transition-colors">
                        <div className={`flex flex-col items-center justify-center size-16 rounded-xl font-bold shrink-0 ${
                            item.status === 'live' 
                            ? 'bg-brand-600 text-white shadow-md' 
                            : 'bg-white text-gray-400 border border-gray-200'
                        }`}>
                            <span className="text-lg">{item.time}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className={`font-bold text-base truncate mb-0.5 ${item.status === 'finished' ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                                {item.activity}
                            </div>
                            <div className="text-xs text-gray-500 flex items-center gap-2">
                                <User size={12} className="text-brand-500" /> 
                                <span className="font-medium">{item.instructor}</span>
                            </div>
                        </div>
                        {item.status === 'live' && (
                            <div className="size-3 rounded-full bg-accent-400 shadow-sm border border-white"></div>
                        )}
                    </div>
                )) : (
                    <div className="h-full flex flex-col items-center justify-center text-gray-400 gap-4 opacity-70">
                        <Clock size={40} />
                        <span className="text-base font-medium">Aucune séance prévue.</span>
                    </div>
                )}
            </div>
        </div>

        {/* Right Col: News & Booking */}
        <div className="flex flex-col gap-6 min-h-0">
            
            {/* News Feed */}
            <div className="flex-1 bg-white rounded-3xl border border-gray-200 flex flex-col min-h-0 overflow-hidden shadow-lg relative">
                <div className="p-5 border-b border-gray-100 flex items-center justify-between shrink-0 bg-gray-50/50">
                    <div className="flex items-center gap-3">
                        <div className="size-10 bg-accent-50 rounded-lg flex items-center justify-center text-accent-600 border border-accent-100">
                            <Newspaper size={20} />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900">Actualités & Code</h3>
                            <p className="text-gray-500 text-xs">Mises à jour récentes</p>
                        </div>
                    </div>
                </div>

                <div className="p-5 overflow-y-auto flex-1 space-y-4">
                    {MOCK_NEWS.map((news) => (
                        <div key={news.id} className="group flex gap-4 items-start cursor-pointer">
                            {news.image ? (
                                <img src={news.image} alt="" className="w-16 h-16 rounded-xl object-cover bg-gray-100 shrink-0 border border-gray-100" />
                            ) : (
                                <div className="w-16 h-16 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400 shrink-0 border border-gray-100">
                                    <BookOpen size={24} />
                                </div>
                            )}
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${
                                        news.category === 'CODE' 
                                        ? 'bg-red-50 text-red-600 border-red-100' 
                                        : 'bg-blue-50 text-brand-600 border-brand-100'
                                    }`}>
                                        {news.category === 'CODE' ? 'RÉFORME' : 'INFO'}
                                    </span>
                                    <span className="text-[10px] text-gray-400">{news.date}</span>
                                </div>
                                <h4 className="font-bold text-gray-900 text-sm leading-tight group-hover:text-brand-600 transition-colors line-clamp-2">
                                    {news.title}
                                </h4>
                            </div>
                            <ArrowUpRight size={16} className="text-gray-300 group-hover:text-brand-600 transition-colors" />
                        </div>
                    ))}
                </div>
            </div>

            {/* Quick Booking CTA - Updated with onClick */}
            <div 
                onClick={() => window.open(marketing.bookingLink, '_blank')}
                className="bg-brand-600 rounded-3xl p-6 shadow-xl flex items-center justify-between relative overflow-hidden shrink-0 group cursor-pointer active:scale-[0.98] transition-all hover:bg-brand-700"
            >
                {/* Decor */}
                <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                
                <div className="flex items-center gap-5 relative z-10">
                    <div className="size-14 bg-white/20 rounded-2xl flex items-center justify-center text-white backdrop-blur-sm border border-white/10 shadow-inner">
                        <CalendarPlus size={28} />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white leading-none mb-1">Réserver une leçon</h3>
                        <p className="text-brand-100 text-sm">Prise de RDV en ligne</p>
                    </div>
                </div>
                
                <div className="h-10 w-10 bg-white rounded-full flex items-center justify-center text-brand-600 shadow-lg group-hover:scale-110 transition-transform">
                    <ChevronRight size={24} />
                </div>
            </div>

        </div>
      </div>
    </div>
  );
};

export default HomeView;
