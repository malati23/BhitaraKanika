import heroMangroveImg from '../assets/images/hero-mangrove.jpg';
import logoImg from '../assets/images/logo.png';
import aboutHomestayImg from '../assets/images/about-homestay.jpg';
import roomVipImg from '../assets/images/room-vip.jpg';
import roomAcImg from '../assets/images/room-ac.jpg';
import roomNonAcImg from '../assets/images/room-nonac.jpg';
import exploreSafariImg from '../assets/images/explore-safari.jpg';
import exploreWildlifeImg from '../assets/images/explore-wildlife.jpg';
import galleryBirdsImg from '../assets/images/gallery-birds.jpg';
import galleryCuisineImg from '../assets/images/gallery-cuisine.jpg';
import gallerySunsetImg from '../assets/images/gallery-sunset.jpg';
import uploadedGateImg from '../assets/images/image.png';
import uploadedLawnPlayImg from '../assets/images/image copy.png';
import uploadedSwadRestaurantImg from '../assets/images/image copy 2.png';
import uploadedDeerGardenImg from '../assets/images/image copy 3.png';
import uploadedCourtyardWideImg from '../assets/images/image copy 4.png';
import uploadedRoomsWingImg from '../assets/images/image copy 5.png';
import uploadedEveningGazeboImg from '../assets/images/image copy 6.png';
import uploadedPlayGazeboImg from '../assets/images/image copy 7.png';
import uploadedManicuredLawnImg from '../assets/images/image copy 8.png';
import uploadedStepsCourtyardImg from '../assets/images/image copy 9.png';
import uploadedNightSignImg from '../assets/images/image copy 10.png';
import uploadedBedroomImg from '../assets/images/image copy 11.png';
import uploadedRestaurantInteriorImg from '../assets/images/image copy 14.png';
import uploadedVipLoungeImg from '../assets/images/image copy 15.png';
import uploadedCourtyardBuffetImg from '../assets/images/image copy 17.png';
import exploreParkGateImg from '../assets/images/blog-national-park-gate.jpg';
import exploreKingfisherImg from '../assets/images/blog-kingfisher-photography.jpg';
import exploreCrocodileImg from '../assets/images/blog-crocodile-season.jpg';

export const SITE_INFO = {
  name: 'Bhitarkanika Mangroves Home Stay',
  shortName: 'Bhitarkanika Mangroves',
  logo: logoImg,
  tagline: 'Forest-Side Eco Stay & Resort • Dangamal',
  address: 'Bankual, Dangamal, Rajnagar, Kendrapara, Odisha – 754248, India',
  phones: ['+91-8328898151', '+91-9937954728'],
  email: 'bhitarkanikamangroveshomestay@gmail.com',
  checkIn: '12:00 PM',
  checkOut: '10:00 AM',
  bookingPolicy:
    'Rates are subject to seasonal variations and applicable GST (approx. 12%). A 50% advance confirms reservations.',
  coordinatesNote: 'Forest-side property minutes from Dangamal Jetty & Bhitarkanika National Park',
};

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Rooms', path: '/rooms' },
  { label: 'Facilities', path: '/facilities' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
];

export const ROOMS_ABOUT_DATA = {
  eyebrow: 'About Our Rooms',
  title: 'Restful Forest-Side Stays Crafted for Every Traveller',
  description:
    'Tucked inside our peaceful gated courtyard in Bankual, Dangamal, all 9 accommodations at Bhitarkanika Mangroves Home Stay open onto manicured lawns, tropical palms, and our boating pond. Whether you choose our exclusive VIP Suite, modern AC Rooms, or breezy Non-AC village rooms, you enjoy clean cotton linens, geyser-equipped attached baths, room service from SWAD A/C Family Restaurant, and quiet nights minutes from Dangamal Safari Jetty.',
  image: uploadedRoomsWingImg,
  imageAlt: 'Forest-green guest room wing with veranda steps and garden pots at Bhitarkanika Mangroves Home Stay',
  highlights: [
    { label: 'Total Inventory', value: '9 Rooms (1 VIP, 3 AC, 5 Non-AC)' },
    { label: 'Check-In / Check-Out', value: '12:00 PM / 10:00 AM' },
    { label: 'In-Room Comforts', value: 'Attached Bath, Geyser & TV' },
    { label: 'Booking Policy', value: '50% Advance • GST Applicable' },
  ],
};

