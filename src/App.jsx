import React, { useState, useMemo } from 'react';
import { Phone, Instagram, MapPin, Coffee } from 'lucide-react';
import { menuData } from './data/menuData';

const App = () => {
  const [activeTab, setActiveTab] = useState("ALL");

  // Automatically combines all categories into one list for the "ALL" tab
  const allItems = useMemo(() => {
    return menuData.reduce((acc, section) => [...acc, ...section.items], []);
  }, []);

  const currentItems = activeTab === "ALL" 
    ? allItems 
    : menuData.find(c => c.category === activeTab).items;

  return (
    <div className="min-h-screen bg-[#FDFCF0] text-[#2F4F4F] font-sans">
      {/* Header Area */}
      <header className="bg-white p-6 shadow-md text-center border-b-4 border-[#D35400]">
        <div className="flex justify-center mb-2">
            <div className="bg-[#2F4F4F] p-2 rounded-full">
                <Coffee className="text-white" size={24} />
            </div>
        </div>
        <h1 className="text-4xl font-black uppercase tracking-tighter">Pulse Cafe</h1>
        <p className="text-[10px] mt-1 opacity-60 font-bold uppercase tracking-widest">Srikot, Medical College Road</p>
        
        <div className="flex justify-center gap-4 mt-4 text-[11px] font-bold">
           <a href="tel:7300511044" className="flex items-center gap-1"><Phone size={14} className="text-[#D35400]"/> 7300511044</a>
           <a href="https://instagram.com/pulsecafe_srinagar" className="flex items-center gap-1 text-pink-600"><Instagram size={14}/> @pulsecafe_srinagar</a>
        </div>
      </header>

      {/* Navigation Chips */}
      <nav className="sticky top-0 z-50 bg-[#2F4F4F] py-4 px-2 overflow-x-auto flex gap-2 no-scrollbar shadow-xl">
        <button 
          onClick={() => setActiveTab("ALL")}
          className={`px-6 py-2 rounded-full text-xs font-black uppercase transition-all duration-300 ${
            activeTab === "ALL" ? 'bg-[#D35400] text-white' : 'bg-white/10 text-gray-300'
          }`}
        >
          ALL
        </button>
        {menuData.map((cat) => (
          <button 
            key={cat.category}
            onClick={() => setActiveTab(cat.category)}
            className={`px-6 py-2 rounded-full text-xs font-black uppercase whitespace-nowrap transition-all duration-300 ${
              activeTab === cat.category ? 'bg-[#D35400] text-white' : 'bg-white/10 text-gray-300'
            }`}
          >
            {cat.category}
          </button>
        ))}
      </nav>

      <main className="max-w-md mx-auto p-4 pb-24">
        {/* Animated Title */}
        <div className="flex items-center gap-3 mb-8">
            <div className="h-[2px] flex-grow bg-[#D35400]/20"></div>
            <h3 className="text-xl font-black italic uppercase text-[#D35400]">
              {activeTab}
            </h3>
            <div className="h-[2px] flex-grow bg-[#D35400]/20"></div>
        </div>
        
        {/* Menu Items Grid */}
        <div className="grid gap-4">
          {currentItems.map((item, i) => (
            <div 
              key={i} 
              className="bg-white p-5 rounded-2xl flex justify-between items-center shadow-sm border-b-4 border-stone-200 active:scale-95 transition-transform"
            >
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-tight uppercase tracking-tight">{item.name}</span>
                <span className="text-[10px] text-gray-400 font-bold mt-1 uppercase">Pulse Special</span>
              </div>
              <div className="bg-[#FDFCF0] px-4 py-2 rounded-xl border border-stone-100">
                <span className="text-xl font-black text-[#D35400]">₹{item.price}</span>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer Contact */}
      <footer className="fixed bottom-0 left-0 right-0 bg-[#2F4F4F] text-white p-4 text-center text-[10px] tracking-[0.3em] font-light">
        OWNER: AYUSH DABRAL | OPEN 9:30 AM - 9:30 PM
      </footer>
    </div>
  );
};

export default App;