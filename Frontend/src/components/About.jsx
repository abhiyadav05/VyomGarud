import { Target } from 'lucide-react';

function About() {
  return (
    <section className="relative py-24 px-6 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-[#ff7b00] mb-4">
              <Target className="w-5 h-5" />
              <span className="text-sm font-semibold tracking-wider uppercase">About VyomGarud</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Engineering the Future of{' '}
              <span className="text-[#ff7b00]">Aerial Defense</span>
            </h2>

            <p className="text-lg text-gray-400 mb-6 leading-relaxed">
              VyomGarud specializes in developing cutting-edge unmanned aerial vehicle systems designed for the most demanding military and defense applications. Our platforms combine precision engineering with advanced autonomous capabilities to deliver unmatched reliability in critical operations.
            </p>

            <p className="text-lg text-gray-400 leading-relaxed">
              From surveillance and reconnaissance to tactical support, our UAV systems are built to withstand extreme conditions while maintaining operational excellence. Every component is engineered with military-grade standards, ensuring mission success when it matters most.
            </p>
          </div>

          <div className="relative">
            <div className="relative bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] p-8 rounded-2xl border border-white/10">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-[#ff7b00] to-transparent opacity-20 blur-xl rounded-2xl"></div>

              <div className="relative space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-[#ff7b00] rounded-full mt-2"></div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Advanced Autonomy</h3>
                    <p className="text-gray-400">AI-powered flight control systems with autonomous decision-making capabilities</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-[#ff7b00] rounded-full mt-2"></div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Precision Engineering</h3>
                    <p className="text-gray-400">Military-grade components designed for extreme environments and conditions</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-[#ff7b00] rounded-full mt-2"></div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Mission Critical</h3>
                    <p className="text-gray-400">Proven reliability in defense, surveillance, and tactical operations</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
