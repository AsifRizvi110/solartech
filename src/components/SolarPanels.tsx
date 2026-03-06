import { motion } from 'motion/react';
import { MessageCircle, Zap, Shield } from 'lucide-react';

const panels = [
  {
    id: 1,
    name: 'Mono PERC Half-Cell',
    capacity: '550W',
    efficiency: '21.3%',
    warranty: '25 Years',
    image: 'src/pages/images/solar3.jpg',
  },
  {
    id: 2,
    name: 'N-Type TOPCon Bifacial',
    capacity: '600W',
    efficiency: '22.5%',
    warranty: '30 Years',
    image: 'src/pages/images/solar2.jpg',
  },
  {
    id: 3,
    name: 'All-Black Residential',
    capacity: '450W',
    efficiency: '20.8%',
    warranty: '25 Years',
    image: 'src/pages/images/solor1.jpg',
  }
];

export default function SolarPanels() {
  const handleWhatsApp = (model: string) => {
    window.open(`https://wa.me/923333120502?text=I want to buy this solar panel: ${model}`, '_blank');
  };

  return (
    <section id="panels" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-emerald-400 font-semibold tracking-wide uppercase text-sm mb-3">Solar Modules</h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-4">High-Efficiency Solar Panels</h3>
          <p className="text-slate-400 text-lg">
            Capture more energy from the sun with our advanced photovoltaic modules, built for durability and maximum power output.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {panels.map((panel, index) => (
            <motion.div
              key={panel.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700 overflow-hidden group"
            >
              <div className="h-64 overflow-hidden relative">
                <img
                  src={panel.image}
                  alt={panel.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h4 className="text-2xl font-bold">{panel.capacity}</h4>
                  <p className="text-slate-300 font-medium">{panel.name}</p>
                </div>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-emerald-400" />
                    <div>
                      <div className="text-xs text-slate-400">Efficiency</div>
                      <div className="font-semibold">{panel.efficiency}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-emerald-400" />
                    <div>
                      <div className="text-xs text-slate-400">Warranty</div>
                      <div className="font-semibold">{panel.warranty}</div>
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={() => handleWhatsApp(`${panel.capacity} ${panel.name}`)}
                  className="w-full bg-white/10 hover:bg-emerald-600 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-colors border border-white/10 hover:border-emerald-500"
                >
                  <MessageCircle className="w-5 h-5" />
                  Order on WhatsApp
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
