import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-dark-600 text-cream-50 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Image Grid */}
          <div className="w-full lg:w-1/2 relative">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative z-10"
            >
              <img 
                src="https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=3840&auto=format&fit=crop" 
                alt="Salon Interior" 
                referrerPolicy="no-referrer"
                className="w-[90%] h-[400px] object-cover shadow-2xl rounded-sm"
              />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -bottom-10 right-0 z-20 w-[60%]"
            >
              <div className="absolute inset-0 bg-gold-500/20 translate-x-3 translate-y-3 rounded-sm z-0"></div>
              <img 
                src="https://images.pexels.com/photos/5177991/pexels-photo-5177991.jpeg?auto=compress&cs=tinysrgb&w=3840" 
                alt="Stylist working" 
                referrerPolicy="no-referrer"
                className="w-full h-[250px] object-cover relative z-10 rounded-sm shadow-xl border-4 border-dark-600"
              />
            </motion.div>
          </div>
          
          {/* Text Content */}
          <div className="w-full lg:w-1/2 mt-16 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="font-sans text-xs tracking-[0.3em] text-gold-500 uppercase mb-4">
                <span className="ornament">Our Story</span>
              </p>
              
              <h2 className="font-serif text-4xl md:text-5xl font-medium mb-6">
                Where Beauty Meets <span className="italic gold-text">Artistry</span>
              </h2>
              
              <div className="space-y-6 text-cream-50/70 font-light leading-relaxed">
                <p>
                  Founded by master stylist Rubina, Glow Studio is more than just a salon; it's a sanctuary designed for self-care and transformation. We believe that everyone deserves a moment to shine, and our mission is to bring out your inner confidence through expert aesthetic care.
                </p>
                <p>
                  Our team consists of passionate professionals who stay at the forefront of beauty trends and techniques. From the moment you walk through our doors, you'll be enveloped in a luxurious atmosphere where every detail is curated for your comfort.
                </p>
              </div>
              
              <div className="mt-8 flex items-center gap-8 border-t border-white/10 pt-8">
                <div>
                  <p className="font-serif text-4xl text-gold-500 mb-1">10+</p>
                  <p className="font-sans text-xs uppercase tracking-wider text-cream-50/60">Years Experience</p>
                </div>
                <div>
                  <p className="font-serif text-4xl text-gold-500 mb-1">5k+</p>
                  <p className="font-sans text-xs uppercase tracking-wider text-cream-50/60">Happy Clients</p>
                </div>
                <div>
                  <p className="font-serif text-4xl text-gold-500 mb-1">15</p>
                  <p className="font-sans text-xs uppercase tracking-wider text-cream-50/60">Expert Stylists</p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
