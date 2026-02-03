import React, { useState } from 'react';
import { CalendarRange, User, Clock, Check, X, ChevronLeft, ChevronRight, Car, Trash2, Plus } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';
import { Appointment } from '../types';

interface ReceptionViewProps {
  onExit: () => void;
}

const ReceptionView: React.FC<ReceptionViewProps> = ({ onExit }) => {
  const { appointments, addAppointment, removeAppointment } = useAppContext();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date());
  
  // Form State
  const [showForm, setShowForm] = useState(false);
  const [newStudent, setNewStudent] = useState("");
  const [newInstructor, setNewInstructor] = useState("Sarah");
  const [newTime, setNewTime] = useState("09:00");
  const [newType, setNewType] = useState<'practice' | 'exam' | 'eval'>('practice');

  // --- LOGIN LOGIC (Simpler PIN for reception: 2026) ---
  const handlePin = (num: string) => {
    const newPin = pin + num;
    setPin(newPin);
    if (newPin === "2026") {
      setIsAuthenticated(true);
      setPin("");
    } else if (newPin.length >= 4) {
      setTimeout(() => setPin(""), 300);
    }
  };

  const changeDate = (days: number) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(selectedDate.getDate() + days);
    setSelectedDate(newDate);
  };

  const handleBooking = () => {
    if (!newStudent) return;
    
    const newApt: Appointment = {
        id: Date.now().toString(),
        studentName: newStudent,
        instructor: newInstructor,
        time: newTime,
        date: selectedDate.toISOString().split('T')[0],
        type: newType,
        duration: 60
    };
    
    addAppointment(newApt);
    setShowForm(false);
    setNewStudent("");
  };

  // Filter appointments for selected date
  const dateStr = selectedDate.toISOString().split('T')[0];
  const daysAppointments = appointments
    .filter(a => a.date === dateStr)
    .sort((a, b) => a.time.localeCompare(b.time));

  if (!isAuthenticated) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-gray-100 pb-20">
        <div className="p-8 bg-white rounded-3xl border border-gray-200 shadow-2xl w-80">
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-brand-50 rounded-full flex items-center justify-center text-brand-600 mb-4 border border-brand-100">
              <CalendarRange size={32} />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Espace Réception</h2>
            <p className="text-gray-500 text-sm mt-2">Code Planning Requis</p>
          </div>
          
          <div className="flex justify-center gap-4 mb-8">
            {[0, 1, 2, 3].map(i => (
              <div key={i} className={`w-3 h-3 rounded-full border border-gray-300 ${pin.length > i ? 'bg-brand-600 border-brand-600' : 'bg-gray-100'}`} />
            ))}
          </div>

          <div className="grid grid-cols-3 gap-3">
             {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((num) => (
                <button
                    key={num}
                    onClick={() => handlePin(num.toString())}
                    className={`h-16 rounded-xl text-xl font-bold bg-gray-50 text-gray-900 border border-gray-200 active:bg-brand-600 active:text-white transition-colors ${num === 0 ? 'col-start-2' : ''}`}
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
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="p-6 bg-white border-b border-gray-200 flex justify-between items-center shrink-0">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
            <div className="p-2 bg-brand-50 rounded-lg text-brand-600 border border-brand-100">
                <Car size={24} />
            </div>
            Gestion Conduite
        </h2>
        <div className="flex items-center gap-4">
            <div className="text-right">
                <div className="text-gray-900 font-bold text-lg">{selectedDate.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</div>
                <div className="text-brand-600 text-sm">Aujourd'hui</div>
            </div>
            <button onClick={onExit} className="bg-gray-100 p-3 rounded-xl text-gray-600 hover:bg-red-50 hover:text-red-500 transition-colors">
                <X size={24} />
            </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        
        {/* LEFT: Schedule View */}
        <div className="flex-1 flex flex-col border-r border-gray-200 bg-white">
            {/* Date Navigation */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <button onClick={() => changeDate(-1)} className="p-4 bg-gray-50 rounded-xl text-gray-600 hover:bg-gray-100"><ChevronLeft /></button>
                <div className="text-xl font-mono text-gray-500 font-bold">{dateStr}</div>
                <button onClick={() => changeDate(1)} className="p-4 bg-gray-50 rounded-xl text-gray-600 hover:bg-gray-100"><ChevronRight /></button>
            </div>

            {/* Timeline */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
                {daysAppointments.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-gray-400 gap-4">
                        <CalendarRange size={64} />
                        <p className="text-xl">Aucune leçon prévue ce jour.</p>
                    </div>
                ) : (
                    daysAppointments.map((apt) => (
                        <div key={apt.id} className="bg-white border-l-4 border-brand-500 p-4 rounded-r-xl flex justify-between items-center shadow-sm border border-gray-200 border-l-transparent">
                            <div className="flex items-center gap-6">
                                <div className="text-2xl font-black text-gray-900 w-20">{apt.time}</div>
                                <div>
                                    <div className="text-lg font-bold text-gray-900">{apt.studentName}</div>
                                    <div className="text-gray-500 flex items-center gap-2">
                                        <User size={14} /> {apt.instructor} • 
                                        <span className={`uppercase text-xs font-bold px-2 py-0.5 rounded ml-2 ${
                                            apt.type === 'practice' ? 'bg-blue-50 text-blue-600 border border-blue-100' :
                                            apt.type === 'exam' ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-purple-50 text-purple-600 border border-purple-100'
                                        }`}>
                                            {apt.type === 'practice' ? 'Leçon' : apt.type === 'exam' ? 'Examen' : 'Éval'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <button onClick={() => removeAppointment(apt.id)} className="p-3 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                                <Trash2 size={20} />
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>

        {/* RIGHT: Booking Form */}
        <div className="w-96 bg-white p-6 flex flex-col shadow-xl border-l border-gray-200">
            <h3 className="text-gray-900 font-bold text-xl mb-6 flex items-center gap-2">
                <Plus size={20} className="text-brand-600" />
                Nouvelle Cita
            </h3>
            
            <div className="space-y-6 flex-1">
                <div>
                    <label className="block text-gray-500 text-sm font-bold mb-2">Élève</label>
                    <input 
                        type="text"
                        value={newStudent}
                        onChange={(e) => setNewStudent(e.target.value)}
                        placeholder="Nom de l'élève"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-gray-900 focus:border-brand-500 outline-none text-lg"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-gray-500 text-sm font-bold mb-2">Heure</label>
                        <select 
                            value={newTime}
                            onChange={(e) => setNewTime(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-gray-900 outline-none"
                        >
                            {Array.from({length: 12}, (_, i) => i + 8).map(h => (
                                <option key={h} value={`${h < 10 ? '0'+h : h}:00`}>{`${h < 10 ? '0'+h : h}:00`}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-gray-500 text-sm font-bold mb-2">Moniteur</label>
                        <select 
                            value={newInstructor}
                            onChange={(e) => setNewInstructor(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-gray-900 outline-none"
                        >
                            <option value="Sarah">Sarah</option>
                            <option value="Marc">Marc</option>
                            <option value="Thomas">Thomas</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-gray-500 text-sm font-bold mb-2">Type</label>
                    <div className="grid grid-cols-3 gap-2">
                        {[
                            { id: 'practice', label: 'Leçon' },
                            { id: 'eval', label: 'Éval' },
                            { id: 'exam', label: 'Exam' }
                        ].map((type) => (
                            <button
                                key={type.id}
                                onClick={() => setNewType(type.id as any)}
                                className={`py-3 rounded-xl text-sm font-bold transition-colors border ${
                                    newType === type.id 
                                    ? 'bg-brand-600 border-brand-600 text-white' 
                                    : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-50'
                                }`}
                            >
                                {type.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <button 
                onClick={handleBooking}
                className="w-full py-5 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-2xl text-lg shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-6"
            >
                <Check size={24} />
                Confirmer
            </button>
        </div>

      </div>
    </div>
  );
};

export default ReceptionView;