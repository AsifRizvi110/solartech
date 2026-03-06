import { motion } from 'motion/react';
import { Home, Building2, Zap, Battery } from 'lucide-react';

const solutions = [
  {
    title: 'Residential Solar Systems',
    description: 'Complete solar solutions tailored for homes, reducing electricity bills and providing energy independence.',
    icon: Home,
  },
  {
    title: 'Commercial Solar Systems',
    description: 'High-capacity solar installations for businesses to cut operational costs and meet sustainability goals.',
    icon: Building2,
  },
  {
    title: 'Hybrid Solar Systems',
    description: 'The perfect balance of grid-tied and off-grid capabilities, ensuring power during outages.',
    icon: Zap,
  },
  {
    title: 'Energy Storage Systems',
    description: 'Advanced battery solutions to store excess solar energy for use during night or peak hours.',
    icon: Battery,
  },
];

export default function Solutions() {
  return (
    <section id="solutions" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-emerald-600 font-semibold tracking-wide uppercase text-sm mb-3">Our Expertise</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Comprehensive Solar Solutions</h3>
          <p className="text-slate-600 text-lg">
            We provide end-to-end renewable energy solutions designed for maximum efficiency and reliability across all sectors.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <motion.div
                key={solution.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-shadow border border-slate-100 group"
              >
                <div className="w-14 h-14 bg-emerald-50 rounded-xl flex items-center justify-center mb-6 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <Icon className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{solution.title}</h4>
                <p className="text-slate-600 mb-6 line-clamp-3">{solution.description}</p>
                <a href="#contact" className="text-emerald-600 font-medium inline-flex items-center gap-1 hover:text-emerald-700 transition-colors">
                  Learn More <span aria-hidden="true">&rarr;</span>
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
