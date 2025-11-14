import { ChevronRight, Shield } from 'lucide-react';

function Hero({ onExplore, onViewCapabilities }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#0a0a0a] via-[#1a1a1a] to-[#0a0a0a]">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzMzMyIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] bg-repeat"></div>
      </div>

      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-[#ff7b00] opacity-5 blur-[150px] rounded-full"></div>
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-[#ff7b00] opacity-5 blur-[150px] rounded-full"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full mb-8 animate-fade-in">
          <Shield className="w-4 h-4 text-[#ff7b00]" />
          <span className="text-sm text-gray-300">Military-Grade Autonomous Systems</span>
        </div>

        <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight animate-slide-up">
          <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
            VyomGarud
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-400 mb-4 max-w-3xl mx-auto animate-slide-up delay-100">
          Precision Engineering Meets Advanced Autonomy
        </p>

        <p className="text-base md:text-lg text-gray-500 mb-12 max-w-2xl mx-auto animate-slide-up delay-200">
          Next-generation UAV systems built for defense, surveillance, and critical operations
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up delay-300">
          <button
            onClick={onExplore}
            className="group px-8 py-4 bg-[#ff7b00] hover:bg-[#e66f00] text-white font-semibold rounded-lg transition-all duration-300 flex items-center gap-2 shadow-lg shadow-[#ff7b00]/20 hover:shadow-xl hover:shadow-[#ff7b00]/30 hover:scale-105"
          >
            Explore Our Systems
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onViewCapabilities}
            className="px-8 py-4 bg-white/5 hover:bg-white/10 backdrop-blur-sm text-white font-semibold rounded-lg border border-white/10 hover:border-white/20 transition-all duration-300"
          >
            View Capabilities
          </button>
        </div>

        <div className="mt-20 grid grid-cols-3 gap-8 max-w-3xl mx-auto pt-12 border-t border-white/10 animate-fade-in delay-500">
          <div>
            <div className="text-3xl md:text-4xl font-bold text-[#ff7b00] mb-2">99.9%</div>
            <div className="text-sm text-gray-400">Mission Success Rate</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-[#ff7b00] mb-2">24/7</div>
            <div className="text-sm text-gray-400">Operational Capability</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-[#ff7b00] mb-2">50km+</div>
            <div className="text-sm text-gray-400">Operational Range</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
