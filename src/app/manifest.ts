import { MetadataRoute } from 'next';
 
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'AgroElite – Аграрные удобрения и товары для сельского хозяйства',
    short_name: 'AgroElite',
    description: 'Инновационные решения для фермеров Казахстана',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#22c55e',
    icons: [
      {
        src: '/favicon.ico',
        sizes: '48x48 72x72 96x96 128x128 256x256',
        type: 'image/x-icon',
      },
    ],
  }
}
