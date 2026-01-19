import { motion } from 'framer-motion';
import { Shield, Users, Award, Heart, Headphones, MapPin } from 'lucide-react';

const safetyFeatures = [
  {
    icon: Shield,
    title: 'Safety First',
    description: 'Comprehensive safety protocols and emergency evacuation plans on every trek.',
  },
  {
    icon: Users,
    title: 'Expert Guides',
    description: 'Certified wilderness first responders with years of Himalayan experience.',
  },
  {
    icon: Award,
    title: 'Certified',
    description: 'Accredited by Adventure Tour Operators Association of India.',
  },
  {
    icon: Heart,
    title: 'Small Groups',
    description: 'Maximum 15 trekkers per batch for personalized attention and minimal impact.',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Round-the-clock assistance from our experienced operations team.',
  },
  {
    icon: MapPin,
    title: 'GPS Tracked',
    description: 'Real-time location tracking for all our expeditions for added safety.',
  },
];

export const SafetySection = () => {
  return (
    <section className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="container-wide section-padding relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-widest">
            Your Safety Matters
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-3 mb-4">
            Trek with Confidence
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            We prioritize your safety above all else. Our rigorous standards and expert team
            ensure you can focus on the adventure.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {safetyFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="h-full p-6 md:p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-large transition-all duration-500">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors duration-300">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
