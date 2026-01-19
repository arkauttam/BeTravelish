import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Mountain, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { treks } from '@/data/treks';
import { cn } from '@/lib/utils';

const difficultyColors = {
  Easy: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
  Moderate: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
  Difficult: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
};

export const FeaturedTreks = () => {
  const featuredTreks = treks.slice(0, 3);

  return (
    <section className="py-20 md:py-32 bg-background">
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
            Popular Adventures
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-3 mb-4">
            Featured Treks
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Our most sought-after adventures, handpicked for unforgettable experiences
            in the heart of the Himalayas.
          </p>
        </motion.div>

        {/* Trek Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featuredTreks.map((trek, index) => (
            <motion.div
              key={trek.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link to={`/treks/${trek.slug}`} className="group block">
                <div className="relative bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-large transition-all duration-500 border border-border/50">
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={trek.image}
                      alt={trek.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    {/* Difficulty Badge */}
                    <div className="absolute top-4 left-4">
                      <span className={cn(
                        'px-3 py-1 rounded-full text-xs font-medium border backdrop-blur-sm',
                        difficultyColors[trek.difficulty]
                      )}>
                        {trek.difficulty}
                      </span>
                    </div>

                    {/* Price */}
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/90 text-foreground">
                        ₹{trek.price.toLocaleString()}
                      </span>
                    </div>

                    {/* Region */}
                    <div className="absolute bottom-4 left-4">
                      <span className="text-white/90 text-sm font-medium">
                        {trek.region}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="font-display text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                      {trek.name}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {trek.tagline}
                    </p>

                    {/* Stats */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        <span>{trek.duration}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Mountain className="w-4 h-4" />
                        <span>{trek.maxAltitude}</span>
                      </div>
                    </div>

                    {/* Best Season */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-sm">
                        <Star className="w-4 h-4 text-accent" />
                        <span className="text-muted-foreground">Best: {trek.bestSeason}</span>
                      </div>
                      <ArrowRight className="w-5 h-5 text-primary opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Button variant="outline" size="lg" asChild>
            <Link to="/treks" className="flex items-center gap-2">
              View All Treks
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
