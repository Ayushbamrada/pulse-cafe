import React, { useState, useMemo } from 'react';
import { Phone, Instagram, Clock, MapPin, ChevronRight } from 'lucide-react';
import { menuData } from './data/menuData';

const App = () => {
  const [activeTab, setActiveTab] = useState("ALL");

  // This automatically creates the "ALL" list from your existing data
  const allItems = useMemo(() => {
    return menuData.reduce((acc, section) => [...acc, ...section.items], []);
  }, []);

  return (
    <div className="min-h-screen bg-[#F9F7E8] font-sans text-[#2F4F4F]">
      {/* Header - Pulse Cafe Details */}
      <header className="bg-white px-6 py-6 shadow-sm text-center border-b-4 border-[#D35400]">
        <h1 className="text-4xl font-black tracking-tight uppercase">Pulse Cafe</h1>
        <p className="text-xs mt-2 opacity-70 italic font-medium">Srikot, Medical College Road, near Luv Kush Hotel</p>
        <div className="flex justify-center gap-4 mt-3 text-[10px] font-bold uppercase tracking-wider">
           <span className="flex items-center gap-1"><Phone size={12}/> 7300511044</span>
           <span className="flex items-center gap-1 text-pink-600"><Instagram size={12}/> @pulsecafe_srinagar</span>
        </div>
      </header>

      {/* Sticky Category Navigation */}
      <nav className="sticky top-0 z-50 bg-[#2F4F4F] py-3 px-2 overflow-x-auto flex gap-2 no-scrollbar shadow-md">
        <button 
          onClick={() => setActiveTab("ALL")}
          className={`px-5 py-1.5 rounded-full text-xs font-bold uppercase transition-all ${
            activeTab === "ALL" ? 'bg-[#D35400] text-white' : 'bg-white/10 text-gray-300'
          }`}
        >
          ALL ITEMS
        </button>
        {menuData.map((cat) => (
          <button 
            key={cat.category}
            onClick={() => setActiveTab(cat.category)}
            className={`px-5 py-1.5 rounded-full text-xs font-bold uppercase whitespace-nowrap transition-all ${
              activeTab === cat.category ? 'bg-[#D35400] text-white' : 'bg-white/10 text-gray-300'
            }`}
          >
            {cat.category}
          </button>
        ))}
      </nav>

      <main className="max-w-md mx-auto p-4 pb-20">
        {/* Render "ALL" Section or Filtered Section */}
        <div className="animate-fadeIn">
          <h3 className="text-2xl font-black mb-6 border-b-2 border-[#D35400] inline-block pr-4 italic uppercase">
            {activeTab}
          </h3>
          
          <div className="grid gap-3">
            {(activeTab === "ALL" ? allItems : menuData.find(c => c.category === activeTab).items).map((item, i) => (
              <div key={i} className="bg-white p-4 rounded-2xl flex justify-between items-center shadow-sm border border-stone-100 hover:border-[#D35400] transition-colors">
                <span className="font-bold text-gray-700">{item.name}</span>
                <span className="text-lg font-black text-[#D35400]">₹{item.price}</span>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="text-center p-8 bg-[#2F4F4F] text-white/50 text-[10px] uppercase tracking-[0.2em]">
        <p>Open: 9:30 AM - 9:30 PM</p>
        <p className="mt-2">Owner : Ayush Dabral</p>
      </footer>
    </div>
  );
};

export default App;