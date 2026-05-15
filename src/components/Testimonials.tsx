import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah Jenkins",
    text: "Rubina and her team are absolute magicians. I came in feeling dull and left feeling like a million bucks. The balayage technique they used is the best I've ever had.",
    service: "Hair & Makeup"
  },
  {
    name: "Emily Chen",
    text: "The signature glow facial completely transformed my skin texture. The ambiance is so relaxing, it feels like a mini-vacation in the middle of the city.",
    service: "Skincare"
  },
  {
    name: "Amanda Rivera",
    text: "I booked them for my bridal party and they exceeded all expectations. Professional, punctual, and we all looked flawless for the entire day and night.",
    service: "Bridal Package"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-cream-100 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-medium text-dark-500 mb-4">
            Client <span className="italic gold-text">Love</span>
          </h2>
          <div className="section-divider"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white p-8 md:p-10 text-center shadow-sm relative group"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gold-500 transition-all duration-300 group-hover:w-full"></div>
              
              <div className="flex justify-center gap-1 mb-6 text-gold-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              
              <p className="font-sans text-dark-500/80 italic mb-8 leading-relaxed">"{t.text}"</p>
              
              <div>
                <p className="font-serif text-xl font-medium text-dark-500">{t.name}</p>
                <p className="font-sans text-xs uppercase tracking-widest text-gold-600 mt-1">{t.service}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