export const HERO_DATA = {
  eyebrow: 'Bankual, Dangamal • Bhitarkanika National Park, Odisha',
  heading: 'Discover the Beauty of Bhitarkanika',
  subtitle: 'Experience Nature, Wildlife and Comfortable Homestay',
  image: heroMangroveImg,
  imageAlt:
    'Morning mist and golden sunlight over the emerald mangrove creeks of Bhitarkanika National Park',
  highlights: [
    { value: '9 Rooms', label: 'VIP Suite, AC & Non-AC Stays' },
    { value: '215+', label: 'Bird & Wildlife Species' },
    { value: 'SWAD A/C', label: 'On-Site Odia Family Restaurant' },
  ],
};

export const ABOUT_DATA = {
  eyebrow: 'Welcome to Bhitarkanika Mangroves Home Stay',
  title: 'Traditional Indian Homestay Warmth Blended with Modern Forest-Side Comfort',
  paragraphs: [
    'Positioned forest-side amidst the lush greenery and tranquil rivers of Bankual, Dangamal, Bhitarkanika Mangroves Home Stay offers a peaceful retreat just minutes from the entry gates and boat safari boarding points of Bhitarkanika Wildlife Sanctuary & National Park.',
    'Designed for nature lovers, families, and wildlife photographers, our property features 9 thoughtfully arranged stays—1 spacious VIP Suite, 3 modern AC Rooms, and 5 homely Non-AC Rooms—surrounded by manicured lawns, a boating pond, children’s play garden, and our on-site SWAD A/C Family Restaurant serving authentic Odia & multi-cuisine meals.',
  ],
  image: aboutHomestayImg,
  imageAlt:
    'Bhitarkanika Mangroves Home Stay courtyard with tropical garden, coconut palms, and veranda steps',
  pillars: [
    {
      title: 'Forest-Side Serenity',
      detail:
        'Surrounded by mangrove greenery with a peaceful lawn, garden sit-outs, and boating pond.',
    },
    {
      title: 'SWAD Family Dining',
      detail:
        'On-site A/C restaurant serving fresh Odia river fish curry, crab specials, and veg thalis.',
    },
    {
      title: 'Safari & Park Desk',
      detail:
        'Dedicated travel desk for boat safaris, park guides, entry permits, and station transfers.',
    },
  ],
};

export const ROOMS_DATA = [
  {
    id: 'vip-suite',
    name: 'VIP Suite',
    badge: '1 Exclusive Unit',
    units: '1 Unit',
    price: 'Luxury Suite',
    priceNumeric: null,
    unit: 'couple & family retreat',
    capacity: 'Up to 3 Guests',
    bedType: 'King Bed & Lounge',
    size: '420 sq. ft.',
    shortDescription:
      'Spacious, elegantly furnished retreat designed with classic elegance, extra privacy, and serene greenery—ideal for couples and families.',
    fullDescription:
      'Our flagship VIP Suite blends rustic charm with modern hotel comfort—offering generous living space, lounge seating, air conditioning, geyser-equipped bath, television, and attentive room service.',
    image: uploadedVipLoungeImg,
    imageAlt:
      'VIP Suite lounge seating with plush green sofa set, wooden coffee table, framed wall art, and television',
    gallery: [uploadedVipLoungeImg, roomVipImg, uploadedCourtyardWideImg],
    highlights: [
      'Private lounge seating area with green sofa set & wooden coffee table',
      'Spacious 420 sq. ft. layout tailored for couples and small families',
      'Direct courtyard garden access with evening sit-out and pond views',
      'Prompt in-room dining from SWAD A/C Family Restaurant',
    ],
    amenities: [
      'Air Conditioning',
      'Geyser (Hot & Cold Water)',
      'Television & Seating',
      'Room Service & Wi-Fi',
      'Garden & Lawn Access',
      '24-Hour Front Desk',
    ],
  },
  {
    id: 'ac-room',
    name: 'AC Room',
    badge: '3 Units Available',
    units: '3 Units',
    price: '₹2499',
    priceNumeric: 2499,
    unit: 'per night',
    capacity: 'Up to 2 Guests',
    bedType: 'Double / Twin Bed',
    size: '280 sq. ft.',
    shortDescription:
      'Modern and creatively styled air-conditioned rooms offering crisp climate comfort, clean linens, and direct access to our lush lawn.',
    fullDescription:
      'Tailored for relaxed coastal stays across every season, our 3 AC Rooms feature comfortable double/twin beds, split AC, television, geyser hot water, and room service.',
    image: uploadedBedroomImg,
    imageAlt:
      'Clean AC homestay bedroom with double bed, crisp white linens, dark cushions, and fresh towels',
    gallery: [uploadedBedroomImg, roomAcImg, uploadedRoomsWingImg],
    highlights: [
      '3 ground-floor AC rooms overlooking manicured lawns & potted palms',
      'Crisp white cotton bedding, fresh towels & split air conditioning',
      'Attached modern bathroom with geyser hot & cold running water',
      'Minutes from Dangamal Safari Boat Jetty & Crocodile Centre',
    ],
    amenities: [
      'Split Air Conditioning',
      'Double / Twin Bedding',
      'Geyser & Attached Bath',
      'Television & Room Service',
      'Common Area Wi-Fi',
      'Free On-Site Parking',
    ],
  },
  {
    id: 'non-ac-room',
    name: 'Non-AC Room',
    badge: '5 Units Available',
    units: '5 Units',
    price: '₹2099',
    priceNumeric: 2099,
    unit: 'per night',
    capacity: 'Up to 2 Guests',
    bedType: 'Comfort Double Bed',
    size: '250 sq. ft.',
    shortDescription:
      'Cozy, budget-friendly rooms built with traditional touches, natural cross-ventilation, and homely coastal charm.',
    fullDescription:
      'Our 5 Non-AC Rooms offer clean, peaceful accommodation for eco-travellers and group expeditions, with ceiling fans, attached baths with hot water, and immediate garden access.',
    image: roomNonAcImg,
    imageAlt:
      'Cozy Non-AC homestay room with handwoven bedding, ceiling fan, and open garden window',
    gallery: [roomNonAcImg, uploadedRoomsWingImg, uploadedEveningGazeboImg],
    highlights: [
      '5 cozy eco-friendly rooms designed for natural cross-ventilation',
      'Budget-friendly tariff at ₹2099 per night with full homestay care',
      'Mosquito-screened windows, ceiling fan & attached bath with geyser',
      'Ideal for solo wildlife enthusiasts, students & group expeditions',
    ],
    amenities: [
      'Natural Cross-Ventilation',
      'High-Speed Ceiling Fan',
      'Attached Bath with Geyser',
      'Television & Room Service',
      'Garden & Pond Access',
      '24-Hour Power Backup',
    ],
  },
];

