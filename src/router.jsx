import { createBrowserRouter } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { routes } from './data/site';
import Home from './pages/Home';

/** Inner pages are code-split; the router loads each chunk before navigating. */
const page = (loader) => async () => ({ Component: (await loader()).default });

export const router = createBrowserRouter([
  {
    element: <Layout />,
    hydrateFallbackElement: null,
    children: [
      { path: routes.home, element: <Home /> },
      { path: routes.about, lazy: page(() => import('./pages/About')) },
      { path: routes.rooms, lazy: page(() => import('./pages/Rooms')) },
      { path: routes.amenities, lazy: page(() => import('./pages/Amenities')) },
      { path: routes.services, lazy: page(() => import('./pages/OtherServices')) },
      { path: routes.offers, lazy: page(() => import('./pages/Offers')) },
      { path: routes.careers, lazy: page(() => import('./pages/Careers')) },
      { path: routes.contact, lazy: page(() => import('./pages/Contact')) },
      { path: routes.location, lazy: page(() => import('./pages/Location')) },
      { path: routes.rovieHotel, lazy: page(() => import('./pages/RovieHotel')) },
      { path: routes.privacy, lazy: page(() => import('./pages/PrivacyPolicy')) },
      { path: '*', lazy: page(() => import('./pages/NotFound')) },
    ],
  },
]);
