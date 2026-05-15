import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section id="home" className="relative pb-24 pt-32 lg:pb-32 lg:pt-48 min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image Setup */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-dark-600/60 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=3840&auto=format&fit=crop" 
          alt="Luxury Beauty Salon" 
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-4 relative z-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <p className="font-sans text-xs md:text-sm tracking-[0.4em] text-gold-500 uppercase mb-4 md:mb-6">
            <span className="ornament">Welcome to</span>
          </p>
          
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium text-cream-50 mb-6 leading-tight drop-shadow-lg">
            Rubina's <br />
            <span className="gold-text italic pr-4">Glow Studio</span>
          </h1>
          
          <p className="font-sans text-base md:text-lg text-cream-50/80 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            Experience the pinnacle of beauty and relaxation. Our premium salon offers bespoke treatments designed to enhance your natural luminance.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
            <a 
              href="#contact" 
              className="w-full sm:w-auto px-8 py-4 bg-gold-500 text-dark-500 font-medium uppercase tracking-wider hover:bg-gold-400 transition-colors duration-300"
            >
              Book Appointment
            </a>
            <a 
              href="#services" 
              className="w-full sm:w-auto px-8 py-4 border border-cream-50/30 text-cream-50 font-medium uppercase tracking-wider hover:border-gold-500 hover:text-gold-500 transition-colors duration-300 backdrop-blur-sm"
            >
              Explore Services
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
