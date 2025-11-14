import { Battery, Gauge, Cloud } from 'lucide-react';

function Highlights({ id }) {
  const highlights = [
    {
      icon: Battery,
      title: 'Extended Endurance',
      description: 'Advanced battery technology enables flight times up to 8 hours with quick-swap capabilities for continuous operations.'
    },
    {
      icon: Gauge,
      title: 'Real-Time Telemetry',
      description: 'Live flight data, sensor feeds, and mission analytics with sub-100ms latency for critical decision-making.'
    },
    {
      icon: Cloud,
      title: 'Weather Resistant',
      description: 'IP67-rated systems operational in extreme temperatures (-30°C to +55°C), high winds, and adverse conditions.'
    }
  ];

  return (
    <section id={id} className="relative py-24 px-6 bg-[#0a0a0a]">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#ff7b00] opacity-5 blur-[120px] rounded-full"></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Key <span className="text-[#ff7b00]">Highlights</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Performance features that set our systems apart
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#ff7b00]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl blur-xl"></div>

              <div className="relative bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] p-8 rounded-2xl border border-white/10 group-hover:border-[#ff7b00]/30 transition-all duration-300">
                <div className="w-16 h-16 bg-[#ff7b00]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#ff7b00]/20 transition-colors">
                  <highlight.icon className="w-8 h-8 text-[#ff7b00]" />
                </div>

                <h3 className="text-2xl font-semibold mb-4">{highlight.title}</h3>
                <p className="text-gray-400 leading-relaxed">{highlight.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-[#1a1a1a] via-[#0a0a0a] to-[#1a1a1a] p-12 rounded-2xl border border-white/10">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-[#ff7b00] mb-2">8hrs</div>
              <div className="text-sm text-gray-400">Maximum Flight Time</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#ff7b00] mb-2">50km</div>
              <div className="text-sm text-gray-400">Operational Range</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#ff7b00] mb-2">4K</div>
              <div className="text-sm text-gray-400">Video Resolution</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#ff7b00] mb-2">IP67</div>
              <div className="text-sm text-gray-400">Weather Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Highlights;
