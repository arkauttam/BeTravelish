import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Footprints, Mountain, Compass } from 'lucide-react';

const categories = [
  {
    title: 'Easy Treks',
    description: 'Perfect for beginners and families. Gentle trails with comfortable camping.',
    icon: Footprints,
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600',
    link: '/treks?difficulty=easy',
    color: 'from-emerald-500/20 to-emerald-600/20',
  },
  {
    title: 'Moderate Treks',
    description: 'For those with some experience. Challenging yet rewarding adventures.',
    icon: Compass,
    image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600',
    link: '/treks?difficulty=moderate',
    color: 'from-amber-500/20 to-amber-600/20',
  },
  {
    title: 'Difficult Treks',
    description: 'Push your limits on demanding high-altitude expeditions.',
    icon: Mountain,
    image: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=600',
    link: '/treks?difficulty=difficult',
    color: 'from-rose-500/20 to-rose-600/20',
  },
];

export const TrekCategories = () => {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container-wide section-padding">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-widest">
            Choose Your Adventure
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-3 mb-4">
            Trek by Difficulty
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Whether you're taking your first steps into trekking or are a seasoned mountaineer,
            we have the perfect adventure waiting for you.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <Link
                to={category.link}
                className="group relative block h-80 md:h-96 rounded-2xl overflow-hidden"
              >
                {/* Background Image */}
                <img
                  src={category.image}
                  alt={category.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                
                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${category.color} backdrop-blur-sm flex items-center justify-center mb-4 border border-white/20`}>
                    <category.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-2">
                    {category.title}
                  </h3>
                  <p className="text-white/80 text-sm md:text-base leading-relaxed">
                    {category.description}
                  </p>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/30 rounded-2xl transition-all duration-500" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
