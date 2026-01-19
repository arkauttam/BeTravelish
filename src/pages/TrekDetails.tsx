import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Clock, Mountain, MapPin, Calendar, ArrowLeft, 
  Check, X, ChevronRight, Camera, Users, Thermometer
} from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { getTrekBySlug } from '@/data/treks';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const difficultyColors = {
  Easy: 'bg-emerald-500 text-white',
  Moderate: 'bg-amber-500 text-white',
  Difficult: 'bg-rose-500 text-white',
};

const TrekDetails = () => {
  const { slug } = useParams<{ slug: string }>();
  const trek = getTrekBySlug(slug || '');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  if (!trek) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <Mountain className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
            <h1 className="font-display text-2xl font-bold mb-2">Trek Not Found</h1>
            <p className="text-muted-foreground mb-6">The trek you're looking for doesn't exist.</p>
            <Button asChild>
              <Link to="/treks">View All Treks</Link>
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] min-h-[400px]">
        <img
          src={trek.image}
          alt={trek.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-overlay" />
        
        <div className="absolute inset-0 flex flex-col justify-end z-10">
          <div className="container-wide section-padding pb-12 md:pb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Link
                to="/treks"
                className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to all treks
              </Link>
              
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className={cn(
                  'px-4 py-1.5 rounded-full text-sm font-semibold',
                  difficultyColors[trek.difficulty]
                )}>
                  {trek.difficulty}
                </span>
                <span className="px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium">
                  {trek.region}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-3">
                {trek.name}
              </h1>
              <p className="text-xl text-white/80 max-w-2xl">
                {trek.tagline}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Floating Info Card */}
      <section className="container-wide section-padding -mt-16 md:-mt-24 relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-card rounded-2xl shadow-large border border-border/50 p-6 md:p-8"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground">Duration</p>
              <p className="font-semibold">{trek.duration}</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <Mountain className="w-6 h-6 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground">Max Altitude</p>
              <p className="font-semibold">{trek.maxAltitude}</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground">Distance</p>
              <p className="font-semibold">{trek.distance}</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground">Best Season</p>
              <p className="font-semibold">{trek.bestSeason}</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground">Group Size</p>
              <p className="font-semibold">Max 15</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-3">
                <Thermometer className="w-6 h-6 text-accent" />
              </div>
              <p className="text-sm text-muted-foreground">Starting From</p>
              <p className="font-bold text-accent">₹{trek.price.toLocaleString()}</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-16">
        <div className="container-wide section-padding">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Left Content */}
            <div className="flex-1">
              {/* Description */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-12"
              >
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
                  About This Trek
                </h2>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {trek.description}
                </p>
              </motion.div>

              {/* Highlights */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-12"
              >
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
                  Why Choose This Trek
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {trek.highlights.map((highlight, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-4 rounded-xl bg-muted/50"
                    >
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-foreground">{highlight}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Itinerary */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-12"
              >
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
                  Day-wise Itinerary
                </h2>
                <div className="space-y-4">
                  {trek.itinerary.map((day, index) => (
                    <div
                      key={day.day}
                      className="relative pl-8 pb-8 last:pb-0"
                    >
                      {/* Timeline line */}
                      {index < trek.itinerary.length - 1 && (
                        <div className="absolute left-[11px] top-8 bottom-0 w-0.5 bg-border" />
                      )}
                      
                      {/* Timeline dot */}
                      <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                        <span className="text-xs font-bold text-primary-foreground">{day.day}</span>
                      </div>

                      <div className="bg-card rounded-xl border border-border/50 p-5">
                        <h3 className="font-display text-lg font-semibold mb-2">
                          {day.title}
                        </h3>
                        <p className="text-muted-foreground mb-3">{day.description}</p>
                        {(day.altitude || day.distance) && (
                          <div className="flex flex-wrap gap-4 text-sm">
                            {day.altitude && (
                              <span className="text-muted-foreground">
                                <Mountain className="w-4 h-4 inline mr-1" />
                                {day.altitude}
                              </span>
                            )}
                            {day.distance && (
                              <span className="text-muted-foreground">
                                <MapPin className="w-4 h-4 inline mr-1" />
                                {day.distance}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Gallery */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-12"
              >
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
                  <Camera className="w-6 h-6 inline mr-2" />
                  Gallery
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {trek.gallery.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(image)}
                      className="aspect-[4/3] rounded-xl overflow-hidden group"
                    >
                      <img
                        src={image}
                        alt={`${trek.name} - Image ${index + 1}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Inclusions & Exclusions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                <div className="bg-emerald-500/5 rounded-xl p-6 border border-emerald-500/20">
                  <h3 className="font-display text-xl font-semibold mb-4 text-emerald-600 dark:text-emerald-400">
                    What's Included
                  </h3>
                  <ul className="space-y-3">
                    {trek.inclusions.map((item, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-emerald-500 shrink-0" />
                        <span className="text-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-rose-500/5 rounded-xl p-6 border border-rose-500/20">
                  <h3 className="font-display text-xl font-semibold mb-4 text-rose-600 dark:text-rose-400">
                    Not Included
                  </h3>
                  <ul className="space-y-3">
                    {trek.exclusions.map((item, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <X className="w-5 h-5 text-rose-500 shrink-0" />
                        <span className="text-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>

            {/* Sticky Sidebar */}
            <div className="lg:w-80 shrink-0">
              <div className="sticky top-24">
                <div className="bg-card rounded-2xl border border-border/50 shadow-large p-6">
                  <div className="text-center mb-6">
                    <p className="text-sm text-muted-foreground mb-1">Starting from</p>
                    <p className="font-display text-4xl font-bold text-accent">
                      ₹{trek.price.toLocaleString()}
                    </p>
                    <p className="text-sm text-muted-foreground">per person</p>
                  </div>

                  <Button variant="hero" size="lg" className="w-full mb-4" asChild>
                    <Link to="/contact" className="flex items-center justify-center gap-2">
                      Send Inquiry
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </Button>

                  <Button variant="outline" size="lg" className="w-full" asChild>
                    <a href="tel:+919876543210">
                      Call Us
                    </a>
                  </Button>

                  <div className="mt-6 pt-6 border-t border-border">
                    <p className="text-sm text-muted-foreground text-center">
                      Have questions? We're here to help!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white/80 hover:text-white"
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={selectedImage}
            alt="Gallery"
            className="max-w-full max-h-[90vh] rounded-lg"
          />
        </div>
      )}
    </Layout>
  );
};

export default TrekDetails;
