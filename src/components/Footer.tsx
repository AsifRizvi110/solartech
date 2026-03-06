import { Sun, Facebook, Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Sun className="w-8 h-8 text-emerald-500" />
              <span className="text-xl font-bold tracking-tight text-white">
                SolarTech
              </span>
            </div>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Leading provider of smart solar energy solutions, empowering a sustainable future through innovative technology and premium service.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="hover:text-emerald-400 transition-colors flex items-center gap-2"><ArrowRight className="w-4 h-4" /> Home</a></li>
              <li><a href="#about" className="hover:text-emerald-400 transition-colors flex items-center gap-2"><ArrowRight className="w-4 h-4" /> About Us</a></li>
              <li><a href="#solutions" className="hover:text-emerald-400 transition-colors flex items-center gap-2"><ArrowRight className="w-4 h-4" /> Solutions</a></li>
              <li><a href="#contact" className="hover:text-emerald-400 transition-colors flex items-center gap-2"><ArrowRight className="w-4 h-4" /> Contact</a></li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Products</h4>
            <ul className="space-y-3">
              <li><a href="#inverters" className="hover:text-emerald-400 transition-colors flex items-center gap-2"><ArrowRight className="w-4 h-4" /> Solar Inverters</a></li>
              <li><a href="#panels" className="hover:text-emerald-400 transition-colors flex items-center gap-2"><ArrowRight className="w-4 h-4" /> Solar Panels</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors flex items-center gap-2"><ArrowRight className="w-4 h-4" /> Energy Storage</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors flex items-center gap-2"><ArrowRight className="w-4 h-4" /> Accessories</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Newsletter</h4>
            <p className="text-slate-400 mb-4">Subscribe to get the latest news and updates on solar technology.</p>
            <form className="flex flex-col gap-2">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors"
              />
              <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg px-4 py-3 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © 2026 Solar Energy Solutions. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
