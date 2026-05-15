import { motion } from 'motion/react';
import { Scissors, Sparkles, Smile, Brush } from 'lucide-react';

const serviceCategories = [
  {
    icon: <Scissors className="w-8 h-8 flex-shrink-0" />,
    title: "Hair Styling",
    description: "From precision cuts to vivid coloring, our experts craft looks tailored to you.",
    services: [
      { name: "Women's Haircut", price: "$65+" },
      { name: "Balayage & Ombre", price: "$185+" },
      { name: "Keratin Treatment", price: "$250+" },
      { name: "Bridal Styling", price: "$120+" }
    ]
  },
  {
    icon: <Sparkles className="w-8 h-8 flex-shrink-0" />,
    title: "Nail Care",
    description: "Indulge in our luxurious manicures and pedicures using premium polishes.",
    services: [
      { name: "Classic Manicure", price: "$35" },
      { name: "Gel Extensions", price: "$75" },
      { name: "Spa Pedicure", price: "$55" },
      { name: "Nail Art (Per Nail)", price: "$5+" }
    ]
  },
  {
    icon: <Smile className="w-8 h-8 flex-shrink-0" />,
    title: "Skincare",
    description: "Rejuvenate your glowing complexion with our specialized facial treatments.",
    services: [
      { name: "Signature Glow Facial", price: "$110" },
      { name: "Microdermabrasion", price: "$140" },
      { name: "Anti-Aging Treatment", price: "$165" },
      { name: "Dermaplaning", price: "$90" }
    ]
  },
  {
    icon: <Brush className="w-8 h-8 flex-shrink-0" />,
    title: "Makeup & Brows",
    description: "Enhance your natural beauty with professional makeup and brow sculpting.",
    services: [
      { name: "Event Makeup", price: "$85" },
      { name: "Eyebrow Threading", price: "$20" },
      { name: "Lash Extensions", price: "$130" },
      { name: "Brow Tint & Lamination", price: "$65" }
    ]
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-cream-50 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-medium text-dark-500 mb-4">
            Our Menu <span className="italic gold-text">of Services</span>
          </h2>
          <div className="section-divider"></div>
          <p className="font-sans text-dark-400 leading-relaxed">
            Elevate your beauty routine with our comprehensive range of luxury services, performed by industry-leading professionals using top-tier products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {serviceCategories.map((category, index) => (
            <motion.div 
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="text-gold-500 mt-1">{category.icon}</div>
                <div>
                  <h3 className="font-serif text-2xl md:text-3xl font-medium text-dark-500 mb-2">
                    {category.title}
                  </h3>
                  <p className="font-sans text-sm text-dark-400">{category.description}</p>
                </div>
              </div>
              
              <div className="bg-white p-6 md:p-8 rounded-sm shadow-sm border border-black/5 group-hover:border-gold-500/30 transition-colors">
                <ul className="space-y-4">
                  {category.services.map((service) => (
                    <li key={service.name} className="flex justify-between items-center group/item">
                      <span className="font-sans font-medium text-dark-500 group-hover/item:text-gold-600 transition-colors">
                        {service.name}
                      </span>
                      <div className="flex-1 mx-4 border-b border-dashed border-dark-400/20"></div>
                      <span className="font-serif text-lg font-semibold text-gold-600">{service.price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
