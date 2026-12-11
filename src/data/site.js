/**
 * Single source of truth for Rovie Estates business information.
 *
 * Every fact here comes from the live website (rovieestates.com, captured
 * December 2026). Do not add facilities, prices or contact details that the
 * business has not confirmed.
 */

export const SITE_URL = 'https://www.rovieestates.com';

export const business = {
  name: 'Rovie Estates',
  shortDescription:
    'ROVIE ESTATES is a hotel in Buea, Cameroon, offering bedroom and studio-type apartments for those wanting a short or long-term stay.',
  address: {
    street: '5050 Rovie Street',
    landmark: 'Behind Police Molyko',
    locality: 'Buea',
    region: 'SW Cameroon',
    regionFull: 'South-West Region',
    country: 'Cameroon',
    countryCode: 'CM',
  },
  phone: { display: '+237 677 13 63 30', href: 'tel:+237677136330' },
  email: { display: 'changmonjah@yahoo.fr', href: 'mailto:changmonjah@yahoo.fr' },
  geo: { lat: 4.1586428, lng: 9.2747332 },
  /** The exact map embed used on the existing "Our Location" page. */
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3979.31345624171!2d9.274733215206412!3d4.1586428472758925!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2s6FPF575G%2BFQ3!5e0!3m2!1sen!2sph!4v1677669507050!5m2!1sen!2sph',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=4.1586428,9.2747332',
  /**
   * Existing footer social links. NOTE: on the live site these point at the
   * Facebook and Twitter home pages, not at Rovie Estates profiles. Replace
   * with the real profile URLs when available.
   */
  social: [
    { label: 'Facebook', href: 'https://www.facebook.com/' },
    { label: 'Twitter', href: 'https://www.twitter.com/' },
  ],
};

/** Separate property — keep its identity distinct from the Buea estate. */
export const rovieHotel = {
  name: 'Rovie Hotel',
  area: 'Ndogpassi Village, Douala, Cameroon',
  nearby: 'near Douala Airport',
  phone: { display: '+237 650 30 12 10', href: 'tel:+237650301210' },
  path: '/hotel-rovie-hotel-ndogpassi-near-douala-airport',
  areaMapUrl: 'https://www.google.com/maps/search/?api=1&query=Ndogpassi%2C+Douala%2C+Cameroon',
};

/** Existing URL structure is preserved so old links and search results keep working. */
export const routes = {
  home: '/',
  about: '/hotel-about-us',
  rooms: '/hotel-rooms',
  amenities: '/hotel-amenities',
  services: '/hotel-other-services',
  offers: '/hotel-offers',
  careers: '/hotel-careers',
  contact: '/hotel-contact-us',
  location: '/hotel-our-location',
  rovieHotel: rovieHotel.path,
  privacy: '/privacy-policy',
};

export const primaryNav = [
  { label: 'Rooms', to: routes.rooms },
  { label: 'Amenities', to: routes.amenities },
  { label: 'Services', to: routes.services },
  { label: 'Offers', to: routes.offers },
  { label: 'About', to: routes.about },
];

/** Desktop "More" dropdown (the live site grouped Rovie Hotel under "Others"). */
export const moreNav = [
  { label: 'Careers', description: 'Join our team in Buea', to: routes.careers },
  { label: 'Our location', description: 'Map and directions to Molyko', to: routes.location },
];

export const fullNav = [
  { label: 'Home', to: routes.home },
  { label: 'About us', to: routes.about },
  { label: 'Rooms', to: routes.rooms },
  { label: 'Amenities', to: routes.amenities },
  { label: 'Other services', to: routes.services },
  { label: 'Offers', to: routes.offers },
  { label: 'Careers', to: routes.careers },
  { label: 'Contact us', to: routes.contact },
];

