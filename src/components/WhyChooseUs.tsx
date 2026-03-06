import { motion } from 'motion/react';
import { ShieldCheck, Award, Wrench, HeadphonesIcon, ThumbsUp } from 'lucide-react';

const features = [
  {
    title: 'High Quality Products',
    description: 'We source only tier-1 solar panels and premium inverters for maximum reliability.',
    icon: ThumbsUp,
  },
  {
    title: 'Certified Inverters',
    description: 'All our inverters come with international safety and performance certifications.',
    icon: Award,
  },
  {
    title: 'Professional Installation',
    description: 'Our certified engineers ensure safe, efficient, and code-compliant installations.',
    icon: Wrench,
  },
  {
    title: 'Technical Support',
    description: '24/7 dedicated technical support team to resolve any system queries promptly.',
    icon: HeadphonesIcon,
  },
  {
    title: 'Warranty Service',
    description: 'Comprehensive warranty coverage with hassle-free replacement and repair services.',
    icon: ShieldCheck,
  },
];

export default function WhyChooseUs() {
  return (
    <section id="about" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-emerald-600 font-semibold tracking-wide uppercase text-sm mb-3">Why Choose Us</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                Your Trusted Partner in Renewable Energy
              </h3>
              <p className="text-slate-600 text-lg mb-8">
                With over a decade of experience, we deliver not just products, but complete peace of mind. Our commitment to quality and customer satisfaction sets us apart in the solar industry.
              </p>
              
              <div className="space-y-6">
                {features.slice(0, 3).map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div key={index} className="flex gap-4">
                      <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 text-emerald-600">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-slate-900 mb-1">{feature.title}</h4>
                        <p className="text-slate-600">{feature.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
          
          <div className="lg:w-1/2 w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-2xl overflow-hidden shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&q=80&w=800"
                alt="Solar Installation"
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent flex flex-col justify-end p-8">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 text-white">
                  <div className="flex items-center gap-4 mb-4">
                    <ShieldCheck className="w-10 h-10 text-emerald-400" />
                    <div>
                      <div className="text-2xl font-bold">100%</div>
                      <div className="text-sm text-slate-300">Quality Assured</div>
                    </div>
                  </div>
                  <p className="text-sm text-slate-200">
                    Every product undergoes rigorous testing before it reaches your roof.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