export const EXPLORE_EXPERIENCES = [
  {
    id: 'national-park-gate',
    tag: 'National Park & Trails',
    title: 'Bhitarkanika National Park & Trails',
    subtitle: 'Gateway to India’s “Mini-Amazon” — Canopy Walk, Watchtowers & Creeks',
    description:
      'Minutes from our Bankual, Dangamal homestay stands the welcome gate of Bhitarkanika National Park. Explore elevated sky/canopy walks, jungle buffer trails, and watchtowers framed by Brahmani and Baitarani tidal creeks.',
    highlights: [
      'Dangamal Entry Gate Proximity',
      'Sky Walk & Canopy Walkways',
      'Jungle Trails & Watchtowers',
    ],
    bestTime: 'Morning 6:30 AM – 10:30 AM',
    image: exploreParkGateImg,
    imageAlt: 'Welcome to Bhitarkanika National Park entrance gate surrounded by greenery',
  },
  {
    id: 'bird-watching-kingfisher',
    tag: '200+ Avian Species',
    title: 'Bird Watching & Kingfishers',
    subtitle: 'Spot 8 kingfisher varieties, open-bill storks, darters & herons',
    description:
      'A haven for birdwatchers and wildlife photographers, Bhitarkanika shelters over 200 resident and winter migratory species. Cruise quietly past emerald creeks toward Bagagahana heronry as kingfishers dive across calm waters.',
    highlights: [
      'Bagagahana Bird Heronry',
      '8 Species of Kingfishers',
      'Oct – Mar Migratory Season',
    ],
    bestTime: 'Dawn Boat Safaris & Winter',
    image: exploreKingfisherImg,
    imageAlt: 'Kingfisher diving cleanly over calm emerald mangrove water in Bhitarkanika',
  },
  {
    id: 'saltwater-crocodiles',
    tag: 'Crocodile Habitat & Safari',
    title: 'Saltwater Crocodiles & Creek Safari',
    subtitle: 'Giant estuarine crocodiles basking beside tidal mangrove roots',
    description:
      'Home to a massive population of giant saltwater crocodiles and Dangamal’s famed breeding centre, Bhitarkanika rewards creek boat safaris with close-up sightings of crocodiles basking along mudflats, water monitors, and spotted deer.',
    highlights: [
      'Licensed Creek Boat Safaris',
      'Dangamal Crocodile Centre',
      'Mudflat Basking & Rare Gori',
    ],
    bestTime: 'Morning & Late Afternoon Cruises',
    image: exploreCrocodileImg,
    imageAlt: 'Giant saltwater crocodile basking on muddy mangrove bank beside stilt roots in Bhitarkanika',
  },
];

