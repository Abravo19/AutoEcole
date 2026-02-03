import React from 'react';
import { Car, Glasses, ClipboardCheck, ExternalLink } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';

const SimulatorView: React.FC = () => {
  const { marketing } = useAppContext();

  const simulators = [
    {
      id: 'drive',
      title: "Simulateur de Conduite",
      desc: "Entraînement mécanique & circulation",
      icon: Car,
      image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=1000&auto=format&fit=crop",
      link: marketing.simulatorDrivingLink,
      color: "from-blue-600 to-blue-900"
    },
    {
      id: 'vr',
      title: "Réalité Virtuelle",
      desc: "Immersion 360° & Perception des risques",
      icon: Glasses,
      image: "https://images.unsplash.com/photo-1592478411213-61535fdd861d?q=80&w=1000&auto=format&fit=crop",
      link: marketing.simulatorVRLink,
      color: "from-purple-600 to-purple-900"
    },
    {
      id: 'exam',
      title: "Examen Blanc",
      desc: "Simulation conditions réelles permis",
      icon: ClipboardCheck,
      image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=1000&auto=format&fit=crop",
      link: marketing.simulatorExamLink,
      color: "from-green-600 to-green-900"
    }
  ];

  const handleLaunch = (link: string) => {
    window.open(link, '_blank');
  };

  return (
    <div className="pb-32 h-full flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-5 duration-300">
      
      {/* Header Area */}
      <div className="shrink-0 mb-4 px-2">
        <h2 className="text-3xl font-black text-gray-900 flex items-center gap-3 mb-2">
            Espace Simulation
        </h2>
        <p className="text-lg text-gray-500 border-l-2 border-brand-500 pl-4">Choisissez votre module d'entraînement professionnel.</p>
      </div>

      {/* Simulator Cards Grid */}
      <div className="flex-1 grid grid-rows-3 gap-6 min-h-0">
        {simulators.map((sim) => {
          const Icon = sim.icon;
          return (
            <button
              key={sim.id}
              onClick={() => handleLaunch(sim.link)}
              className="relative w-full h-full rounded-3xl overflow-hidden group shadow-lg border border-gray-200 hover:border-brand-500 transition-colors active:scale-[0.99]"
            >
              {/* Background */}
              <img 
                src={sim.image} 
                alt={sim.title} 
                className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/60 to-transparent" />

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-center items-start text-left pl-12">
                <div className="flex items-center gap-3 mb-4">
                    <div className="size-12 rounded-xl bg-white flex items-center justify-center text-brand-600 shadow-lg">
                         <Icon size={24} />
                    </div>
                    {/* Optimization: Removed backdrop-blur-sm, used solid semi-transparent bg */}
                    <span className="px-3 py-1 rounded-md bg-gray-900/40 border border-white/30 text-xs font-bold uppercase tracking-widest text-white">
                        Logiciel Pro
                    </span>
                </div>
                
                <h3 className="text-3xl font-black text-white mb-2 leading-tight">
                    {sim.title}
                </h3>
                <p className="text-gray-200 text-lg font-medium max-w-md">
                    {sim.desc}
                </p>
              </div>

              {/* Action Button */}
              <div className="absolute right-8 bottom-8">
                  <div className="size-14 rounded-full bg-white text-brand-900 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <ExternalLink size={24} strokeWidth={3} />
                  </div>
              </div>
            </button>
          );
        })}
      </div>

    </div>
  );
};

export default SimulatorView;