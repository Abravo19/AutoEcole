
import React, { useState } from 'react';
import { Lock, Palette, FileText, Calendar, Plus, Trash2, X, Clock, Gamepad2, Car, Glasses, ClipboardCheck, LayoutTemplate, Contact, CalendarPlus, GraduationCap, Link as LinkIcon, Timer } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';
import { PlanningItem, LearningModule } from '../types';

interface AdminViewProps {
  onExit: () => void;
}

const AdminView: React.FC<AdminViewProps> = ({ onExit }) => {
  const { theme, setThemeColors, marketing, updateMarketing, planning, setPlanning, learningModules, setLearningModules } = useAppContext();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState("");
  const [activeTab, setActiveTab] = useState<'design' | 'content' | 'planning' | 'learning'>('design');

  // --- LOGIN LOGIC ---
  const handlePin = (num: string) => {
    const newPin = pin + num;
    setPin(newPin);
    if (newPin === "1234") {
      setIsAuthenticated(true);
      setPin("");
    } else if (newPin.length >= 4) {
      setTimeout(() => setPin(""), 300); // clear on fail
    }
  };

  // --- CONTENT EDIT LOGIC ---
  const handlePlanningUpdate = (id: string, field: keyof PlanningItem, value: any) => {
    setPlanning(planning.map(p => p.id === id ? { ...p, [field]: value } : p));
  };
  const addSession = () => {
    const newSession: PlanningItem = { 
        id: Date.now().toString(), 
        time: "12:00", 
        activity: "Nouvelle Activité", 
        instructor: "Moniteur", 
        status: 'upcoming' 
    };
    setPlanning([...planning, newSession]);
  };
  const removeSession = (id: string) => {
    setPlanning(planning.filter(p => p.id !== id));
  };

  // --- LEARNING MODULES EDIT LOGIC ---
  const handleLearningUpdate = (id: string, field: keyof LearningModule, value: any) => {
    setLearningModules(learningModules.map(m => m.id === id ? { ...m, [field]: value } : m));
  };
  const addLearningModule = () => {
    const newModule: LearningModule = {
        id: Date.now().toString(),
        title: "Nouveau Cours",
        duration: "5 min",
        link: "https://www.youtube.com"
    };
    setLearningModules([...learningModules, newModule]);
  };
  const removeLearningModule = (id: string) => {
    setLearningModules(learningModules.filter(m => m.id !== id));
  };


  if (!isAuthenticated) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-gray-100 pb-20">
        <div className="p-8 bg-white rounded-3xl border border-gray-200 shadow-2xl w-80">
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center text-red-500 mb-4 border border-red-100">
              <Lock size={32} />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Mode Administrateur</h2>
            <p className="text-gray-500 text-sm mt-2">Code PIN requis</p>
          </div>
          
          <div className="flex justify-center gap-4 mb-8">
            {[0, 1, 2, 3].map(i => (
              <div key={i} className={`w-3 h-3 rounded-full border border-gray-300 ${pin.length > i ? 'bg-red-500 border-red-500' : 'bg-gray-100'}`} />
            ))}
          </div>

          <div className="grid grid-cols-3 gap-3">
             {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((num) => (
                <button
                    key={num}
                    onClick={() => handlePin(num.toString())}
                    className={`h-16 rounded-xl text-xl font-bold bg-gray-50 text-gray-900 border border-gray-200 active:bg-red-500 active:text-white transition-colors ${num === 0 ? 'col-start-2' : ''}`}
                >
                    {num}
                </button>
             ))}
          </div>
          <button onClick={onExit} className="mt-8 w-full py-3 text-gray-500 font-medium hover:text-gray-900">Annuler</button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-gray-50 text-gray-900">
      {/* Admin Header */}
      <div className="p-6 bg-white border-b border-gray-200 flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
            Admin Panel
        </h2>
        <button onClick={onExit} className="bg-gray-100 p-2 rounded-lg text-gray-600 hover:bg-gray-200">
            <X size={20} />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex p-4 gap-2 overflow-x-auto border-b border-gray-200 bg-white">
        {[
            { id: 'design', label: 'Design & Identité', icon: Palette },
            { id: 'content', label: 'Contenu Pages', icon: LayoutTemplate },
            { id: 'planning', label: 'Agenda', icon: Calendar },
            { id: 'learning', label: 'E-Learning', icon: GraduationCap },
        ].map(tab => (
            <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl font-bold text-sm transition-all whitespace-nowrap border ${
                    activeTab === tab.id ? 'bg-brand-50 text-brand-600 border-brand-200' : 'bg-white text-gray-500 border-transparent hover:bg-gray-50'
                }`}
            >
                <tab.icon size={16} />
                {tab.label}
            </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-4 pb-32">
        
        {/* TAB: DESIGN & IDENTITY */}
        {activeTab === 'design' && (
            <div className="space-y-6">
                
                {/* School Name */}
                <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                    <h3 className="text-gray-900 font-bold mb-4 flex items-center gap-2">
                        <FileText size={20} className="text-brand-600" /> Nom de l'auto-école
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                             <label className="block text-gray-500 text-xs font-bold mb-2">Partie 1 (Normal)</label>
                             <input 
                                type="text" 
                                value={marketing.schoolName}
                                onChange={(e) => updateMarketing({ schoolName: e.target.value })}
                                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-gray-900 uppercase font-bold focus:border-brand-500 outline-none"
                            />
                        </div>
                        <div>
                             <label className="block text-gray-500 text-xs font-bold mb-2">Partie 2 (Couleur)</label>
                             <input 
                                type="text" 
                                value={marketing.schoolNameHighlight}
                                onChange={(e) => updateMarketing({ schoolNameHighlight: e.target.value })}
                                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-brand-600 uppercase font-bold focus:border-brand-500 outline-none"
                            />
                        </div>
                    </div>
                </div>

                {/* Colors */}
                <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                    <h3 className="text-gray-900 font-bold mb-4 flex items-center gap-2">
                        <Palette size={20} className="text-brand-600" /> Couleurs
                    </h3>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-gray-500 text-sm font-bold mb-3">Couleur Principale</label>
                            <div className="flex items-center gap-4">
                                <input 
                                    type="color" 
                                    value={theme.primaryColor}
                                    onChange={(e) => setThemeColors(e.target.value, theme.accentColor)}
                                    className="w-16 h-16 rounded-xl cursor-pointer bg-transparent border-0 p-0 shadow-sm" 
                                />
                                <div className="flex-1">
                                    <div className="text-gray-900 font-mono">{theme.primaryColor}</div>
                                    <div className="text-gray-400 text-xs mt-1">Utilisé pour les boutons, titres et fonds actifs.</div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <label className="block text-gray-500 text-sm font-bold mb-3">Couleur Secondaire (Accent)</label>
                            <div className="flex items-center gap-4">
                                <input 
                                    type="color" 
                                    value={theme.accentColor}
                                    onChange={(e) => setThemeColors(theme.primaryColor, e.target.value)}
                                    className="w-16 h-16 rounded-xl cursor-pointer bg-transparent border-0 p-0 shadow-sm" 
                                />
                                <div className="flex-1">
                                    <div className="text-gray-900 font-mono">{theme.accentColor}</div>
                                    <div className="text-gray-400 text-xs mt-1">Utilisé pour les mises en avant (ex: Nom école).</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Info */}
                <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                    <h3 className="text-gray-900 font-bold mb-4 flex items-center gap-2">
                        <Contact size={20} className="text-brand-600" /> Coordonnées
                    </h3>
                    <div className="space-y-4">
                        <div>
                            <label className="text-gray-500 text-xs mb-1 block">Adresse</label>
                            <input 
                                type="text" 
                                value={marketing.address} 
                                onChange={(e) => updateMarketing({ address: e.target.value })}
                                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-gray-900 text-sm focus:border-brand-500 outline-none"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-gray-500 text-xs mb-1 block">Téléphone</label>
                                <input 
                                    type="text" 
                                    value={marketing.phone} 
                                    onChange={(e) => updateMarketing({ phone: e.target.value })}
                                    className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-gray-900 text-sm focus:border-brand-500 outline-none"
                                />
                            </div>
                            <div>
                                <label className="text-gray-500 text-xs mb-1 block">Email</label>
                                <input 
                                    type="text" 
                                    value={marketing.email} 
                                    onChange={(e) => updateMarketing({ email: e.target.value })}
                                    className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-gray-900 text-sm focus:border-brand-500 outline-none"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* TAB: CONTENT PAGES */}
        {activeTab === 'content' && (
            <div className="space-y-6">
                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                    <h3 className="text-gray-900 font-bold mb-4">Page d'Accueil</h3>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-gray-500 text-xs mb-1">Image de fond (URL)</label>
                            <input 
                                type="text" 
                                value={marketing.heroImage} 
                                onChange={(e) => updateMarketing({ heroImage: e.target.value })}
                                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-gray-900 focus:border-brand-500 outline-none font-mono text-xs"
                                placeholder="https://..."
                            />
                             <div className="mt-2 h-20 w-full rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
                                <img src={marketing.heroImage} className="w-full h-full object-cover opacity-80" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-gray-500 text-xs mb-1">Titre Principal</label>
                            <input 
                                type="text" 
                                value={marketing.heroTitle} 
                                onChange={(e) => updateMarketing({ heroTitle: e.target.value })}
                                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-gray-900 focus:border-brand-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-500 text-xs mb-1">Sous-titre</label>
                            <textarea 
                                value={marketing.heroSubtitle} 
                                onChange={(e) => updateMarketing({ heroSubtitle: e.target.value })}
                                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-gray-900 focus:border-brand-500 outline-none h-24"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-500 text-xs mb-1">Label Succès</label>
                            <input 
                                type="text" 
                                value={marketing.successLabel} 
                                onChange={(e) => updateMarketing({ successLabel: e.target.value })}
                                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-gray-900 focus:border-brand-500 outline-none"
                            />
                        </div>
                    </div>
                </div>

                {/* Simulation Link Config */}
                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                    <h3 className="text-gray-900 font-bold mb-4 flex items-center gap-2">
                        <Gamepad2 size={20} className="text-brand-600" />
                        Liens Logiciels & Réservation
                    </h3>
                    <div className="space-y-4">
                        <div className="p-4 bg-brand-50 rounded-xl border border-brand-100">
                            <label className="text-brand-700 text-xs font-bold mb-1 flex items-center gap-2">
                                <CalendarPlus size={14} /> Lien Prise de RDV (Bouton Accueil)
                            </label>
                            <input 
                                type="text" 
                                value={marketing.bookingLink} 
                                onChange={(e) => updateMarketing({ bookingLink: e.target.value })}
                                className="w-full bg-white border border-brand-200 rounded-lg p-3 text-brand-900 font-mono text-sm focus:border-brand-500 outline-none"
                                placeholder="https://..."
                            />
                            <p className="text-brand-400 text-[10px] mt-1 italic">Le bouton "Réserver" de l'accueil ouvrira ce lien.</p>
                        </div>

                        <div>
                            <label className="text-gray-500 text-xs mb-1 flex items-center gap-2">
                                <Car size={14} /> Simulateur de Conduite
                            </label>
                            <input 
                                type="text" 
                                value={marketing.simulatorDrivingLink} 
                                onChange={(e) => updateMarketing({ simulatorDrivingLink: e.target.value })}
                                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-gray-900 font-mono text-sm focus:border-brand-500 outline-none"
                                placeholder="https://..."
                            />
                        </div>
                        <div>
                            <label className="text-gray-500 text-xs mb-1 flex items-center gap-2">
                                <Glasses size={14} /> Réalité Virtuelle
                            </label>
                            <input 
                                type="text" 
                                value={marketing.simulatorVRLink} 
                                onChange={(e) => updateMarketing({ simulatorVRLink: e.target.value })}
                                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-gray-900 font-mono text-sm focus:border-brand-500 outline-none"
                                placeholder="https://..."
                            />
                        </div>
                        <div>
                            <label className="text-gray-500 text-xs mb-1 flex items-center gap-2">
                                <ClipboardCheck size={14} /> Examen Blanc
                            </label>
                            <input 
                                type="text" 
                                value={marketing.simulatorExamLink} 
                                onChange={(e) => updateMarketing({ simulatorExamLink: e.target.value })}
                                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-gray-900 font-mono text-sm focus:border-brand-500 outline-none"
                                placeholder="https://..."
                            />
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* TAB: PLANNING */}
        {activeTab === 'planning' && (
            <div className="space-y-4">
                <button onClick={addSession} className="w-full py-3 bg-brand-50 text-brand-600 border border-brand-200 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-brand-100">
                    <Plus size={20} /> Ajouter Séance
                </button>
                {planning.map((item) => (
                    <div key={item.id} className="bg-white p-4 rounded-2xl border border-gray-200 flex flex-col gap-3 shadow-sm">
                        <div className="flex justify-between items-start">
                            <input 
                                value={item.activity}
                                onChange={(e) => handlePlanningUpdate(item.id, 'activity', e.target.value)}
                                className="bg-transparent text-gray-900 font-bold border-b border-gray-200 focus:border-brand-500 outline-none w-2/3"
                                placeholder="Activité"
                            />
                            <button onClick={() => removeSession(item.id)} className="text-red-400 p-1 hover:text-red-600"><Trash2 size={18} /></button>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            <div className="flex items-center gap-1 bg-gray-50 rounded-lg px-2 border border-gray-200">
                                <Clock size={14} className="text-gray-400" />
                                <input 
                                    type="time" 
                                    value={item.time} 
                                    onChange={(e) => handlePlanningUpdate(item.id, 'time', e.target.value)}
                                    className="bg-transparent text-sm text-gray-900 w-full outline-none py-2"
                                />
                            </div>
                             <input 
                                value={item.instructor}
                                onChange={(e) => handlePlanningUpdate(item.id, 'instructor', e.target.value)}
                                className="bg-gray-50 text-sm text-gray-900 px-2 rounded-lg border border-gray-200 outline-none"
                                placeholder="Moniteur"
                            />
                            <select 
                                value={item.status}
                                onChange={(e) => handlePlanningUpdate(item.id, 'status', e.target.value)}
                                className="bg-gray-50 text-sm text-gray-600 px-1 rounded-lg border border-gray-200 outline-none"
                            >
                                <option value="upcoming">Futur</option>
                                <option value="live">En cours</option>
                                <option value="finished">Terminé</option>
                            </select>
                        </div>
                    </div>
                ))}
            </div>
        )}

        {/* TAB: E-LEARNING (Videos) */}
        {activeTab === 'learning' && (
             <div className="space-y-4">
                <button onClick={addLearningModule} className="w-full py-3 bg-brand-50 text-brand-600 border border-brand-200 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-brand-100">
                    <Plus size={20} /> Ajouter Module Vidéo
                </button>
                {learningModules.length > 0 ? learningModules.map((item) => (
                    <div key={item.id} className="bg-white p-4 rounded-2xl border border-gray-200 flex flex-col gap-3 shadow-sm">
                        <div className="flex justify-between items-start gap-2">
                            <div className="flex-1">
                                <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Titre du module</label>
                                <input 
                                    value={item.title}
                                    onChange={(e) => handleLearningUpdate(item.id, 'title', e.target.value)}
                                    className="w-full bg-transparent text-gray-900 font-bold border-b border-gray-200 focus:border-brand-500 outline-none py-1"
                                    placeholder="Ex: Freinage d'urgence"
                                />
                            </div>
                            <button onClick={() => removeLearningModule(item.id)} className="text-red-400 p-2 hover:text-red-600 hover:bg-red-50 rounded-lg"><Trash2 size={18} /></button>
                        </div>
                        
                        <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg border border-gray-200">
                             <LinkIcon size={14} className="text-gray-400 shrink-0" />
                             <input 
                                value={item.link}
                                onChange={(e) => handleLearningUpdate(item.id, 'link', e.target.value)}
                                className="bg-transparent text-sm text-blue-600 w-full outline-none font-mono"
                                placeholder="https://youtube.com/..."
                            />
                        </div>

                        <div className="flex items-center gap-2">
                             <Timer size={14} className="text-gray-400" />
                             <input 
                                value={item.duration}
                                onChange={(e) => handleLearningUpdate(item.id, 'duration', e.target.value)}
                                className="bg-gray-50 border border-gray-200 rounded-lg px-2 py-1 text-xs text-gray-600 outline-none w-24"
                                placeholder="Durée (ex: 5 min)"
                            />
                        </div>
                    </div>
                )) : (
                    <div className="text-center text-gray-400 py-10">
                        Aucun module configuré.
                    </div>
                )}
            </div>
        )}

      </div>
    </div>
  );
};

export default AdminView;
