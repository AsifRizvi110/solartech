import { motion } from 'motion/react';
import { Users, Sun, MapPin, Award } from 'lucide-react';

const stats = [
  { id: 1, name: 'Happy Customers', value: '5,000+', icon: Users },
  { id: 2, name: 'Solar Installations', value: '2,000+', icon: Sun },
  { id: 3, name: 'Cities Served', value: '50+', icon: MapPin },
  { id: 4, name: 'Years Experience', value: '10+', icon: Award },
];

export default function Stats() {
  return (
    <section className="py-8 bg-white border-b border-slate-100 relative z-20 -mt-10 mx-4 md:mx-auto max-w-7xl rounded-2xl shadow-xl">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center mb-4 text-emerald-600">
                  <Icon className="w-6 h-6" />
                </div>
                <dt className="text-base font-medium text-slate-500">{stat.name}</dt>
                <dd className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mt-1">
                  {stat.value}
                </dd>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
