import Image from 'next/image';
import Link from 'next/link';

export default function AboutPage() {
    return (
        <div className="bg-white">
            {/* Hero */}
            <section className="relative h-[60vh] flex items-center justify-center">
                <Image
                    src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80"
                    alt="About Belle Cosmetics"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="relative z-10 text-center text-white px-4">
                    <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4">Our Story</h1>
                    <p className="text-xl max-w-2xl mx-auto font-light">
                        Redefining luxury cosmetics through the lens of clean, conscious ingredients.
                    </p>
                </div>
            </section>

            {/* Philosophy */}
            <section className="py-20 md:py-32">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <span className="text-rose-500 font-medium tracking-widest uppercase text-sm mb-4 block">The Philosophy</span>
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-8 leading-tight">
                        We believe that what you put on your skin should be as clean as what you put in your body.
                    </h2>
                    <p className="text-lg text-gray-600 leading-relaxed mb-10">
                        Founded in 2026, Belle emerged from a simple realization: the beauty industry forced consumers
                        to choose between effective luxury cosmetics and clean formulas. We refused that compromise.
                        Every product we create undergoes rigorous testing for performance while maintaining our strict
                        "No-List" of over 2,000 questionable ingredients.
                    </p>
                    <Image
                        src="https://images.unsplash.com/photo-1615397323626-6ec19b4b0e50?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                        alt="Product texture"
                        width={800}
                        height={500}
                        className="w-full rounded-2xl mt-12"
                    />
                </div>
            </section>

            {/* Values */}
            <section className="bg-nude-50 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-center text-gray-900 mb-16">Our Core Values</h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl">🌱</div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">100% Clean</h3>
                            <p className="text-gray-600">Formulated without parabens, sulfates, phthalates, synthetic fragrances, or over 2,000 other ingredients we consider compromised.</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl">🐰</div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Cruelty Free</h3>
                            <p className="text-gray-600">We love animals. We never test on them, nor do we pay others to test on our behalf. PETA and Leaping Bunny certified.</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl">♻️</div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Sustainable</h3>
                            <p className="text-gray-600">Our packaging uses post-consumer recycled materials and glass wherever possible. We offset 100% of our carbon emissions.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 text-center">
                <div className="max-w-2xl mx-auto px-4">
                    <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">Experience the Difference</h2>
                    <p className="text-lg text-gray-600 mb-8">Ready to transform your beauty routine?</p>
                    <Link href="/products" className="btn-primary py-4 px-8 text-lg">
                        Shop the Collection
                    </Link>
                </div>
            </section>
        </div>
    );
}
