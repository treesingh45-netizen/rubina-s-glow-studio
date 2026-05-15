import { motion } from 'motion/react';

const galleryImages = [
  "https://images.unsplash.com/photo-1620331311520-246422fd82f9?q=80&w=3840&auto=format&fit=crop",
  "https://images.pexels.com/photos/5177990/pexels-photo-5177990.jpeg?auto=compress&cs=tinysrgb&w=3840",
  "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=3840&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=3840&auto=format&fit=crop",
  "https://images.pexels.com/photos/5177993/pexels-photo-5177993.jpeg?auto=compress&cs=tinysrgb&w=3840",
  "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=3840&auto=format&fit=crop"
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-sans text-xs tracking-[0.3em] text-gold-500 uppercase mb-4">
            <span className="ornament">Portfolio</span>
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-medium text-dark-500 mb-4">
            Glow <span className="italic gold-text">Gallery</span>
          </h2>
          <div className="section-divider"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {galleryImages.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative overflow-hidden group rounded-sm ${
                index === 0 || index === 3 ? "lg:col-span-2 lg:row-span-2" : ""
              }`}
            >
              <img 
                src={src} 
                alt={`Gallery image ${index + 1}`} 
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                  index === 0 || index === 3 ? "min-h-[400px] lg:min-h-[600px]" : "h-[300px]"
                }`}
              />
              <div className="absolute inset-0 bg-dark-600/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="text-white border border-white/50 px-6 py-2 uppercase tracking-widest text-xs font-medium backdrop-blur-sm">View Work</span>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border-b border-dark-500 pb-1 text-dark-500 uppercase tracking-widest text-sm font-medium hover:text-gold-500 hover:border-gold-500 transition-colors">
            Follow our Instagram for more
          </a>
        </div>
      </div>
    </section>
  );
}
