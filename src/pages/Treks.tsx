import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Filter, Clock, Mountain, Star, ArrowRight, X, ChevronDown } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { treks, Trek } from '@/data/treks';
import { cn } from '@/lib/utils';

const difficultyColors = {
  Easy: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
  Moderate: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
  Difficult: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
};

const difficulties = ['Easy', 'Moderate', 'Difficult'] as const;
const regions = ['Uttarakhand', 'Himachal Pradesh', 'Ladakh'] as const;

const TrekCard = ({ trek, index }: { trek: Trek; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
  >
    <Link to={`/treks/${trek.slug}`} className="group block">
      <div className="relative bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-large transition-all duration-500 border border-border/50">
        {/* Image */}
        <div className="relative h-56 sm:h-64 overflow-hidden">
          <img
            src={trek.image}
            alt={trek.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          
          {/* Badges */}
          <div className="absolute top-4 left-4 flex gap-2">
            <span className={cn(
              'px-3 py-1 rounded-full text-xs font-medium border backdrop-blur-sm',
              difficultyColors[trek.difficulty]
            )}>
              {trek.difficulty}
            </span>
          </div>

          <div className="absolute top-4 right-4">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/90 text-foreground">
              ₹{trek.price.toLocaleString()}
            </span>
          </div>

          <div className="absolute bottom-4 left-4">
            <span className="text-white/90 text-sm font-medium">
              {trek.region}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6">
          <h3 className="font-display text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
            {trek.name}
          </h3>
          <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
            {trek.tagline}
          </p>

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
);

const TreksPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  const selectedDifficulty = searchParams.get('difficulty');
  const selectedRegion = searchParams.get('region');

  const filteredTreks = useMemo(() => {
    return treks.filter((trek) => {
      if (selectedDifficulty && trek.difficulty.toLowerCase() !== selectedDifficulty.toLowerCase()) {
        return false;
      }
      if (selectedRegion && trek.region !== selectedRegion) {
        return false;
      }
      return true;
    });
  }, [selectedDifficulty, selectedRegion]);

  const updateFilter = (key: string, value: string | null) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const clearFilters = () => {
    setSearchParams({});
  };

  const hasActiveFilters = selectedDifficulty || selectedRegion;

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 bg-muted/30">
        <div className="container-wide section-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
              Explore Our Treks
            </h1>
            <p className="text-lg text-muted-foreground">
              Discover {treks.length} handcrafted adventures across the Himalayas,
              from beginner-friendly trails to challenging expeditions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-16">
        <div className="container-wide section-padding">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters - Desktop */}
            <aside className="hidden lg:block w-72 shrink-0">
              <div className="sticky top-24 bg-card rounded-2xl border border-border/50 p-6 shadow-soft">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-display text-lg font-semibold">Filters</h3>
                  {hasActiveFilters && (
                    <button
                      onClick={clearFilters}
                      className="text-sm text-primary hover:underline"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                {/* Difficulty Filter */}
                <div className="mb-6">
                  <h4 className="text-sm font-medium mb-3">Difficulty</h4>
                  <div className="space-y-2">
                    {difficulties.map((diff) => (
                      <button
                        key={diff}
                        onClick={() => updateFilter('difficulty', selectedDifficulty === diff.toLowerCase() ? null : diff.toLowerCase())}
                        className={cn(
                          'w-full text-left px-4 py-2.5 rounded-lg text-sm transition-all duration-200',
                          selectedDifficulty === diff.toLowerCase()
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-secondary hover:bg-secondary/80'
                        )}
                      >
                        {diff}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Region Filter */}
                <div>
                  <h4 className="text-sm font-medium mb-3">Region</h4>
                  <div className="space-y-2">
                    {regions.map((region) => (
                      <button
                        key={region}
                        onClick={() => updateFilter('region', selectedRegion === region ? null : region)}
                        className={cn(
                          'w-full text-left px-4 py-2.5 rounded-lg text-sm transition-all duration-200',
                          selectedRegion === region
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-secondary hover:bg-secondary/80'
                        )}
                      >
                        {region}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            {/* Mobile Filter Button */}
            <div className="lg:hidden flex items-center gap-3 mb-4">
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2"
              >
                <Filter className="w-4 h-4" />
                Filters
                {hasActiveFilters && (
                  <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                    {(selectedDifficulty ? 1 : 0) + (selectedRegion ? 1 : 0)}
                  </span>
                )}
                <ChevronDown className={cn('w-4 h-4 transition-transform', showFilters && 'rotate-180')} />
              </Button>
              
              {hasActiveFilters && (
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  Clear
                </Button>
              )}
            </div>

            {/* Mobile Filters Panel */}
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden bg-card rounded-2xl border border-border/50 p-6 mb-4"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-sm font-medium mb-3">Difficulty</h4>
                    <div className="space-y-2">
                      {difficulties.map((diff) => (
                        <button
                          key={diff}
                          onClick={() => updateFilter('difficulty', selectedDifficulty === diff.toLowerCase() ? null : diff.toLowerCase())}
                          className={cn(
                            'w-full text-left px-3 py-2 rounded-lg text-sm transition-all',
                            selectedDifficulty === diff.toLowerCase()
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-secondary hover:bg-secondary/80'
                          )}
                        >
                          {diff}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium mb-3">Region</h4>
                    <div className="space-y-2">
                      {regions.map((region) => (
                        <button
                          key={region}
                          onClick={() => updateFilter('region', selectedRegion === region ? null : region)}
                          className={cn(
                            'w-full text-left px-3 py-2 rounded-lg text-sm transition-all',
                            selectedRegion === region
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-secondary hover:bg-secondary/80'
                          )}
                        >
                          {region}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Trek Grid */}
            <div className="flex-1">
              {/* Active Filters */}
              {hasActiveFilters && (
                <div className="hidden lg:flex items-center gap-2 mb-6 flex-wrap">
                  <span className="text-sm text-muted-foreground">Active filters:</span>
                  {selectedDifficulty && (
                    <button
                      onClick={() => updateFilter('difficulty', null)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm"
                    >
                      {selectedDifficulty}
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                  {selectedRegion && (
                    <button
                      onClick={() => updateFilter('region', null)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm"
                    >
                      {selectedRegion}
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              )}

              {/* Results Count */}
              <p className="text-sm text-muted-foreground mb-6">
                Showing {filteredTreks.length} {filteredTreks.length === 1 ? 'trek' : 'treks'}
              </p>

              {/* Grid */}
              {filteredTreks.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredTreks.map((trek, index) => (
                    <TrekCard key={trek.id} trek={trek} index={index} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <Mountain className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                  <h3 className="font-display text-xl font-semibold mb-2">No treks found</h3>
                  <p className="text-muted-foreground mb-6">
                    Try adjusting your filters to find more adventures.
                  </p>
                  <Button variant="outline" onClick={clearFilters}>
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default TreksPage;
