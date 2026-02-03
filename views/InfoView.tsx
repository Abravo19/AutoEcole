import React from 'react';
import { Smile, Meh, Frown, Shield, Euro, FileText, Lock, MapPin, Phone, Mail, CalendarRange } from 'lucide-react';
import { LEGAL_TEXT } from '../constants';
import { AppView } from '../types';
import { useAppContext } from '../contexts/AppContext';

interface InfoViewProps {
  onAdminRequest: () => void;
  onReceptionRequest: () => void;
}

const InfoView: React.FC<InfoViewProps> = ({ onAdminRequest, onReceptionRequest }) => {
  const { marketing } = useAppContext();

  return (
    <div className="pb-32 space-y-10 animate-in slide-in-from-right-10 duration-300">
      
      {/* Contact Section */}
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-[2rem] border border-gray-200 flex flex-col items-center text-center gap-3 shadow-lg">
            <div className="p-4 bg-brand-50 text-brand-600 rounded-full mb-2 border border-brand-100"><MapPin size={32} /></div>
            <h4 className="text-gray-900 font-bold text-lg">Nous trouver</h4>
            <p className="text-gray-500">{marketing.address}</p>
        </div>
        <div className="bg-white p-6 rounded-[2rem] border border-gray-200 flex flex-col items-center text-center gap-3 shadow-lg">
            <div className="p-4 bg-brand-50 text-brand-600 rounded-full mb-2 border border-brand-100"><Phone size={32} /></div>
            <h4 className="text-gray-900 font-bold text-lg">Appelez-nous</h4>
            <p className="text-gray-500 text-xl font-mono">{marketing.phone}</p>
        </div>
        <div className="bg-white p-6 rounded-[2rem] border border-gray-200 flex flex-col items-center text-center gap-3 shadow-lg">
            <div className="p-4 bg-brand-50 text-brand-600 rounded-full mb-2 border border-brand-100"><Mail size={32} /></div>
            <h4 className="text-gray-900 font-bold text-lg">Écrivez-nous</h4>
            <p className="text-gray-500 text-sm">{marketing.email}</p>
        </div>
      </div>

      {/* Satisfaction Survey */}
      <div className="bg-white p-10 rounded-[2.5rem] border border-gray-200 shadow-xl">
        <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">Votre avis compte pour nous</h3>
        <p className="text-gray-500 text-center mb-8 text-xl">Comment s'est passée votre dernière visite ?</p>
        
        <div className="flex justify-between gap-6">
          <button className="flex-1 flex flex-col items-center gap-4 p-8 bg-gray-50 rounded-[2rem] border border-gray-100 hover:border-red-200 hover:bg-red-50 active:bg-red-100 active:scale-95 transition-all group">
            <Frown size={80} className="text-red-400 group-hover:scale-110 transition-transform" />
            <span className="text-lg font-bold text-gray-600 uppercase tracking-wider">Déçu</span>
          </button>
          <button className="flex-1 flex flex-col items-center gap-4 p-8 bg-gray-50 rounded-[2rem] border border-gray-100 hover:border-yellow-200 hover:bg-yellow-50 active:bg-yellow-100 active:scale-95 transition-all group">
            <Meh size={80} className="text-yellow-400 group-hover:scale-110 transition-transform" />
            <span className="text-lg font-bold text-gray-600 uppercase tracking-wider">Moyen</span>
          </button>
          <button className="flex-1 flex flex-col items-center gap-4 p-8 bg-gray-50 rounded-[2rem] border border-gray-100 hover:border-green-200 hover:bg-green-50 active:bg-green-100 active:scale-95 transition-all group">
            <Smile size={80} className="text-green-500 group-hover:scale-110 transition-transform" />
            <span className="text-lg font-bold text-gray-600 uppercase tracking-wider">Super</span>
          </button>
        </div>
      </div>

      {/* Legal & Pricing */}
      <div className="space-y-6">
        <div className="bg-white border border-gray-200 rounded-[2rem] p-8 shadow-lg">
          <div className="flex items-center gap-4 mb-6 text-brand-600">
            <Euro size={32} />
            <h4 className="text-2xl font-bold uppercase tracking-widest">Tarifs & Prestations</h4>
          </div>
          <div className="text-gray-600 text-lg whitespace-pre-line leading-loose font-mono bg-gray-50 p-6 rounded-3xl border border-gray-100">
            {LEGAL_TEXT}
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-[2rem] p-8 shadow-sm">
           <div className="flex items-center gap-4 mb-4 text-gray-400">
            <Shield size={32} />
            <h4 className="text-2xl font-bold uppercase tracking-widest">Mentions Légales</h4>
          </div>
          <p className="text-gray-500 text-lg leading-relaxed">
            Agrément préfectoral N° E120934520. Médiateur : CNPA.<br/>
            Assurance responsabilité civile professionnelle souscrite auprès de AXA.
          </p>
        </div>
        
        <div className="bg-white border border-gray-200 rounded-[2rem] p-8 flex items-center justify-between group active:bg-gray-50 transition-colors shadow-sm">
           <div className="flex items-center gap-4 text-gray-800">
            <FileText size={32} />
            <span className="font-bold text-2xl">Règlement Intérieur</span>
          </div>
          <button className="bg-gray-100 px-6 py-3 rounded-xl text-lg font-bold text-gray-600 group-hover:bg-gray-200">Lire le document</button>
        </div>
      </div>
      
      {/* Admin Triggers */}
      <div className="flex justify-center pt-12 pb-8 gap-10 opacity-10 hover:opacity-50 transition-opacity">
        <button onClick={onAdminRequest} className="p-6 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-500" title="Admin General">
            <Lock size={24} />
        </button>
        <button onClick={onReceptionRequest} className="p-6 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-500" title="Gestion Planning">
            <CalendarRange size={24} />
        </button>
      </div>

    </div>
  );
};

export default InfoView;