export const NEARBY_ATTRACTIONS = [
  {
    name: 'Dangamal Crocodile Farm & Museum',
    distance: '10 min walk / 1.2 km',
    description:
      'Home to the renowned saltwater crocodile conservation centre—where visitors can see giant estuarine crocodiles including rare white crocodiles like Gori.',
  },
  {
    name: 'Dangamal Safari Boat Jetty',
    distance: '5 min drive / 1.5 km',
    description:
      'Main embarkation point for forest-department licensed boat safaris through Bhitarkanika’s winding tidal creeks and watchtowers.',
  },
  {
    name: 'Bagagahana Bird Sanctuary',
    distance: '25 min boat ride',
    description:
      'Thriving avian heronry filled with painted storks, open-bill storks, egrets, herons, and eight species of kingfishers.',
  },
  {
    name: 'Habalikhati Beach & Kanika Ruins',
    distance: 'Excursion from Dangamal',
    description:
      'Pristine, tranquil coastal shoreline bordering the sanctuary alongside ancient temples and historic Kanika heritage sites.',
  },
];

export const FACILITIES_DATA = [
  {
    id: 'dining',
    iconName: 'UtensilsCrossed',
    title: 'SWAD A/C Family Restaurant',
    description:
      'On-site multi-cuisine & authentic Odia restaurant serving fresh river fish curry, crab specials, and home-style veg meals.',
  },
  {
    id: 'safari-desk',
    iconName: 'Compass',
    title: 'Travel Desk & Safari Guides',
    description:
      'Complete assistance for boat safaris, sanctuary entry tickets, local park guides, and taxi or car hire.',
  },
  {
    id: 'garden',
    iconName: 'Trees',
    title: 'Lawn, Garden & Boating Pond',
    description:
      'Manicured green lawn, children’s play zone, shaded gazebos, and tranquil boating pond inside the property.',
  },
  {
    id: 'bonfire',
    iconName: 'Flame',
    title: 'Evening Bonfire Arrangements',
    description:
      'Warm evening campfire gatherings in the courtyard lawn on request under clear coastal skies.',
  },
  {
    id: 'wifi',
    iconName: 'Wifi',
    title: 'Free Wi-Fi & Room Service',
    description:
      'Complimentary internet access in common areas, television, geysers for hot water, and attentive room service.',
  },
  {
    id: 'parking',
    iconName: 'Car',
    title: 'Free On-Site Car Parking',
    description:
      'Gated parking space for cars and tour vehicles along with station and airport transfer arrangements.',
  },
  {
    id: 'medical',
    iconName: 'Stethoscope',
    title: '24×7 Front Desk & Doctor-on-Call',
    description:
      'Round-the-clock hospitality desk, safe gated family premises, and doctor-on-call support for peace of mind.',
  },
  {
    id: 'transfers',
    iconName: 'MapPin',
    title: 'Airport & Station Transfers',
    description:
      'Pre-arranged cab pickups from Bhubaneswar Airport, Cuttack, Kendrapara, and Bhadrak Railway Station.',
  },
];

export const FACILITY_SPOTLIGHTS = [
  {
    id: 'spot-dining-hall',
    tag: 'Indoor A/C Dining',
    title: 'SWAD A/C Family Restaurant Hall',
    description:
      'Spacious, air-conditioned dining hall with comfortable wooden seating serving fresh Odia thalis, river fish curries, and family meals.',
    image: uploadedRestaurantInteriorImg,
  },
  {
    id: 'spot-courtyard-buffet',
    tag: 'Group & Outdoor Service',
    title: 'Courtyard Dining & Buffet Pavilion',
    description:
      'Covered outdoor serving counter and paved garden courtyard ideal for family tours, group lunches, and evening refreshments.',
    image: uploadedCourtyardBuffetImg,
  },
  {
    id: 'spot-evening-stay',
    tag: 'Evening Ambiance',
    title: 'Illuminated Homestay Frontage',
    description:
      'Welcoming night-lit lawns and AC guest wing right beside the sanctuary—peaceful, safe, and vibrant after sunset.',
    image: uploadedNightSignImg,
  },
];

export const BOOKING_PREVIEW = {
  image: uploadedNightSignImg,
  imageAlt: 'Evening view of Bhitarkanika Mangroves Home Stay illuminated frontage',
  caption: 'Bankual, Dangamal • Walk-In & Pre-Booked Stays Welcome',
};