export const content = {
  home: {
    heroTitle: 'Modern living for the most sophisticated residents',
    heroLead:
      'Boasting world-class amenities, we can guarantee our clients a satisfying experience as they reside in the heart of Buea-Cameroon.',
    introTitle: 'Introducing Rovie Estates',
    intro: [
      'Indulge yourself in the beauty of high-class living as you reside in our fully-furnished apartment units. Whether you plan to stay briefly or over an extended period, our accommodating and experienced staff will do what it takes to help make your stay with us one for the books.',
      'With accessible amenities that capture the convenience and comfort of modern living, ROVIE ESTATES becomes your ideal home in Buea, Cameroon. Our welcoming doors remain open for you!',
    ],
    amenitiesEyebrow: 'What we do',
    amenitiesTitle: 'Amenities we offer',
    amenitiesLead: 'A better residential experience awaits you and your loved ones at our condotel units!',
    doualaNote: 'We also offer residential services in the Rovie Hotel, Ndogpassi Village, Douala, Cameroon.',
  },
  mission:
    'To provide quality and professional services to our guests in a comfortable environment with staff members providing exceptional customer service experience.',
  vision:
    'To become a renowned hotel in Cameroon that people associate with modern, high-quality living with world-class amenities that bring out your comfort and satisfaction.',
  about: {
    tagline: 'Our doors welcome you as we become your new home in Buea, Cameroon.',
    story: [
      'When visiting Buea, Cameroon, ROVIE ESTATES should be at the top of your list if you seek a residential space that captures the sophistication of modern interiors with the familiarity of a home-like environment. With various establishments and amenities in the building, our residents don’t have to walk far to get what they need.',
      'Whether you plan to stay with us shortly or for a long while, our hospitable and reliable staff will do their best to make your experience with us memorable enough to last a lifetime. Once you’ve resided in one of our units, there will always be something that will keep you wanting to return to us. That’s why ROVIE ESTATES is the place to stay whenever you visit Cameroon!',
    ],
    owner:
      'Our owner is an experienced entrepreneur with over 15 years of business experience managing a range of businesses (both local and international). With those years of experience, our owner knows how to satisfy clients by offering exemplary customer service and top-standard amenities.',
  },
  rooms: {
    tagline: 'Choose a room that caters to your specifications and preference',
    intro:
      'From studio-type units to bedroom apartments, ROVIE ESTATES will always strive to place our clients in a residential space that best suits their needs and liking. With a vast selection of available rooms, we are confident that we have the rooms you seek.',
    categories: [
      { count: 26, label: 'Apartment-type rooms' },
      { count: 12, label: 'Two-bedroom apartments' },
      { count: 14, label: 'Studio-type apartments' },
      { count: 3, label: 'Single bedrooms' },
    ],
  },
  amenities: {
    tagline: 'Defining sophisticated living with our state-of-the-art amenities',
    intro:
      'A life of satisfaction awaits you at our doors, as ROVIE ESTATES offers some of the best amenities a condotel in Cameroon can offer. Integrating the latest mode of technology, we equip our rooms with high-tech appliances and other devices that promote your convenience, safety, and entertainment.',
    furnishing:
      'All our apartments and rooms are fully furnished with an interior design that exudes luxury and coziness. Our rooms mostly have a TV, AC unit, refrigerator, microwave, diner set furniture, and an extravagant living room set.',
    inRoom: ['TV', 'AC unit', 'Refrigerator', 'Microwave', 'Diner set furniture', 'Living room set'],
    other: [
      'WiFi on site',
      'Swimming pool',
      'Gym and fitness center',
      'Rooftop bar and restaurant',
      'Security-monitoring camera system',
      'Police posts (opposite the building)',
      'Private security guard',
      'Telephone access control system',
      'Panoramic elevator',
      'Spa',
    ],
    furnishedTitle: 'Furnished Apartments for a Comfortable Stay',
    furnishedText:
      'Our units exude a home-like environment with appliances and furniture that help you experience convenient living.',
    terraceTitle: 'Restaurants and Bars at the Terrace with a Fitness Center',
    terraceText:
      'Our residents can easily access services from different establishments in the building, making their needs within their reach.',
  },
  offers: {
    tagline: 'Reside in our available rooms without worrying about your budget.',
    intro:
      'Are you visiting Cameroon on a strict budget? Don’t let your financial worries hinder you from staying at one of the best places to stay in the country. ROVIE ESTATES promises to be transparent with our clients. That’s why we’ve listed our regular offers for available rooms and studio-type units. We hope this helps create an accurate budget for your travels.',
  },
  careers: {
    intro:
      'Apart from offering state-of-the-art amenities, people know ROVIE ESTATES for its exemplary customer service. If you want to become the latest addition to our esteemed staff, we encourage you to send us a career application online.',
  },
  contact: {
    intro:
      'Do you have questions about our amenities or room availability? We are all ears! So please don’t hesitate to send your message on the form provided to let us know how we can serve you today.',
  },
  location: {
    intro: 'If you would like to visit us, here is a map of our location.',
  },
  bookCta: {
    title: 'Book a room today',
    text:
      'If our available rooms pique your interest, you can contact our staff so we can secure your booking at your preferred date and time. We hope you’ll enjoy your stay with us!',
  },
  footerNote:
    'We’ll support you in ways we can to help make your stay in Cameroon a stress-free experience. Communicate with us today!',
};
