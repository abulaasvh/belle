import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ToastProvider from '@/components/ui/ToastProvider';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: 'Belle Cosmetics | Premium Beauty & Skincare',
  description:
    'Discover our collection of premium cosmetics, skincare, and beauty products. Clean ingredients, luxurious textures, stunning results.',
  openGraph: {
    title: 'Belle Cosmetics',
    description: 'Premium Beauty & Skincare Products',
    url: 'https://bellecosmetics.example.com',
    siteName: 'Belle Cosmetics',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Belle Cosmetics',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  themeColor: '#ffffff',
  manifest: '/manifest.json',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      <body className="flex flex-col min-h-screen bg-white text-gray-900 font-sans antialiased selection:bg-rose-100 selection:text-gray-900">
        <ToastProvider />
        <Header />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
