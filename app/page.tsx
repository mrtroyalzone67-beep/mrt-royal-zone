import React from 'react';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0f1115] text-white font-sans antialiased">
      {/* Top Announcement Bar */}
      <div className="bg-yellow-400 text-black text-center py-2 text-xs font-black uppercase tracking-widest">
        ⚡ Free Shipping on Orders Over ৳3000! Get Yours Now ⚡
      </div>

      {/* Navbar */}
      <nav className="bg-black/80 backdrop-blur-md border-b border-gray-850 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <h1 className="text-2xl font-black tracking-tighter text-yellow-450 uppercase">
          MRT <span className="text-white">ROYAL</span> ZONE
        </h1>
        <div className="space-x-8 text-xs font-bold uppercase tracking-wider hidden md:flex">
          <a href="#mens" className="text-gray-400 hover:text-yellow-400 transition-colors">Men's Trendy</a>
          <a href="#sports" className="text-gray-400 hover:text-yellow-400 transition-colors">Sports Items</a>
          <a href="#cosmetics" className="text-gray-400 hover:text-yellow-400 transition-colors">Cosmetics</a>
        </div>
        <button className="bg-white text-black px-5 py-2.5 rounded-full font-black text-xs uppercase tracking-wider hover:bg-yellow-400 hover:scale-105 transition-all duration-300">
          Shop Now
        </button>
      </nav>

      {/* Hero Section */}
      <header className="relative bg-radial from-gray-900 to-black text-center py-28 px-4 overflow-hidden border-b border-gray-900">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(250,204,21,0.05)_0%,transparent_70%)]"></div>
        <h2 className="relative text-5xl md:text-7xl font-black mb-6 uppercase tracking-tighter leading-none bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
          YOUR ULTIMATE <br />LIFESTYLE ZONE
        </h2>
        <p className="relative text-gray-400 text-sm md:text-base max-w-xl mx-auto mb-10 font-medium tracking-wide">
          Explore premium streetwear clothing, professional sports kits, and 100% authentic international cosmetics.
        </p>
        <a href="#categories" className="relative inline-block bg-yellow-400 text-black px-10 py-4 rounded-xl font-black uppercase tracking-wider text-xs shadow-[0_0_30px_rgba(250,204,21,0.2)] hover:bg-white hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:scale-105 transition-all duration-300">
          Explore Collections ↓
        </a>
      </header>

      {/* Main Content */}
      <main id="categories" className="max-w-7xl mx-auto px-4 py-20 space-y-28">
        
        {/* Category 1: Men's Clothing */}
        <section id="mens" className="space-y-8 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-gray-900 pb-4">
            <div>
              <span className="text-yellow-400 text-xs font-black uppercase tracking-widest">Premium Streetwear</span>
              <h3 className="text-3xl font-black uppercase tracking-tight mt-1">Men's Trendy Outfits</h3>
            </div>
            <p className="text-gray-500 text-xs font-medium mt-2 md:mt-0">Drop #01 / 2026 Collection</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {/* Item 1 */}
            <div className="bg-[#14171c] rounded-2xl border border-gray-900/60 p-4 hover:border-gray-700 hover:-translate-y-2 transition-all duration-300 group">
              <div className="h-72 bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl mb-5 flex items-center justify-center text-gray-600 font-bold text-xs uppercase tracking-wider group-hover:from-gray-700 transition-all">
                [ Premium Jacket Image ]
              </div>
              <h4 className="font-bold text-lg text-gray-200 group-hover:text-white transition-colors">Premium Varsity Jacket</h4>
              <div className="flex justify-between items-center mt-3">
                <span className="text-yellow-400 font-black text-xl">৳1,850</span>
                <a href="https://wa.me/8801623072500?text=Hi, I want to order Premium Varsity Jacket" target="_blank" className="bg-black border border-gray-800 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-yellow-400 hover:text-black transition-all">Order WhatsApp</a>
              </div>
            </div>
            {/* Item 2 */}
            <div className="bg-[#14171c] rounded-2xl border border-gray-900/60 p-4 hover:border-gray-700 hover:-translate-y-2 transition-all duration-300 group">
              <div className="h-72 bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl mb-5 flex items-center justify-center text-gray-600 font-bold text-xs uppercase tracking-wider group-hover:from-gray-700 transition-all">
                [ Oversized Tee Image ]
              </div>
              <h4 className="font-bold text-lg text-gray-200 group-hover:text-white transition-colors">Heavyweight Oversized Tee</h4>
              <div className="flex justify-between items-center mt-3">
                <span className="text-yellow-400 font-black text-xl">৳650</span>
                <a href="https://wa.me/8801623072500?text=Hi, I want to order Heavyweight Oversized Tee" target="_blank" className="bg-black border border-gray-800 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-yellow-400 hover:text-black transition-all">Order WhatsApp</a>
              </div>
            </div>
            {/* Item 3 */}
            <div className="bg-[#14171c] rounded-2xl border border-gray-900/60 p-4 hover:border-gray-700 hover:-translate-y-2 transition-all duration-300 group">
              <div className="h-72 bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl mb-5 flex items-center justify-center text-gray-600 font-bold text-xs uppercase tracking-wider group-hover:from-gray-700 transition-all">
                [ Denim Jeans Image ]
              </div>
              <h4 className="font-bold text-lg text-gray-200 group-hover:text-white transition-colors">Slim-Fit Raw Denim</h4>
              <div className="flex justify-between items-center mt-3">
                <span className="text-yellow-400 font-black text-xl">৳1,450</span>
                <a href="https://wa.me/8801612963083?text=Hi, I want to order Slim-Fit Raw Denim" target="_blank" className="bg-black border border-gray-800 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-yellow-400 hover:text-black transition-all">Order WhatsApp</a>
              </div>
            </div>
          </div>
        </section>

        {/* Category 2: Sports Items */}
        <section id="sports" className="space-y-8 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-gray-900 pb-4">
            <div>
              <span className="text-yellow-400 text-xs font-black uppercase tracking-widest">Athletic Performance</span>
              <h3 className="text-3xl font-black uppercase tracking-tight mt-1">Premium Sports Gear</h3>
            </div>
            <p className="text-gray-500 text-xs font-medium mt-2 md:mt-0">Authentic Player Editions</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {/* Item 1 */}
            <div className="bg-[#14171c] rounded-2xl border border-gray-900/60 p-4 hover:border-gray-700 hover:-translate-y-2 transition-all duration-300 group">
              <div className="h-72 bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl mb-5 flex items-center justify-center text-gray-600 font-bold text-xs uppercase tracking-wider group-hover:from-gray-700 transition-all">
                [ Football Jersey Image ]
              </div>
              <h4 className="font-bold text-lg text-gray-200 group-hover:text-white transition-colors">Premium Football Jersey</h4>
              <div className="flex justify-between items-center mt-3">
                <span className="text-yellow-400 font-black text-xl">৳1,150</span>
                <a href="https://wa.me/8801623072500?text=Hi, I want to order Premium Football Jersey" target="_blank" className="bg-black border border-gray-800 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-yellow-400 hover:text-black transition-all">Order WhatsApp</a>
              </div>
            </div>
            {/* Item 2 */}
            <div className="bg-[#14171c] rounded-2xl border border-gray-900/60 p-4 hover:border-gray-700 hover:-translate-y-2 transition-all duration-300 group">
              <div className="h-72 bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl mb-5 flex items-center justify-center text-gray-600 font-bold text-xs uppercase tracking-wider group-hover:from-gray-700 transition-all">
                [ Shoes Image ]
              </div>
              <h4 className="font-bold text-lg text-gray-200 group-hover:text-white transition-colors">Pro Ultra Running Shoes</h4>
              <div className="flex justify-between items-center mt-3">
                <span className="text-yellow-400 font-black text-xl">৳3,200</span>
                <a href="https://wa.me/8801612963083?text=Hi, I want to order Pro Ultra Running Shoes" target="_blank" className="bg-black border border-gray-800 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-yellow-400 hover:text-black transition-all">Order WhatsApp</a>
              </div>
            </div>
            {/* Item 3 */}
            <div className="bg-[#14171c] rounded-2xl border border-gray-900/60 p-4 hover:border-gray-700 hover:-translate-y-2 transition-all duration-300 group">
              <div className="h-72 bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl mb-5 flex items-center justify-center text-gray-600 font-bold text-xs uppercase tracking-wider group-hover:from-gray-700 transition-all">
                [ Gym Bag Image ]
              </div>
              <h4 className="font-bold text-lg text-gray-200 group-hover:text-white transition-colors">Waterproof Gym Backpack</h4>
              <div className="flex justify-between items-center mt-3">
                <span className="text-yellow-400 font-black text-xl">৳1,650</span>
                <a href="https://wa.me/8801612963083?text=Hi, I want to order Waterproof Gym Backpack" target="_blank" className="bg-black border border-gray-800 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-yellow-400 hover:text-black transition-all">Order WhatsApp</a>
              </div>
            </div>
          </div>
        </section>

        {/* Category 3: Cosmetics */}
        <section id="cosmetics" className="space-y-8 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-gray-900 pb-4">
            <div>
              <span className="text-yellow-400 text-xs font-black uppercase tracking-widest">100% Authentic Glow</span>
              <h3 className="text-3xl font-black uppercase tracking-tight mt-1">Luxury Cosmetics</h3>
            </div>
            <p className="text-gray-500 text-xs font-medium mt-2 md:mt-0">Imported Branded Makeup</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {/* Item 1 */}
            <div className="bg-[#14171c] rounded-2xl border border-gray-900/60 p-4 hover:border-gray-700 hover:-translate-y-2 transition-all duration-300 group">
              <div className="h-72 bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl mb-5 flex items-center justify-center text-gray-600 font-bold text-xs uppercase tracking-wider group-hover:from-gray-700 transition-all">
                [ Lipstick Image ]
              </div>
              <h4 className="font-bold text-lg text-gray-200 group-hover:text-white transition-colors">Matte Long-Wear Lipstick</h4>
              <div className="flex justify-between items-center mt-3">
                <span className="text-yellow-400 font-black text-xl">৳950</span>
                <a href="https://wa.me/8801623072500?text=Hi, I want to order Matte Long-Wear Lipstick" target="_blank" className="bg-black border border-gray-800 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-yellow-400 hover:text-black transition-all">Order WhatsApp</a>
              </div>
            </div>
            {/* Item 2 */}
            <div className="bg-[#14171c] rounded-2xl border border-gray-900/60 p-4 hover:border-gray-700 hover:-translate-y-2 transition-all duration-300 group">
              <div className="h-72 bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl mb-5 flex items-center justify-center text-gray-600 font-bold text-xs uppercase tracking-wider group-hover:from-gray-700 transition-all">
                [ Foundation Image ]
              </div>
              <h4 className="font-bold text-lg text-gray-200 group-hover:text-white transition-colors">Hydrating Glow Foundation</h4>
              <div className="flex justify-between items-center mt-3">
                <span className="text-yellow-400 font-black text-xl">৳1,850</span>
                <a href="https://wa.me/8801623072500?text=Hi, I want to order Hydrating Glow Foundation" target="_blank" className="bg-black border border-gray-800 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-yellow-400 hover:text-black transition-all">Order WhatsApp</a>
              </div>
            </div>
            {/* Item 3 */}
            <div className="bg-[#14171c] rounded-2xl border border-gray-900/60 p-4 hover:border-gray-700 hover:-translate-y-2 transition-all duration-300 group">
              <div className="h-72 bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl mb-5 flex items-center justify-center text-gray-600 font-bold text-xs uppercase tracking-wider group-hover:from-gray-700 transition-all">
                [ Palette Image ]
              </div>
              <h4 className="font-bold text-lg text-gray-200 group-hover:text-white transition-colors">Nude Eyeshadow Palette</h4>
              <div className="flex justify-between items-center mt-3">
                <span className="text-yellow-400 font-black text-xl">৳2,400</span>
                <a href="https://wa.me/8801623072500?text=Hi, I want to order Nude Eyeshadow Palette" target="_blank" className="bg-black border border-gray-800 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-yellow-400 hover:text-black transition-all">Order WhatsApp</a>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-black text-gray-650 text-center py-12 text-xs border-t border-gray-900 tracking-wider">
        <p className="font-bold text-gray-500">© 2026 MRT ROYAL ZONE. ENGINEERED FOR THE PREMIUM LIFESTYLE.</p>
      </footer>
    </div>
  );
}