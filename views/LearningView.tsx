
import React from 'react';
import { PlayCircle, AlertCircle, ExternalLink } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';

const LearningView: React.FC = () => {
  const { learningModules } = useAppContext();

  return (
    <div className="pb-32 h-full flex flex-col">
       {/* ADAS Section - Main View */}
       <div className="bg-white p-8 rounded-[2.5rem] border border-gray-200 h-full flex flex-col shadow-xl">
        <div className="shrink-0 mb-8 border-b border-gray-100 pb-8">
            <h3 className="text-4xl font-bold text-gray-900 mb-2 flex items-center gap-4">
            <AlertCircle size={40} className="text-accent-500" />
            Focus Examen 2026 : Les ADAS
            </h3>
            <p className="text-gray-500 text-xl mt-2 ml-14">Maîtrisez les nouvelles technologies embarquées.</p>
        </div>
        
        <div className="grid grid-cols-1 gap-6 flex-1 overflow-y-auto pr-2">
          {learningModules.length > 0 ? learningModules.map((item, idx) => (
            <div 
                key={item.id} 
                onClick={() => window.open(item.link, '_blank')}
                className="flex items-center gap-8 p-6 bg-gray-50 rounded-[2rem] hover:bg-white active:bg-gray-100 transition-all border border-gray-100 hover:border-brand-200 hover:shadow-lg shrink-0 group cursor-pointer"
            >
              <div className="text-brand-500 group-hover:scale-110 transition-transform bg-white rounded-full p-2 shadow-sm relative">
                 <PlayCircle size={64} fill="currentColor" className="text-white" />
              </div>
              <div className="flex-1">
                <div className="font-bold text-gray-800 text-3xl mb-2 group-hover:text-brand-600 transition-colors">{item.title}</div>
                <div className="text-xl text-gray-500">Module interactif • {item.duration}</div>
              </div>
              <div className="mr-4 text-gray-300 group-hover:text-brand-500 transition-colors">
                 <ExternalLink size={32} />
              </div>
            </div>
          )) : (
            <div className="flex flex-col items-center justify-center h-full text-gray-400 gap-4">
                <PlayCircle size={64} />
                <p className="text-xl">Aucun cours disponible.</p>
            </div>
          )}
        </div>
       </div>
    </div>
  );
};

export default LearningView;
