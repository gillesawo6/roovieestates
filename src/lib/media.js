/**
 * Every photograph used on the site, imported once.
 * `?pic` produces responsive AVIF / WebP / JPEG sources (see vite.config.js).
 * Plain `?url`-style imports (posters) give a single optimised file.
 */

// ---- Brand ----
export { default as logoTransparent } from '../assets/brand/logo-main-transparent.png';
export { default as emblem } from '../assets/brand/emblem.png';

// ---- Property photography (from the existing site) ----
import exterior from '../assets/photos/exterior.jpeg?pic';
import livingRoom from '../assets/photos/living-room.jpeg?pic';
import kitchenLounge from '../assets/photos/kitchen-lounge.jpeg?pic';
import rooftopTerrace from '../assets/photos/rooftop-terrace.jpeg?pic';
import livingDining from '../assets/photos/living-dining.jpeg?pic';

// ---- Amenities gallery (existing site, Amenities page) ----
import loungeBlueSofa from '../assets/gallery/lounge-blue-sofa.jpg?pic';
import floralVase from '../assets/gallery/floral-vase.jpg?pic';
import tuftedArmchairs from '../assets/gallery/tufted-armchairs.jpg?pic';
import loungeMarbleFloor from '../assets/gallery/lounge-marble-floor.jpg?pic';
import panoramicElevator from '../assets/gallery/panoramic-elevator.jpg?pic';
import goldSofaLounge from '../assets/gallery/gold-sofa-lounge.jpg?pic';
import diningRoom from '../assets/gallery/dining-room.jpg?pic';
import livingDiningSuite from '../assets/gallery/living-dining-suite.jpg?pic';
import bathroomVanity from '../assets/gallery/bathroom-vanity.jpg?pic';
import showerBath from '../assets/gallery/shower-bath.jpg?pic';
import jacuzziBath from '../assets/gallery/jacuzzi-bath.jpg?pic';
import marbleVanity from '../assets/gallery/marble-vanity.jpg?pic';
import kitchen from '../assets/gallery/kitchen.jpg?pic';
import darkLounge from '../assets/gallery/dark-lounge.jpg?pic';
import chandelierLounge from '../assets/gallery/chandelier-lounge.jpg?pic';

// ---- Services (existing site, Other Services / About pages) ----
// NOTE: spa, gym, restaurant and dry-cleaning are small (400px) images that
// appear to be stock photography on the existing site. Replace with real
// Rovie Estates photographs when available.
import spa from '../assets/services/spa.jpeg?pic';
import gymStock from '../assets/services/gym.jpeg?pic';
import pool from '../assets/services/pool.jpg?pic';
import restaurant from '../assets/services/restaurant.jpeg?pic';
import dryCleaning from '../assets/services/dry-cleaning.jpeg?pic';
import team from '../assets/services/team.jpg?pic';

// ---- Stills taken from the property video (640×368) ----
import frameAerial from '../assets/video-frames/frame-aerial.jpg?pic';
import frameNight from '../assets/video-frames/frame-night.jpg?pic';
import frameFacade from '../assets/video-frames/frame-facade.jpg?pic';
import frameCorridor from '../assets/video-frames/frame-corridor.jpg?pic';
import frameGym from '../assets/video-frames/frame-gym-entrance.jpg?pic';
import frameLiving from '../assets/video-frames/frame-living.jpg?pic';
import frameBedroom from '../assets/video-frames/frame-bedroom.jpg?pic';
import frameBedroomGrey from '../assets/video-frames/frame-bedroom-grey.jpg?pic';
import frameKitchen from '../assets/video-frames/frame-kitchen.jpg?pic';
import frameJacuzzi from '../assets/video-frames/frame-jacuzzi.jpg?pic';
import framePoolNight from '../assets/video-frames/frame-pool-night.jpg?pic';

// ---- Video posters (single files) ----
import heroPoster from '../assets/photos/exterior.jpeg?w=1600&format=webp&quality=70';
import storyPoster from '../assets/video-frames/frame-corridor.jpg?format=webp&quality=78';
import servicesPoster from '../assets/video-frames/frame-pool-night.jpg?format=webp&quality=78';

export const photos = {
  exterior,
  livingRoom,
  kitchenLounge,
  rooftopTerrace,
  livingDining,
  loungeBlueSofa,
  floralVase,
  tuftedArmchairs,
  loungeMarbleFloor,
  panoramicElevator,
  goldSofaLounge,
  diningRoom,
  livingDiningSuite,
  bathroomVanity,
  showerBath,
  jacuzziBath,
  marbleVanity,
  kitchen,
  darkLounge,
  chandelierLounge,
  spa,
  gymStock,
  pool,
  restaurant,
  dryCleaning,
  team,
};

export const frames = {
  aerial: frameAerial,
  night: frameNight,
  facade: frameFacade,
  corridor: frameCorridor,
  gym: frameGym,
  living: frameLiving,
  bedroom: frameBedroom,
  bedroomGrey: frameBedroomGrey,
  kitchen: frameKitchen,
  jacuzzi: frameJacuzzi,
  poolNight: framePoolNight,
};

export const posters = { hero: heroPoster, story: storyPoster, services: servicesPoster };

/**
 * Property video. `src/data/video.json` is rewritten by `npm run media:video`
 * once optimised encodes exist; until then every role uses the original file.
 */
export { default as video } from '../data/video.json';

/** The 15-photo gallery from the existing Amenities page, in its original order. */
export const amenitiesGallery = [
  { src: livingDiningSuite, alt: 'Living and dining suite with silver tufted furniture and a round marble table' },
  { src: loungeBlueSofa, alt: 'Living room with a navy sofa, orange accent chairs and a marble floor' },
  { src: chandelierLounge, alt: 'Lounge with a crystal chandelier, navy armchairs and a framed painting' },
  { src: floralVase, alt: 'Tall painted vase with flowers beside teal curtains' },
  { src: tuftedArmchairs, alt: 'Pair of tufted silver armchairs in a living room with ambient ceiling light' },
  { src: loungeMarbleFloor, alt: 'Bright lounge with a marble floor, TV console and dining table' },
  { src: panoramicElevator, alt: 'Atrium of the building with the panoramic elevator shaft and wrought-iron balconies' },
  { src: goldSofaLounge, alt: 'Lounge with gold-framed cream sofas, a carved coffee table and a TV wall' },
  { src: diningRoom, alt: 'Dining room with a round table, upholstered chairs and a display cabinet' },
  { src: bathroomVanity, alt: 'Marble-tiled bathroom with an illuminated mirror and white vanity' },
  { src: showerBath, alt: 'Glass shower enclosure in a marble-tiled bathroom' },
  { src: jacuzziBath, alt: 'Corner jacuzzi bathtub beneath a decorative window grille' },
  { src: marbleVanity, alt: 'White vanity with gold tap and illuminated mirror' },
  { src: kitchen, alt: 'Fitted kitchen with white cabinets, gas cooker and decorative window grille' },
  { src: darkLounge, alt: 'Lounge with a dark sofa set, TV and circular wall art' },
];
