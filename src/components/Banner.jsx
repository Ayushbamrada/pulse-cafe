// src/components/PromoBanner.jsx
import React from 'react';

const PromoBanner = () => {
  return (
    <div className="bg-[#F9F7E8] rounded-3xl overflow-hidden border border-gray-200 shadow-xl mb-8">
      {/* Header Image Area */}
      <div className="bg-white p-4 text-center">
        <h2 className="text-[#D35400] text-3xl font-black italic">₹99 combo offers 😋</h2>
        <div className="relative inline-block mt-4">
           {/* Replace with your actual image path */}
           <img src="/assets/combo-dips.png" alt="Cheese Dips" className="w-64 mx-auto" />
           <div className="absolute top-0 -left-4 bg-black text-white text-[10px] p-2 rounded-full font-bold -rotate-12">
             Free Delivery <br/> Available
           </div>
        </div>
      </div>

      {/* Brand Bar */}
      <div className="bg-[#334E4E] text-white py-2 text-center tracking-[0.2em] font-bold text-sm uppercase">
        Pulse Cafe
      </div>

      {/* Best Combo Section */}
      <div className="bg-[#E65100] py-4 text-center">
        <h1 className="text-white text-6xl font-black italic uppercase tracking-tighter leading-none">
          BEST COMBO
        </h1>
      </div>

      {/* Selection Area */}
      <div className="p-4 space-y-4">
        {[
          { name: "Cheese Dips (8 piece) + 2 Tea", price: "99" },
          { name: "Garlic Dips (6 pieces) + 2 Tea", price: "99" }
        ].map((item, index) => (
          <div key={index} className="flex items-center group cursor-pointer">
            <div className="flex-1 bg-white border-2 border-[#334E4E] rounded-l-full py-4 px-6 font-medium text-[#334E4E] group-hover:bg-[#334E4E] group-hover:text-white transition-all">
              {item.name}
            </div>
            <div className="bg-[#334E4E] text-white py-4 px-6 rounded-r-[2rem] text-2xl font-black border-2 border-[#334E4E]">
              {item.price}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PromoBanner;