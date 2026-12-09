import { MetadataRoute } from 'next';
import { COLORS } from '@/utils/constants';
import { getAllCities } from '@/utils/businessUtils';

export default function manifest(): MetadataRoute.Manifest {
  const [firstCity] = getAllCities();
  return {
    name: 'Woman-Owned Business Directory',
    short_name: 'Woman-Owned',
    description: 'Discover and support amazing women-owned businesses in your community. Connect with female entrepreneurs and find unique local services.',
    start_url: '/',
    display: 'standalone',
    background_color: COLORS.NEUTRAL.WHITE,
    theme_color: COLORS.PRIMARY,
    orientation: 'portrait-primary',
    scope: '/',
    lang: 'en-US',
    categories: ['business', 'directory', 'local', 'women', 'entrepreneurs'],
    icons: [
      {
        src: '/apple-icon',
        sizes: '180x180',
        type: 'image/png'
      }
    ],
    shortcuts: [
      {
        name: 'Browse Directory',
        short_name: 'Directory',
        description: 'Browse all women-owned businesses',
        url: '/directory'
      },
      {
        name: 'Submit Business',
        short_name: 'Submit',
        description: 'Submit your women-owned business',
        url: '/submit'
      },
      {
        name: `${firstCity.name} Businesses`,
        short_name: firstCity.name,
        description: `View businesses in ${firstCity.name}, ${firstCity.state}`,
        url: `/directory/${firstCity.slug}`
      }
    ]
  };
}