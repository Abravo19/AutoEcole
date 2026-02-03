import React, { useState } from 'react';
import { User, Calendar, LogOut, FileText } from 'lucide-react';
import { RadialBarChart, RadialBar, ResponsiveContainer, Legend } from 'recharts';
import { MOCK_STUDENT } from '../constants';

const StudentView: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [pin, setPin] = useState("");

  const handleKeypad = (num: string) => {
    if (pin.length < 4) {
      setPin(prev => prev + num);
    }
  };

  const handleLogin = () => {
    if (pin.length === 4) {
      setIsLoggedIn(true);
      setPin("");
    }
  };

  // Prepare chart data
  const chartData = MOCK_STUDENT.skills.map((skill, index) => ({
    name: skill.name,
    uv: skill.progress,
    fill: ['#0ea5e9', '#0284c7', '#0369a1', '#f97316'][index] || '#8884d8'
  }));

  if (!isLoggedIn) {
    return (
      <div className="h-full flex flex-col items-center justify-center pb-40">
        <div className="bg-white p-12 rounded-[3rem] border border-gray-200 w-full max-w-2xl shadow-2xl">
          <div className="text-center mb-12">
            <div className="w-32 h-32 bg-brand-50 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md border border-brand-100">
              <User size={64} className="text-brand-600" />
            </div>
            <h2 className="text-4xl font-bold text-gray-900">Espace Élève</h2>
            <p className="text-gray-500 mt-4 text-xl">Entrez votre code personnel</p>
          </div>

          <div className="flex justify-center mb-10 gap-6">
            {[0, 1, 2, 3].map(i => (
              <div key={i} className={`w-6 h-6 rounded-full transition-colors border border-gray-200 ${pin.length > i ? 'bg-brand-500 border-brand-500' : 'bg-gray-100'}`} />
            ))}
          </div>

          <div className="grid grid-cols-3 gap-6 mb-10">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
              <button
                key={num}
                onClick={() => handleKeypad(num.toString())}
                className="h-28 bg-gray-50 rounded-3xl text-4xl font-bold text-gray-900 active:bg-brand-600 active:text-white transition-colors shadow-sm border border-gray-200"
              >
                {num}
              </button>
            ))}
            <div className="col-start-2">
              <button
                onClick={() => handleKeypad("0")}
                className="w-full h-28 bg-gray-50 rounded-3xl text-4xl font-bold text-gray-900 active:bg-brand-600 active:text-white transition-colors shadow-sm border border-gray-200"
              >
                0
              </button>
            </div>
          </div>
          
          <button 
            onClick={handleLogin}
            disabled={pin.length !== 4}
            className="w-full py-6 bg-brand-600 text-white rounded-3xl font-bold text-2xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-brand-500 transition-colors shadow-xl shadow-brand-500/30"
          >
            Connexion
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-32 space-y-8 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="flex items-center justify-between bg-white p-8 rounded-[2.5rem] border border-gray-200 shadow-xl">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 bg-brand-50 rounded-full flex items-center justify-center border-4 border-white text-3xl font-bold text-brand-600 shadow-lg">
            AD
          </div>
          <div>
            <h2 className="text-4xl font-bold text-gray-900">{MOCK_STUDENT.name}</h2>
            <p className="text-brand-600 text-xl mt-1 font-medium">Forfait B - 20h</p>
          </div>
        </div>
        <button onClick={() => setIsLoggedIn(false)} className="p-6 bg-gray-50 rounded-3xl text-gray-400 hover:bg-red-50 hover:text-red-500 border border-gray-100 transition-colors">
          <LogOut size={32} />
        </button>
      </div>

      {/* Stats - Recharts */}
      <div className="bg-white p-8 rounded-[2.5rem] border border-gray-200 shadow-lg">
        <h3 className="text-2xl font-bold text-gray-900 mb-4 ml-2">Progression Compétences</h3>
        <div className="h-[400px] w-full relative">
          {/* Optimization: Removed animation prop from Chart to prevent re-render jank on low-end devices if needed, but Recharts handles it okay. Main fix is removing parent container blurs. */}
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart innerRadius="20%" outerRadius="100%" barSize={32} data={chartData}>
              <RadialBar
                label={{ position: 'insideStart', fill: '#1f2937', fontSize: 20, fontWeight: 'bold' }}
                background
                dataKey="uv"
              />
              <Legend 
                iconSize={20} 
                layout="vertical" 
                verticalAlign="middle" 
                wrapperStyle={{ right: 0, fontSize: '1.25rem', color: '#4b5563' }} 
              />
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Next Lesson Card - Optimized: Removed backdrop-blur */}
      <div className="bg-brand-600 p-8 rounded-[2.5rem] shadow-2xl text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-10 transform translate-x-10 -translate-y-10">
             <Calendar size={200} />
        </div>
        <div className="relative z-10">
            <div className="flex items-start justify-between mb-6">
            <div>
                <div className="text-brand-100 text-lg uppercase font-bold mb-2 tracking-widest">Prochaine leçon</div>
                <div className="text-4xl font-bold">Mardi 24 Octobre</div>
                <div className="text-6xl font-black mt-2">14:00</div>
            </div>
            </div>
            <div className="flex gap-4 mt-6">
            <div className="bg-white/20 px-6 py-3 rounded-2xl text-xl font-medium border border-white/10">Moniteur: Sarah</div>
            <div className="bg-white/20 px-6 py-3 rounded-2xl text-xl font-medium border border-white/10">Véhicule: Zoé #04</div>
            </div>
        </div>
      </div>

      {/* Livret Link */}
      <button className="w-full bg-white p-8 rounded-[2.5rem] flex items-center justify-between group active:bg-gray-50 transition-colors shadow-lg border border-gray-200">
        <div className="flex items-center gap-6">
          <div className="p-4 bg-brand-50 rounded-2xl border border-brand-100">
             <FileText size={48} className="text-brand-600" />
          </div>
          <div className="text-left">
            <div className="font-bold text-gray-900 text-2xl">Livret d'apprentissage</div>
            <div className="text-gray-500 text-lg mt-1">Consulter les remarques et progrès</div>
          </div>
        </div>
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center transition-transform text-gray-400">
            <span className="text-2xl">→</span>
        </div>
      </button>

    </div>
  );
};

export default StudentView;