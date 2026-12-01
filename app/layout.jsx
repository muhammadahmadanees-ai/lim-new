import './globals.css';
import JsonLdSchema from '../src/components/JsonLdSchema';
import { BASE_URL, DEFAULT_OG_IMAGE, DEFAULT_OG_IMAGE_ALT, SITE_NAME } from '../src/lib/seo';

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#111111',
};

export const metadata = {
  metadataBase: new URL(BASE_URL),

  title: {
    default: 'Premium Terrazzo Tiles & Terrazzo Chips | LIM Factory',
    template: '%s | LIM Factory',
  },
  description:
    'Explore premium terrazzo tiles and terrazzo chips by LIM Factory, originated in Mustafabad, Lahore, Pakistan. Browse collections, request samples, and create timeless architectural surfaces.',
  authors: [{ name: SITE_NAME, url: BASE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,

  alternates: {
    canonical: `${BASE_URL}/`,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  openGraph: {
    type: 'website',
    url: `${BASE_URL}/`,
    siteName: SITE_NAME,
    title: 'Premium Terrazzo Tiles & Terrazzo Chips | LIM Factory',
    description:
      'Explore premium terrazzo tiles and terrazzo chips by LIM Factory. Handcrafted from 100% recycled marble in Mustafabad, Lahore, Pakistan.',
    locale: 'en_PK',
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: DEFAULT_OG_IMAGE_ALT,
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Premium Terrazzo Tiles & Terrazzo Chips | LIM Factory',
    description:
      'Explore premium terrazzo tiles and terrazzo chips by LIM Factory in Pakistan. Browse collections and request samples.',
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        alt: DEFAULT_OG_IMAGE_ALT,
      },
    ],
  },

  category: 'Building Materials & Architectural Surfaces',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/tiles_cover.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
        <link href="https://fonts.cdnfonts.com/css/blanka" rel="stylesheet" />

        {/* Server-rendered JSON-LD structured data for search engines */}
        <JsonLdSchema />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
