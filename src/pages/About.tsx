import { motion } from 'framer-motion';
import { Shield, Award, Heart, Clock, Users, Mountain, Target, Leaf } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const values = [
  {
    icon: Leaf,
    title: 'Sustainable Travel',
    description: 'We practice and promote leave-no-trace principles, ensuring minimal environmental impact on every expedition.',
  },
  {
    icon: Heart,
    title: 'Community First',
    description: 'We work closely with local communities, providing employment and ensuring tourism benefits reach the villages.',
  },
  {
    icon: Target,
    title: 'Quality Experience',
    description: 'From gear to guides, we never compromise on quality. Every detail is carefully planned for your comfort and safety.',
  },
  {
    icon: Users,
    title: 'Small Groups',
    description: 'Maximum 15 trekkers per batch ensures personalized attention and reduces our footprint on fragile ecosystems.',
  },
];

const safetyTimeline = [
  {
    title: 'Pre-Trek Assessment',
    description: 'Comprehensive fitness evaluation and medical screening for all participants.',
  },
  {
    title: 'Expert Guide Training',
    description: 'All guides undergo rigorous wilderness first responder certification.',
  },
  {
    title: 'Emergency Protocols',
    description: 'Detailed evacuation plans and satellite communication on every trek.',
  },
  {
    title: 'Quality Equipment',
    description: 'High-altitude certified tents, sleeping bags, and safety gear.',
  },
  {
    title: 'Acclimatization Focus',
    description: 'Properly designed itineraries with adequate rest days.',
  },
  {
    title: 'Medical Support',
    description: 'First aid kits, oxygen cylinders, and trained medical staff on difficult treks.',
  },
];

const team = [
  {
    name: 'Vikram Singh',
    role: 'Founder & Lead Guide',
    experience: '15+ years in Himalayan expeditions',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300',
  },
  {
    name: 'Priya Sharma',
    role: 'Operations Head',
    experience: 'Former Army Adventure Wing',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300',
  },
  {
    name: 'Tenzing Dorje',
    role: 'Senior Trek Leader',
    experience: 'Everest BeTravelisheer, WAFA certified',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300',
  },
];

const certifications = [
  'Adventure Tour Operators Association of India (ATOAI)',
  'Indian Mountaineering Foundation',
  'Wilderness First Aid Certification',
  'Leave No Trace Center',
];

const AboutPage = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1920&q=80"
            alt="Mountain landscape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 hero-overlay" />
        </div>

        <div className="container-wide section-padding relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-2 rounded-full glass text-sm font-medium text-white/90 mb-6">
              Our Story
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
              Curating Himalayan Adventures Since 2015
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              What started as a passion project by a group of mountaineers has grown into 
              one of India's most trusted trekking companies, having led over 25,000 
              trekkers to their mountain dreams.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container-wide section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-primary font-medium text-sm uppercase tracking-widest">
                Our Mission
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-3 mb-6">
                Making the Mountains Accessible, Responsibly
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                We believe everyone deserves to experience the transformative power of the 
                Himalayas. Our mission is to create safe, sustainable, and life-changing 
                mountain experiences while preserving these pristine landscapes for future 
                generations.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Every trek we organize is designed with three principles in mind: safety 
                first, minimal environmental impact, and maximum positive impact on local 
                communities.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80"
                alt="Mountain trek"
                className="rounded-2xl shadow-large"
              />
              <div className="absolute -bottom-6 -left-6 bg-card rounded-xl shadow-large p-6 border border-border/50">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                    <Mountain className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <p className="font-display text-3xl font-bold">25,000+</p>
                    <p className="text-muted-foreground text-sm">Happy Trekkers</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 md:py-32 bg-muted/30">
        <div className="container-wide section-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary font-medium text-sm uppercase tracking-widest">
              What We Stand For
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-3">
              Our Core Values
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-card rounded-2xl p-6 border border-border/50 hover:shadow-large transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Section */}
      <section id="safety" className="py-20 md:py-32 bg-background">
        <div className="container-wide section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary font-medium text-sm uppercase tracking-widest">
                Your Safety is Our Priority
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-3 mb-6">
                Safety Practices
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                We've developed comprehensive safety protocols based on years of 
                experience and international best practices. Every trek is supported 
                by trained professionals and the right equipment.
              </p>

              {/* Certifications */}
              <div className="bg-muted/50 rounded-xl p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-primary" />
                  Certifications & Affiliations
                </h3>
                <ul className="space-y-2">
                  {certifications.map((cert) => (
                    <li key={cert} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Shield className="w-4 h-4 text-primary shrink-0" />
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="space-y-4">
                {safetyTimeline.map((item, index) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
                        {index + 1}
                      </div>
                      {index < safetyTimeline.length - 1 && (
                        <div className="w-0.5 h-full bg-border mt-2" />
                      )}
                    </div>
                    <div className="pb-6">
                      <h4 className="font-semibold mb-1">{item.title}</h4>
                      <p className="text-muted-foreground text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 md:py-32 bg-muted/30">
        <div className="container-wide section-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary font-medium text-sm uppercase tracking-widest">
              The People Behind the Treks
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-3">
              Meet Our Team
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="relative inline-block mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-40 h-40 rounded-full object-cover mx-auto border-4 border-card shadow-large"
                  />
                </div>
                <h3 className="font-display text-xl font-semibold">{member.name}</h3>
                <p className="text-primary font-medium text-sm mb-2">{member.role}</p>
                <p className="text-muted-foreground text-sm">{member.experience}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-primary">
        <div className="container-wide section-padding text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mb-6">
              Ready to Start Your Adventure?
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-8">
              Join us on a journey that will challenge you, inspire you, and leave you 
              with memories that last a lifetime.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="heroOutline" size="xl" asChild className="border-primary-foreground/80 text-primary-foreground hover:bg-primary-foreground/10">
                <Link to="/treks">Explore Treks</Link>
              </Button>
              <Button variant="secondary" size="xl" asChild>
                <Link to="/contact">Get in Touch</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default AboutPage;
