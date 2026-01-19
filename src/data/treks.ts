export interface Trek {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  difficulty: 'Easy' | 'Moderate' | 'Difficult';
  duration: string;
  distance: string;
  maxAltitude: string;
  bestSeason: string;
  region: string;
  price: number;
  image: string;
  gallery: string[];
  highlights: string[];
  itinerary: {
    day: number;
    title: string;
    description: string;
    altitude?: string;
    distance?: string;
  }[];
  inclusions: string[];
  exclusions: string[];
}

export const treks: Trek[] = [
  {
    id: '1',
    name: 'Kedarkantha',
    slug: 'kedarkantha',
    tagline: 'The Perfect Winter BeTravelish',
    description: 'Kedarkantha is one of the most popular winter treks in India, known for its stunning snow-covered trails, frozen lakes, and panoramic views of the Himalayan peaks. The trek takes you through dense pine and oak forests, quaint villages, and pristine meadows before reaching the BeTravelish at 12,500 ft.',
    difficulty: 'Easy',
    duration: '6 Days',
    distance: '20 km',
    maxAltitude: '12,500 ft',
    bestSeason: 'Dec - Apr',
    region: 'Uttarakhand',
    price: 8999,
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
      'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=800',
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800',
    ],
    highlights: [
      '360° BeTravelish views of Himalayan peaks',
      'Snow camping experience',
      'Dense oak and pine forests',
      'Frozen Juda Ka Talab lake',
    ],
    itinerary: [
      { day: 1, title: 'Dehradun to Sankri', description: 'Drive through scenic Mussoorie and Purola to reach Sankri village.', altitude: '6,400 ft', distance: '220 km drive' },
      { day: 2, title: 'Sankri to Juda Ka Talab', description: 'Trek through beautiful oak forests to the stunning frozen lake.', altitude: '9,100 ft', distance: '4 km' },
      { day: 3, title: 'Juda Ka Talab to Kedarkantha Base', description: 'Short trek through snow meadows to the base camp.', altitude: '11,250 ft', distance: '4 km' },
      { day: 4, title: 'BeTravelish Day & Return to Hargaon', description: 'Early morning BeTravelish push with spectacular sunrise views.', altitude: '12,500 ft', distance: '6 km' },
      { day: 5, title: 'Hargaon to Sankri', description: 'Descent through an alternate route with beautiful views.', altitude: '6,400 ft', distance: '6 km' },
      { day: 6, title: 'Sankri to Dehradun', description: 'Drive back with memories of a lifetime.', distance: '220 km drive' },
    ],
    inclusions: ['Accommodation', 'All meals during trek', 'Experienced trek leader', 'First aid kit', 'Forest permits'],
    exclusions: ['Travel to Dehradun', 'Personal expenses', 'Travel insurance', 'Tips'],
  },
  {
    id: '2',
    name: 'Valley of Flowers',
    slug: 'valley-of-flowers',
    tagline: 'A UNESCO World Heritage Trek',
    description: 'The Valley of Flowers is a vibrant national park nestled in the West Himalayas, known for its meadows of endemic alpine flowers and outstanding natural beauty. This UNESCO World Heritage Site is home to rare and endangered animals including the Asiatic black bear and snow leopard.',
    difficulty: 'Moderate',
    duration: '6 Days',
    distance: '38 km',
    maxAltitude: '14,100 ft',
    bestSeason: 'Jul - Sep',
    region: 'Uttarakhand',
    price: 12999,
    image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800',
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    ],
    highlights: [
      'Over 600 species of flowering plants',
      'Visit to Hemkund Sahib',
      'Rich biodiversity and wildlife',
      'Stunning glacial valleys',
    ],
    itinerary: [
      { day: 1, title: 'Haridwar to Govindghat', description: 'Scenic drive along the Alaknanda river.', altitude: '6,000 ft', distance: '275 km drive' },
      { day: 2, title: 'Govindghat to Ghangaria', description: 'Trek along the riverside through dense forests.', altitude: '10,000 ft', distance: '13 km' },
      { day: 3, title: 'Ghangaria to Valley of Flowers', description: 'Explore the magnificent valley in full bloom.', altitude: '12,500 ft', distance: '4 km' },
      { day: 4, title: 'Hemkund Sahib Excursion', description: 'Visit the sacred Sikh shrine at high altitude.', altitude: '14,100 ft', distance: '6 km' },
      { day: 5, title: 'Ghangaria to Govindghat', description: 'Descent through the beautiful trail.', altitude: '6,000 ft', distance: '13 km' },
      { day: 6, title: 'Govindghat to Haridwar', description: 'Return drive with beautiful memories.', distance: '275 km drive' },
    ],
    inclusions: ['Accommodation', 'All meals', 'Trek guide', 'Entry permits', 'First aid'],
    exclusions: ['Travel to Haridwar', 'Personal expenses', 'Travel insurance'],
  },
  {
    id: '3',
    name: 'Roopkund',
    slug: 'roopkund',
    tagline: 'The Mysterious Skeleton Lake',
    description: 'Roopkund is a high-altitude glacial lake in the Himalayas, famous for the hundreds of ancient human skeletons found at its edge. The trek offers diverse landscapes from lush meadows to rocky moraines, with spectacular views of Trishul and Nanda Ghunti peaks.',
    difficulty: 'Difficult',
    duration: '8 Days',
    distance: '53 km',
    maxAltitude: '15,696 ft',
    bestSeason: 'May - Jun, Sep - Oct',
    region: 'Uttarakhand',
    price: 15999,
    image: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=800',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800',
    ],
    highlights: [
      'Historic mystery of skeleton lake',
      'Breathtaking Himalayan panoramas',
      'Pristine alpine meadows',
      'Ancient pilgrimage route',
    ],
    itinerary: [
      { day: 1, title: 'Kathgodam to Lohajung', description: 'Scenic mountain drive to the base village.', altitude: '7,600 ft', distance: '220 km drive' },
      { day: 2, title: 'Lohajung to Didna', description: 'Trek through villages and rhododendron forests.', altitude: '8,500 ft', distance: '7 km' },
      { day: 3, title: 'Didna to Bedni Bugyal', description: 'Ascend to the stunning high-altitude meadow.', altitude: '11,500 ft', distance: '11 km' },
      { day: 4, title: 'Bedni to Bhagwabasa', description: 'Trek through exposed terrain to the base camp.', altitude: '14,100 ft', distance: '9 km' },
      { day: 5, title: 'Roopkund and back to Bedni', description: 'BeTravelish day to the mysterious lake.', altitude: '15,696 ft', distance: '12 km' },
      { day: 6, title: 'Bedni to Wan', description: 'Long descent through alternate route.', altitude: '8,000 ft', distance: '12 km' },
      { day: 7, title: 'Wan to Lohajung', description: 'Final stretch of the trek.', altitude: '7,600 ft', distance: '5 km' },
      { day: 8, title: 'Lohajung to Kathgodam', description: 'Return drive.', distance: '220 km drive' },
    ],
    inclusions: ['Accommodation', 'All meals', 'Expert guides', 'Permits', 'First aid', 'Camping gear'],
    exclusions: ['Travel to Kathgodam', 'Personal gear', 'Travel insurance', 'Tips'],
  },
  {
    id: '4',
    name: 'Hampta Pass',
    slug: 'hampta-pass',
    tagline: 'From Green Valleys to Barren Deserts',
    description: 'Hampta Pass is a dramatic crossover trek that takes you from the lush green Kullu Valley to the stark, barren landscapes of Lahaul. The contrast in scenery within just a few days makes this trek truly unique and unforgettable.',
    difficulty: 'Moderate',
    duration: '5 Days',
    distance: '26 km',
    maxAltitude: '14,100 ft',
    bestSeason: 'Jun - Sep',
    region: 'Himachal Pradesh',
    price: 9999,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800',
      'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800',
    ],
    highlights: [
      'Dramatic landscape transformation',
      'Chandratal Lake visit',
      'River crossings',
      'Pristine camping sites',
    ],
    itinerary: [
      { day: 1, title: 'Manali to Jobra to Chika', description: 'Drive to Jobra and trek to the first camp.', altitude: '10,100 ft', distance: '6 km' },
      { day: 2, title: 'Chika to Balu Ka Ghera', description: 'Trek through meadows and glacial streams.', altitude: '11,900 ft', distance: '8 km' },
      { day: 3, title: 'Balu Ka Ghera to Siagoru via Hampta Pass', description: 'Cross the pass with stunning views.', altitude: '14,100 ft', distance: '8 km' },
      { day: 4, title: 'Siagoru to Chatru', description: 'Descent into the barren Spiti landscape.', altitude: '11,000 ft', distance: '4 km' },
      { day: 5, title: 'Chatru to Chandratal to Manali', description: 'Visit the moon lake and drive back.', altitude: '14,100 ft', distance: '8 km + drive' },
    ],
    inclusions: ['Accommodation', 'Meals', 'Guide', 'Permits', 'Camping gear'],
    exclusions: ['Travel to Manali', 'Personal expenses', 'Insurance'],
  },
  {
    id: '5',
    name: 'Chadar Trek',
    slug: 'chadar-trek',
    tagline: 'Walk on the Frozen River',
    description: 'The Chadar Trek is one of the most unique and challenging treks in the world, walking on the frozen Zanskar River during peak winter. This ancient trade route offers a surreal experience of walking on ice sheets surrounded by towering canyon walls.',
    difficulty: 'Difficult',
    duration: '9 Days',
    distance: '62 km',
    maxAltitude: '11,000 ft',
    bestSeason: 'Jan - Feb',
    region: 'Ladakh',
    price: 24999,
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
      'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=800',
    ],
    highlights: [
      'Walking on frozen river',
      'Frozen waterfalls',
      'Extreme winter experience',
      'Authentic Ladakhi culture',
    ],
    itinerary: [
      { day: 1, title: 'Arrive in Leh', description: 'Acclimatization day in Leh.', altitude: '11,500 ft' },
      { day: 2, title: 'Leh Acclimatization', description: 'Visit local monasteries and markets.', altitude: '11,500 ft' },
      { day: 3, title: 'Leh to Shingra Koma', description: 'Drive to trek start and begin the frozen river walk.', altitude: '10,500 ft', distance: '8 km' },
      { day: 4, title: 'Shingra to Tibb Cave', description: 'Trek on the frozen Zanskar.', altitude: '10,700 ft', distance: '12 km' },
      { day: 5, title: 'Tibb Cave to Nerak', description: 'Continue through frozen canyons.', altitude: '10,900 ft', distance: '11 km' },
      { day: 6, title: 'Nerak Exploration', description: 'Rest day with frozen waterfall visit.', altitude: '10,900 ft' },
      { day: 7, title: 'Nerak to Tibb', description: 'Return journey begins.', altitude: '10,700 ft', distance: '11 km' },
      { day: 8, title: 'Tibb to Shingra', description: 'Continue the return trek.', altitude: '10,500 ft', distance: '12 km' },
      { day: 9, title: 'Shingra to Leh', description: 'Complete trek and drive to Leh.', distance: '8 km + drive' },
    ],
    inclusions: ['Accommodation', 'All meals', 'Expert guides', 'Permits', 'Specialized gear', 'First aid'],
    exclusions: ['Flights to Leh', 'Personal gear', 'Insurance', 'Tips'],
  },
  {
    id: '6',
    name: 'Triund',
    slug: 'triund',
    tagline: 'Gateway to Dhauladhar',
    description: 'Triund is the perfect weekend trek offering magnificent views of the Dhauladhar range and the Kangra valley. This beginner-friendly trek rewards you with a stunning campsite and unforgettable sunsets.',
    difficulty: 'Easy',
    duration: '2 Days',
    distance: '9 km',
    maxAltitude: '9,350 ft',
    bestSeason: 'Mar - Jun, Sep - Dec',
    region: 'Himachal Pradesh',
    price: 3999,
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800',
      'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    ],
    highlights: [
      'Panoramic Dhauladhar views',
      'Perfect for beginners',
      'Stunning sunset/sunrise',
      'Night camping under stars',
    ],
    itinerary: [
      { day: 1, title: 'McLeodganj to Triund', description: 'Trek through oak and rhododendron forests to the ridge.', altitude: '9,350 ft', distance: '6 km' },
      { day: 2, title: 'Triund to McLeodganj', description: 'Sunrise and descent through the forest trail.', altitude: '6,831 ft', distance: '6 km' },
    ],
    inclusions: ['Camping', 'Dinner & breakfast', 'Guide', 'First aid'],
    exclusions: ['Travel to McLeodganj', 'Lunch', 'Personal expenses'],
  },
];

export const getTrekBySlug = (slug: string): Trek | undefined => {
  return treks.find((trek) => trek.slug === slug);
};

export const filterTreks = (filters: {
  difficulty?: string;
  region?: string;
  duration?: string;
}): Trek[] => {
  return treks.filter((trek) => {
    if (filters.difficulty && trek.difficulty !== filters.difficulty) return false;
    if (filters.region && trek.region !== filters.region) return false;
    return true;
  });
};
