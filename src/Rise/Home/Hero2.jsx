import React from "react";

function Hero2() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-8 md:px-16 lg:px-24 py-16 bg-gradient-to-r from-blue-900 to-blue-600 text-white">
      {/* Text Section */}
      <div className="md:w-1/2 space-y-6 text-center md:text-left">
        <h1 className="text-5xl md:text-6xl font-bold leading-tight">
          Ku soo dhowow <br />
          <span className="text-yellow-400">Rise Academy</span>
        </h1>

        <p className="text-lg md:text-xl font-light max-w-md mx-auto md:mx-0">
          Waxbarasho tayo leh oo mustaqbal dhalaalaya — dugsiga casriga ah ee
          kobciya garaadka iyo aqoonta ardayda.
        </p>

        <div className="flex justify-center md:justify-start gap-4">
          <button className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-semibold py-3 px-6 rounded-full shadow-lg transition duration-300">
            Isdiiwaangeli Hadda
          </button>
          <button className="bg-transparent border border-white hover:bg-white/10 py-3 px-6 rounded-full transition duration-300">
            Learn More
          </button>
        </div>
      </div>

      {/* Image Section */}
      <div className="md:w-1/2 mt-10 md:mt-0">
        <img
          src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&w=800&q=80"
          alt="Rise Academy Students"
          className="rounded-2xl shadow-2xl w-full h-auto object-cover"
        />
      </div>
    </section>
  );
}

export default Hero2;
