import React from "react";

function Hero1() {
  return (
    <section
      className="relative h-[90vh] flex items-center justify-center bg-cover bg-center text-white"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1584697964403-297d18e30c71?auto=format&fit=crop&w=1400&q=80')",
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 text-center px-6">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 drop-shadow-lg">
          Rise Academy
        </h1>
        <p className="text-xl md:text-2xl mb-8 font-light">
          Waxbarasho tayo leh oo mustaqbal dhalaalaya
        </p>

        <div className="flex justify-center gap-4">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-full shadow-lg transition duration-300">
            Isdiiwaangeli Hadda
          </button>
          <button className="bg-white/20 hover:bg-white/30 text-white border border-white py-3 px-6 rounded-full transition duration-300">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero1;
