import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, MessageCircle, Info, X } from 'lucide-react';

const inverters = [
  {
    id: 1,
    brand: 'Hopewind',
    model: 'HW-5K-TL',
    capacity: '5kW',
    type: 'On-grid',
    efficiency: '98.4%',
    image: 'src/pages/images/hopwind.jpg',
    features: ['MPPT technology', 'Smart monitoring', 'High efficiency', 'IP65 protection'],
    specs: {
      voltage: '220V/230V',
      battery: 'N/A (On-grid)',
      warranty: '5 Years',
      weight: '15kg'
    }
  },
  {
    id: 2,
    brand: 'Hopewind',
    model: 'HW-10K-HB',
    capacity: '10kW',
    type: 'Hybrid',
    efficiency: '97.6%',
    image: 'src/pages/images/hop2.jpg',
    features: ['Dual MPPT', 'Battery ready', 'Seamless backup', 'App control'],
    specs: {
      voltage: '380V/400V',
      battery: 'Lithium-ion compatible',
      warranty: '10 Years',
      weight: '24kg'
    }
  },
  {
    id: 3,
    brand: 'Solis',
    model: 'S6-GR1P3K',
    capacity: '3kW',
    type: 'On-grid',
    efficiency: '97.3%',
    image: 'src/pages/images/hop3.jpg',
    features: ['Compact design', 'Ultra-low startup', 'Fanless cooling', 'AFCI protection'],
    specs: {
      voltage: '220V/230V',
      battery: 'N/A',
      warranty: '5 Years',
      weight: '11kg'
    }
  },
  {
    id: 4,
    brand: 'Solis',
    model: 'RHI-5K-48ES',
    capacity: '5kW',
    type: 'Hybrid',
    efficiency: '97.5%',
    image: 'src/pages/images/hop4.png',
    features: ['Multiple work modes', 'High charge/discharge', 'BMS communication', 'Off-grid capability'],
    specs: {
      voltage: '220V/230V',
      battery: '48V Lead-acid/Lithium',
      warranty: '5 Years',
      weight: '20kg'
    }
  }
];

export default function Inverters() {
  const [selectedProduct, setSelectedProduct] = useState<typeof inverters[0] | null>(null);

  const handleWhatsApp = (model: string) => {
    window.open(`https://wa.me/923333120502?text=I want to buy this inverter: ${model}`, '_blank');
  };

  return (
    <section id="inverters" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-emerald-600 font-semibold tracking-wide uppercase text-sm mb-3">Smart Inverters</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">High-Performance Power Conversion</h3>
            <p className="text-slate-600 text-lg">
              Discover our range of premium solar inverters from industry-leading brands, designed for maximum yield and reliability.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {inverters.map((inverter, index) => (
            <motion.div
              key={inverter.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 hover:shadow-xl transition-all group flex flex-col"
            >
              <div className="relative aspect-square overflow-hidden bg-white p-6">
                <img
                  src={inverter.image}
                  alt={inverter.model}
                  className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full">
                    {inverter.brand}
                  </span>
                  <span className="bg-slate-800 text-white text-xs font-bold px-3 py-1 rounded-full w-fit">
                    {inverter.capacity}
                  </span>
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-xl font-bold text-slate-900">{inverter.model}</h4>
                  <span className="text-sm font-medium text-slate-500 bg-slate-200/50 px-2 py-1 rounded">{inverter.type}</span>
                </div>
                
                <p className="text-emerald-600 font-semibold text-sm mb-4">Efficiency: {inverter.efficiency}</p>
                
                <ul className="space-y-2 mb-6 flex-grow">
                  {inverter.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="flex gap-2 mt-auto">
                  <button
                    onClick={() => handleWhatsApp(inverter.model)}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Buy Now
                  </button>
                  <button
                    onClick={() => setSelectedProduct(inverter)}
                    className="bg-slate-200 hover:bg-slate-300 text-slate-700 p-2.5 rounded-lg transition-colors"
                    aria-label="View Details"
                  >
                    <Info className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden z-10"
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 p-2 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="flex flex-col md:flex-row">
                <div className="md:w-2/5 bg-slate-50 p-8 flex items-center justify-center">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.model}
                    className="w-full h-auto object-contain mix-blend-multiply"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="md:w-3/5 p-8">
                  <div className="mb-6">
                    <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">{selectedProduct.brand}</span>
                    <h3 className="text-2xl font-bold text-slate-900 mt-1">{selectedProduct.model}</h3>
                    <div className="flex gap-2 mt-3">
                      <span className="bg-slate-100 text-slate-700 text-xs font-medium px-2.5 py-1 rounded">{selectedProduct.capacity}</span>
                      <span className="bg-slate-100 text-slate-700 text-xs font-medium px-2.5 py-1 rounded">{selectedProduct.type}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-4 mb-8">
                    <h4 className="font-semibold text-slate-900 border-b border-slate-100 pb-2">Technical Specifications</h4>
                    <div className="grid grid-cols-2 gap-y-3 text-sm">
                      <div className="text-slate-500">Efficiency</div>
                      <div className="font-medium text-slate-900">{selectedProduct.efficiency}</div>
                      
                      <div className="text-slate-500">Voltage</div>
                      <div className="font-medium text-slate-900">{selectedProduct.specs.voltage}</div>
                      
                      <div className="text-slate-500">Battery</div>
                      <div className="font-medium text-slate-900">{selectedProduct.specs.battery}</div>
                      
                      <div className="text-slate-500">Warranty</div>
                      <div className="font-medium text-slate-900">{selectedProduct.specs.warranty}</div>
                      
                      <div className="text-slate-500">Weight</div>
                      <div className="font-medium text-slate-900">{selectedProduct.specs.weight}</div>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => handleWhatsApp(selectedProduct.model)}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Order via WhatsApp
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
