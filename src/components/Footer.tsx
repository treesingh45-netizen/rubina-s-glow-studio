import { Instagram, Facebook, Twitter, MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-dark-600 text-cream-50 pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand */}
          <div>
            <a href="#home" className="flex flex-col inline-block group mb-6">
              <h2 className="font-serif text-2xl font-bold tracking-widest text-gold-500">
                RUBINA'S
              </h2>
              <span className="font-sans text-xs tracking-[0.3em] uppercase">
                Glow Studio
              </span>
            </a>
            <p className="text-sm text-cream-50/60 leading-relaxed font-light mb-6">
              Elevating beauty through precision, artistry, and luxurious care. Experience the glow.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold-500 hover:border-gold-500 hover:text-dark-500 transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold-500 hover:border-gold-500 hover:text-dark-500 transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold-500 hover:border-gold-500 hover:text-dark-500 transition-all">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-xl font-medium mb-6 text-gold-500">Contact Us</h3>
            <ul className="space-y-4 text-sm text-cream-50/70">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-gold-500 shrink-0 mt-0.5" />
                <span>123 Luxury Avenue, Suite 100<br/>Beverly Hills, CA 90210</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-gold-500 shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-gold-500 shrink-0" />
                <span>hello@rubinasglow.com</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-serif text-xl font-medium mb-6 text-gold-500">Hours</h3>
            <ul className="space-y-4 text-sm text-cream-50/70">
              <li className="flex justify-between items-center border-b border-white/10 pb-2">
                <span>Monday - Friday</span>
                <span>9:00 AM - 8:00 PM</span>
              </li>
              <li className="flex justify-between items-center border-b border-white/10 pb-2">
                <span>Saturday</span>
                <span>10:00 AM - 6:00 PM</span>
              </li>
              <li className="flex justify-between items-center pb-2">
                <span>Sunday</span>
                <span className="text-gold-500">Closed</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-serif text-xl font-medium mb-6 text-gold-500">Newsletter</h3>
            <p className="text-sm text-cream-50/70 mb-4">
              Subscribe to receive updates, access to exclusive deals, and more.
            </p>
            <form className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="bg-transparent border border-white/20 px-4 py-3 text-sm focus:outline-none focus:border-gold-500 transition-colors"
                required
              />
              <button 
                type="button" 
                className="bg-gold-500 text-dark-500 px-4 py-3 text-sm font-bold uppercase tracking-wider hover:bg-gold-400 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-xs text-cream-50/50 uppercase tracking-widest flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Rubina's Glow Studio. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gold-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold-500 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
