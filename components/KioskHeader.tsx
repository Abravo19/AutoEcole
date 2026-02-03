import React, { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';

const KioskHeader: React.FC = () => {
  const [date, setDate] = useState(new Date());
  const { marketing } = useAppContext();

  useEffect(() => {
    const timer = setInterval(() => setDate(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex justify-between items-center py-8 border-b border-gray-200 mb-6 select-none">
      <div className="flex items-center gap-4">
        <div className="size-16 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600 border border-brand-100 shadow-sm">
             <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>
        </div>
        <div className="flex flex-col">
            <h1 className="text-3xl font-black tracking-tight text-gray-900 uppercase leading-none">
                {marketing.schoolName}
                <span className="text-brand-600 ml-1">{marketing.schoolNameHighlight}</span>
            </h1>
            <p className="text-sm text-gray-500 font-medium tracking-widest uppercase mt-1">Academy</p>
        </div>
      </div>

      <div className="flex items-center gap-6 bg-white px-6 py-3 rounded-2xl border border-gray-200 shadow-sm">
        <div className="flex flex-col items-end">
             <span className="text-3xl font-bold text-gray-900 tabular-nums leading-none">
                {date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
            </span>
             <div className="flex items-center gap-2 mt-1">
                <span className="text-sm font-medium text-gray-500 capitalize">
                    {date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
                </span>
            </div>
        </div>
        <div className="h-10 w-px bg-gray-200"></div>
        <Calendar size={28} className="text-accent-500" />
      </div>
    </div>
  );
};

export default KioskHeader;