export const GALLERY_DATA = [
  {
    id: 'g-1',
    title: 'Welcome Gate & Sanctuary Archway',
    category: 'Homestay',
    image: uploadedGateImg,
    span: 'wide',
  },
  {
    id: 'g-2',
    title: 'SWAD A/C Family Restaurant Exterior',
    category: 'Dining',
    image: uploadedSwadRestaurantImg,
    span: 'normal',
  },
  {
    id: 'g-3',
    title: 'SWAD A/C Family Dining Hall',
    category: 'Dining',
    image: uploadedRestaurantInteriorImg,
    span: 'normal',
  },
  {
    id: 'g-4',
    title: 'VIP Suite Lounge & Seating',
    category: 'Rooms',
    image: uploadedVipLoungeImg,
    span: 'normal',
  },
  {
    id: 'g-5',
    title: 'Clean AC Double Bedroom',
    category: 'Rooms',
    image: uploadedBedroomImg,
    span: 'normal',
  },
  {
    id: 'g-6',
    title: 'Forest-Green Guest Room Wing',
    category: 'Homestay',
    image: uploadedRoomsWingImg,
    span: 'normal',
  },
  {
    id: 'g-7',
    title: 'Courtyard & Outdoor Buffet Pavilion',
    category: 'Dining',
    image: uploadedCourtyardBuffetImg,
    span: 'normal',
  },
  {
    id: 'g-8',
    title: 'Golden Sunrise Over Mangrove Creeks',
    category: 'Nature & Wildlife',
    image: heroMangroveImg,
    span: 'wide',
  },
  {
    id: 'g-9',
    title: 'Traditional Creek Boat Safari',
    category: 'Nature & Wildlife',
    image: exploreSafariImg,
    span: 'normal',
  },
  {
    id: 'g-10',
    title: 'Estuarine Saltwater Crocodile',
    category: 'Nature & Wildlife',
    image: exploreWildlifeImg,
    span: 'normal',
  },
  {
    id: 'g-11',
    title: 'Lush Lawn & Family Play Garden',
    category: 'Garden',
    image: uploadedLawnPlayImg,
    span: 'normal',
  },
  {
    id: 'g-12',
    title: 'Courtyard Flora & Deer Corner',
    category: 'Garden',
    image: uploadedDeerGardenImg,
    span: 'normal',
  },
  {
    id: 'g-13',
    title: 'Homestay Courtyard & Lantern Veranda',
    category: 'Homestay',
    image: uploadedCourtyardWideImg,
    span: 'normal',
  },
  {
    id: 'g-14',
    title: 'Kids’ Play Zone & Gazebo Lawn',
    category: 'Garden',
    image: uploadedPlayGazeboImg,
    span: 'normal',
  },
  {
    id: 'g-15',
    title: 'Evening Garden Sit-Out & Gazebo',
    category: 'Evenings',
    image: uploadedEveningGazeboImg,
    span: 'wide',
  },
  {
    id: 'g-16',
    title: 'Illuminated Bhitarkanika Night Frontage',
    category: 'Evenings',
    image: uploadedNightSignImg,
    span: 'normal',
  },
  {
    id: 'g-17',
    title: 'Manicured Lawn & Palm Canopy',
    category: 'Garden',
    image: uploadedManicuredLawnImg,
    span: 'normal',
  },
  {
    id: 'g-18',
    title: 'Resort Entrance Steps & Courtyard',
    category: 'Homestay',
    image: uploadedStepsCourtyardImg,
    span: 'normal',
  },
  {
    id: 'g-19',
    title: 'Bagagahana Heronry & Kingfishers',
    category: 'Nature & Wildlife',
    image: galleryBirdsImg,
    span: 'normal',
  },
  {
    id: 'g-20',
    title: 'Authentic Odia Home-Cooked Thali',
    category: 'Dining',
    image: galleryCuisineImg,
    span: 'normal',
  },
  {
    id: 'g-21',
    title: 'Luxury VIP Suite Bedroom',
    category: 'Rooms',
    image: roomVipImg,
    span: 'normal',
  },
  {
    id: 'g-22',
    title: 'Modern AC Room Interior',
    category: 'Rooms',
    image: roomAcImg,
    span: 'normal',
  },
  {
    id: 'g-23',
    title: 'Cozy Eco Non-AC Room',
    category: 'Rooms',
    image: roomNonAcImg,
    span: 'normal',
  },
  {
    id: 'g-24',
    title: 'Twilight Over Bhitarkanika Estuary',
    category: 'Nature & Wildlife',
    image: gallerySunsetImg,
    span: 'wide',
  },
];
