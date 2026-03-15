import React, { useState, useEffect, useMemo } from 'react';
import { 
  Plus, 
  Search, 
  Trash2, 
  MessageCircle, 
  User, 
  Users, 
  UserCheck, 
  Clock, 
  X,
  Phone
} from 'lucide-react';

const App = () => {
  // State management
  const [patients, setPatients] = useState([
    { id: 1, name: 'أحمد علي', phone: '07701234567', gender: 'ذكر', time: '10:30 AM' },
    { id: 2, name: 'سارة حسن', phone: '07801112223', gender: 'أنثى', time: '11:00 AM' },
    { id: 3, name: 'محمد محمود', phone: '07509998887', gender: 'ذكر', time: '11:45 AM' },
  ]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newPatient, setNewPatient] = useState({
    name: '',
    phone: '',
    gender: 'ذكر',
    time: ''
  });

  // Derived stats
  const stats = useMemo(() => {
    return {
      total: patients.length,
      males: patients.filter(p => p.gender === 'ذكر').length,
      females: patients.filter(p => p.gender === 'أنثى').length
    };
  }, [patients]);

  // Search logic
  const filteredPatients = patients.filter(p => 
    p.name.includes(searchTerm) || p.phone.includes(searchTerm)
  );

  // Actions
  const handleAddPatient = (e) => {
    e.preventDefault();
    if (!newPatient.name || !newPatient.time) return;
    
    const id = patients.length > 0 ? Math.max(...patients.map(p => p.id)) + 1 : 1;
    setPatients([...patients, { ...newPatient, id }]);
    setNewPatient({ name: '', phone: '', gender: 'ذكر', time: '' });
    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    setPatients(patients.filter(p => p.id !== id));
  };

  const sendWhatsAppReminder = (patient) => {
    const message = `مرحباً ${patient.name}، نود تذكيرك بموعدك في عيادة الدكتور كنان المرسومي اليوم الساعة ${patient.time}. نتمنى لكم السلامة.`;
    const url = `https://wa.me/${patient.phone.replace(/\s/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-20" dir="rtl">
      {/* Purple Header */}
      <header className="bg-purple-700 text-white p-6 rounded-b-[2rem] shadow-lg sticky top-0 z-10">
        <h1 className="text-2xl font-bold text-center mb-4">عيادة الدكتور كنان المرسومي</h1>
        
        {/* Search Bar */}
        <div className="relative max-w-md mx-auto">
          <input 
            type="text"
            placeholder="ابحث عن مريض بالاسم أو الهاتف..."
            className="w-full py-3 px-12 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 text-white placeholder-purple-100 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute right-4 top-3.5 text-purple-100" size={20} />
        </div>
      </header>

      <main className="p-4 space-y-6">
        {/* Statistics Cards */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white p-4 rounded-2xl shadow-sm border-b-4 border-purple-500 text-center">
            <Users className="mx-auto mb-2 text-purple-600" size={24} />
            <div className="text-xl font-bold text-gray-800">{stats.total}</div>
            <div className="text-xs text-gray-500">إجمالي المرضى</div>
          </div>
          <div className="bg-white p-4 rounded-2xl shadow-sm border-b-4 border-blue-500 text-center">
            <User className="mx-auto mb-2 text-blue-600" size={24} />
            <div className="text-xl font-bold text-gray-800">{stats.males}</div>
            <div className="text-xs text-gray-500">ذكور</div>
          </div>
          <div className="bg-white p-4 rounded-2xl shadow-sm border-b-4 border-pink-500 text-center">
            <UserCheck className="mx-auto mb-2 text-pink-600" size={24} />
            <div className="text-xl font-bold text-gray-800">{stats.females}</div>
            <div className="text-xs text-gray-500">إناث</div>
          </div>
        </div>

        {/* Patients List */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-gray-700 px-2">قائمة المواعيد</h2>
          {filteredPatients.length > 0 ? (
            filteredPatients.map((patient) => (
              <div key={patient.id} className="bg-white p-4 rounded-2xl shadow-sm flex items-center justify-between border border-gray-100 transition-transform active:scale-[0.98]">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold ${patient.gender === 'ذكر' ? 'bg-blue-100 text-blue-600' : 'bg-pink-100 text-pink-600'}`}>
                    {patient.id}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 text-base">{patient.name}</h3>
                    <div className="flex items-center gap-2 text-gray-500 text-xs mt-1">
                      <Clock size={12} />
                      <span>{patient.time}</span>
                      <span className="mx-1">|</span>
                      <span>{patient.gender}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <button 
                    onClick={() => sendWhatsAppReminder(patient)}
                    className="p-2 bg-green-50 text-green-600 rounded-full hover:bg-green-100 transition-colors"
                    title="ارسال تذكير"
                  >
                    <MessageCircle size={20} />
                  </button>
                  <button 
                    onClick={() => handleDelete(patient.id)}
                    className="p-2 bg-red-50 text-red-600 rounded-full hover:bg-red-100 transition-colors"
                    title="حذف"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 text-gray-400">
              <p>لا يوجد مرضى مطابقين للبحث</p>
            </div>
          )}
        </div>
      </main>

      {/* Floating Plus Button */}
      <button 
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-8 left-8 w-14 h-14 bg-purple-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-purple-700 active:scale-90 transition-all z-20"
      >
        <Plus size={32} />
      </button>

      {/* Add Patient Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-4 z-50">
          <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-6 animate-slide-up">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">إضافة مريض جديد</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleAddPatient} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">اسم المريض</label>
                <input 
                  required
                  type="text" 
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  value={newPatient.name}
                  onChange={(e) => setNewPatient({...newPatient, name: e.target.value})}
                  placeholder="مثال: محمد علي"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">رقم الهاتف</label>
                <input 
                  type="tel" 
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  value={newPatient.phone}
                  onChange={(e) => setNewPatient({...newPatient, phone: e.target.value})}
                  placeholder="07XXXXXXXXX"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">الجنس</label>
                  <select 
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none"
                    value={newPatient.gender}
                    onChange={(e) => setNewPatient({...newPatient, gender: e.target.value})}
                  >
                    <option value="ذكر">ذكر</option>
                    <option value="أنثى">أنثى</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">وقت الموعد</label>
                  <input 
                    required
                    type="time" 
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none text-left"
                    value={newPatient.time}
                    onChange={(e) => setNewPatient({...newPatient, time: e.target.value})}
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-purple-600 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-purple-700 transition-colors mt-6"
              >
                حفظ البيانات
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Styling for animations */}
      <style>{`
        @keyframes slide-up {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default App;

