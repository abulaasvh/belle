import Link from 'next/link';
import Image from 'next/image';
import ProductCard from '@/components/product/ProductCard';
import { ArrowRight, Star, Shield, Leaf, Truck } from 'lucide-react';
import type { ProductType } from '@/types';

// Mock data for initial styling (would come from DB/API in production)
const featuredProducts: ProductType[] = [
  {
    id: '1',
    name: 'Luminesce Radiance Serum',
    slug: 'luminesce-radiance-serum',
    description: 'A powerful brightening serum.',
    price: 85,
    images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    categoryId: 'c1',
    brand: 'Belle Skin',
    stock: 50,
    featured: true,
    isNew: true,
    rating: 4.8,
    reviewCount: 124,
    tags: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Velvet Matte Lipstick',
    slug: 'velvet-matte-lipstick',
    description: 'Long-lasting matte finish.',
    price: 32,
    images: ['https://images.unsplash.com/photo-1586495777744-4413f21062fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    categoryId: 'c2',
    brand: 'Belle Color',
    stock: 100,
    featured: true,
    isNew: false,
    rating: 4.5,
    reviewCount: 89,
    tags: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '3',
    name: 'Hydrating Rose Mist',
    slug: 'hydrating-rose-mist',
    description: 'Refreshing facial mist.',
    price: 45,
    comparePrice: 55,
    images: ['https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    categoryId: 'c1',
    brand: 'Belle Skin',
    stock: 20,
    featured: true,
    isNew: false,
    rating: 4.9,
    reviewCount: 215,
    tags: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '4',
    name: 'Golden Hour Bronzer',
    slug: 'golden-hour-bronzer',
    description: 'Sun-kissed glow.',
    price: 48,
    images: ['https://images.unsplash.com/photo-1596462502278-27bf85033e5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    categoryId: 'c2',
    brand: 'Belle Color',
    stock: 0,
    featured: true,
    isNew: false,
    rating: 4.7,
    reviewCount: 156,
    tags: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

const categories = [
  { name: 'Skincare', image: 'https://images.unsplash.com/photo-1615397323626-6ec19b4b0e50?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', slug: 'skincare' },
  { name: 'Makeup', image: 'https://images.unsplash.com/photo-1596462502278-27bf85033e5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', slug: 'makeup' },
  { name: 'Fragrance', image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', slug: 'fragrance' },
  { name: 'Body Care', image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', slug: 'body-care' },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1599839619722-39751411ea63?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80"
            alt="Hero background"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-white/20 backdrop-blur-[2px]"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-nude-50/90 via-nude-50/50 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-xl animate-fade-in">
            <span className="inline-block py-1 px-3 rounded-full bg-rose-100 text-rose-700 text-sm font-medium mb-6">
              New Collection 2026
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-gray-900 leading-tight tracking-tight mb-6">
              Discover Your <br />
              <span className="text-rose-500 italic">Natural Glow</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-lg leading-relaxed">
              Clean, luxurious cosmetics formulated with potent botanical extracts to reveal your most radiant skin yet.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/products"
                className="btn-primary lg:px-8 lg:py-4 text-base"
              >
                Shop Collection
              </Link>
              <Link
                href="/about"
                className="btn-secondary lg:px-8 lg:py-4 text-base"
              >
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Banner */}
      <section className="border-b border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            <div className="flex flex-col items-center text-center p-4">
              <div className="w-12 h-12 bg-nude-50 rounded-full flex items-center justify-center mb-4 text-nude-500">
                <Leaf className="w-6 h-6" />
              </div>
              <h3 className="font-medium text-gray-900 mb-1">Clean Ingredients</h3>
              <p className="text-sm text-gray-500">100% natural, cruelty-free</p>
            </div>
            <div className="flex flex-col items-center text-center p-4">
              <div className="w-12 h-12 bg-rose-50 rounded-full flex items-center justify-center mb-4 text-rose-500">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="font-medium text-gray-900 mb-1">Free Shipping</h3>
              <p className="text-sm text-gray-500">On all orders over $75</p>
            </div>
            <div className="flex flex-col items-center text-center p-4">
              <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center mb-4 text-emerald-500">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="font-medium text-gray-900 mb-1">Secure Checkout</h3>
              <p className="text-sm text-gray-500">Protected by Stripe</p>
            </div>
            <div className="flex flex-col items-center text-center p-4">
              <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center mb-4 text-amber-500">
                <Star className="w-6 h-6" />
              </div>
              <h3 className="font-medium text-gray-900 mb-1">Premium Quality</h3>
              <p className="text-sm text-gray-500">Loved by 10,000+ customers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10 md:mb-16">
            <div>
              <h2 className="section-title">Trending Now</h2>
              <p className="section-subtitle">Discover our most loved formulas of the season.</p>
            </div>
            <Link
              href="/products?featured=true"
              className="hidden sm:flex items-center text-sm font-medium text-rose-500 hover:text-rose-600 transition-colors group"
            >
              View all
              <ArrowRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link href="/products" className="btn-outline w-full">
              View all
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Content Block */}
      <section className="py-20 bg-nude-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Shop by Category</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/products?category=${category.slug}`}
                className="group relative h-[360px] rounded-2xl overflow-hidden block"
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-80 transition-opacity group-hover:opacity-90"></div>
                <div className="absolute bottom-0 inset-x-0 p-6 flex flex-col items-center">
                  <h3 className="text-2xl font-serif text-white mb-2 transform transition-transform group-hover:-translate-y-2">
                    {category.name}
                  </h3>
                  <span className="text-sm border-b border-white text-white opacity-0 transform translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    Explore Now
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Video / Visual Banner */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80"
          alt="Brand lifestyle"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 text-center px-4 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">
            Beauty That Empowers
          </h2>
          <p className="text-lg text-white/90 mb-8 leading-relaxed">
            Every product is crafted with intention to highlight your natural features,
            never to mask them. Embrace your authenticity.
          </p>
          <Link href="/about" className="btn-primary bg-white text-gray-900 border-none hover:bg-white/90 shadow-lg px-8 py-4">
            Read Our Manifesto
          </Link>
        </div>
      </section>
    </div>
  );
}
