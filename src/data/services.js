import { frames, photos } from '../lib/media';
import { routes } from './site';

/**
 * The six services listed on the existing Other Services page.
 * Descriptions restate facts from the existing site only (services are in the
 * building; restaurants and bars are at the terrace; panoramic elevator; etc.).
 */
export const services = [
  {
    id: 'rooftop-bar',
    title: 'Roof Top Bar',
    text: 'Drinks on the terrace, high above Molyko, a short ride in the panoramic elevator from your apartment.',
    image: photos.rooftopTerrace,
    alt: 'Rooftop bar terrace with palms, umbrellas and the Rovie Estates sign',
  },
  {
    id: 'swimming-pool',
    title: 'Swimming Pool',
    text: 'Cool off in the evening, without leaving the building.',
    image: frames.poolNight,
    alt: 'Swimming pool lit in violet at night',
  },
  {
    id: 'gym',
    title: 'Gym',
    text: 'A gym and fitness center to keep your routine going, whether you stay a week or a year.',
    image: frames.gym,
    alt: 'Entrance to the Rovie gym with its illuminated sign',
  },
  {
    id: 'beauty-and-spa',
    title: 'Beauty and Spa',
    text: 'Spa and beauty services inside the building, for time to unwind without going anywhere.',
    image: photos.spa,
    alt: 'Guests relaxing during a spa treatment',
  },
  {
    id: 'restaurant',
    title: 'Restaurant',
    text: 'Restaurants and bars at the terrace mean a good meal is never far from your door.',
    image: photos.restaurant,
    alt: 'Restaurant dining room with wooden tables and pendant lights',
  },
  {
    id: 'dry-cleaning',
    title: 'Dry Cleaning Services',
    text: 'Dry cleaning keeps your clothes ready for meetings, events and longer stays.',
    image: photos.dryCleaning,
    alt: 'Freshly dry-cleaned shirts on hangers',
  },
].map((s) => ({ ...s, to: `${routes.services}#${s.id}` }));
