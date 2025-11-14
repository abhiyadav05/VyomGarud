import { Eye, Radio, Zap, Shield } from 'lucide-react';

function Capabilities({ id }) {
  const capabilities = [
    {
      icon: Eye,
      title: 'ISR Systems',
      description: 'Intelligence, Surveillance & Reconnaissance platforms with advanced sensor integration and real-time data processing capabilities.',
      features: ['HD/IR Camera Systems', 'Multi-Spectral Sensors', 'Real-time Streaming']
    },
    {
      icon: Radio,
      title: 'Tactical Communication',
      description: 'Secure, encrypted communication systems with mesh networking and beyond-line-of-sight operational capabilities.',
      features: ['Encrypted Data Links', 'Mesh Networking', 'Satellite Integration']
    },
    {
      icon: Zap,
      title: 'Autonomous Flight',
      description: 'AI-driven autonomous navigation with obstacle avoidance, waypoint planning, and adaptive mission execution.',
      features: ['AI Navigation', 'Auto-Return', 'Swarm Coordination']
    },
    {
      icon: Shield,
      title: 'Defense Solutions',
      description: 'Counter-UAV systems and defensive platforms designed for threat detection, tracking, and neutralization.',
      features: ['Threat Detection', 'RF Jamming', 'Perimeter Security']
    }
  ];

  const handleCardClick = (title) => {
    alert(`Selected: ${title}\n\nContact us for detailed specifications and pricing.`);
  };

  return (
    <section id={id} className="relative py-24 px-6 bg-gradient-to-b from-[#0a0a0a] to-[#1a1a1a]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Capabilities & <span className="text-[#ff7b00]">Products</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Comprehensive UAV solutions engineered for modern defense challenges
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {capabilities.map((capability, index) => (
            <div
              key={index}
              onClick={() => handleCardClick(capability.title)}
              className="group relative bg-[#0a0a0a] p-6 rounded-xl border border-white/10 hover:border-[#ff7b00]/50 transition-all duration-300 hover:transform hover:scale-105 cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#ff7b00]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>

              <div className="relative">
                <div className="w-14 h-14 bg-gradient-to-br from-[#ff7b00] to-[#e66f00] rounded-lg flex items-center justify-center mb-4 group-hover:shadow-lg group-hover:shadow-[#ff7b00]/30 transition-shadow">
                  <capability.icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-xl font-semibold mb-3">{capability.title}</h3>
                <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                  {capability.description}
                </p>

                <ul className="space-y-2">
                  {capability.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-gray-500">
                      <div className="w-1 h-1 bg-[#ff7b00] rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="px-8 py-3 bg-white/5 hover:bg-white/10 backdrop-blur-sm text-white font-semibold rounded-lg border border-white/10 hover:border-[#ff7b00]/50 transition-all duration-300">
            View Full Specifications
          </button>
        </div>
      </div>
    </section>
  );
}

export default Capabilities;
