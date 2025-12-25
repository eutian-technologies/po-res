import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

const Home = () => {
    return (
        <>
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550966871-3ed3c47e7488?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')] bg-cover bg-center">
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-charcoal-900/60 to-transparent"></div>
                    <div className="absolute inset-0 bg-black/40"></div>
                </div>

                <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
                    <span className="block text-accent uppercase tracking-[0.3em] mb-4 animate-fade-in text-sm md:text-base">Experience Luxury Dining</span>
                    <h1 className="text-4xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-8 leading-tight animate-slide-up">
                        Taste the <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Extraordinary</span>
                    </h1>
                    <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light">
                        A culinary journey where tradition meets innovation in the heart of the city.
                    </p>
                    <div className="flex flex-col md:flex-row gap-4 justify-center">
                        <Link to="/menu" className="btn-primary">View Menu</Link>
                        <Link to="/about" className="px-8 py-3 border border-white/20 text-white rounded-full hover:bg-white/10 transition-all font-semibold">Our Story</Link>
                    </div>
                </div>

                <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
                    <ChevronDown className="text-white/50 w-8 h-8" />
                </div>
            </section>

            {/* Signature Experience Section */}
            <section className="bg-charcoal-900 py-12 md:py-24">
                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-3 gap-12 text-center">
                        <div className="p-8 border border-white/5 rounded-lg hover:border-primary/30 transition-all group">
                            <div className="mb-6 inline-block p-4 rounded-full bg-white/5 group-hover:bg-primary/20 transition-colors">
                                <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>
                            </div>
                            <h3 className="text-2xl font-serif text-white mb-4">Curated Ambiance</h3>
                            <p className="text-gray-400">Designed by world-class architects, our space creates an intimate yet grand atmosphere perfect for any occasion.</p>
                        </div>
                        <div className="p-8 border border-white/5 rounded-lg hover:border-primary/30 transition-all group">
                            <div className="mb-6 inline-block p-4 rounded-full bg-white/5 group-hover:bg-primary/20 transition-colors">
                                <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18zm-3-9v-2a2 2 0 00-2-2H8a2 2 0 00-2 2v2h12z" /></svg>
                            </div>
                            <h3 className="text-2xl font-serif text-white mb-4">Masterful Cuisine</h3>
                            <p className="text-gray-400">Our recipes are a guarded secret, refined over generations and executed with modern precision.</p>
                        </div>
                        <div className="p-8 border border-white/5 rounded-lg hover:border-primary/30 transition-all group">
                            <div className="mb-6 inline-block p-4 rounded-full bg-white/5 group-hover:bg-primary/20 transition-colors">
                                <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            </div>
                            <h3 className="text-2xl font-serif text-white mb-4">Impeccable Service</h3>
                            <p className="text-gray-400">We anticipate your needs before you do. Our service is not just about serving food, but creating a memory.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Chef's Welcome */}
            <section className="py-12 md:py-24 bg-black relative">
                <div className="absolute inset-0 bg-primary/5"></div>
                <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-16">
                    <div className="md:w-1/2">
                        <img
                            src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
                            alt="Chef preparing food"
                            className="rounded-lg shadow-2xl"
                        />
                    </div>
                    <div className="md:w-1/2">
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">A Note from the Kitchen</h2>
                        <p className="text-gray-300 text-lg leading-relaxed mb-6 italic">
                            "For me, cooking is about honesty. It's about respecting the ingredients and letting them speak for themselves. Every dish at Punjab Chilli Kebab is a reflection of my journey, my heritage, and my passion for excellence."
                        </p>
                        <div>
                            <p className="text-primary text-xl font-serif">Marco Pierre</p>
                            <p className="text-gray-500 uppercase tracking-widest text-sm">Executive Chef</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Awards */}
            <section className="py-20 bg-charcoal-900 border-t border-white/5">
                <div className="container mx-auto px-6 text-center">
                    <h4 className="text-white font-serif text-2xl mb-10">Recognized By</h4>
                    <div className="flex flex-wrap justify-center items-center gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                        <span className="text-3xl font-serif text-white">MICHELIN <span className="text-primary text-sm block tracking-widest mt-1">2 STARS</span></span>
                        <span className="text-3xl font-serif text-white">James Beard <span className="text-primary text-sm block tracking-widest mt-1">WINNER</span></span>
                        <span className="text-3xl font-serif text-white">Forbes <span className="text-primary text-sm block tracking-widest mt-1">5 DIAMOND</span></span>
                        <span className="text-3xl font-serif text-white">The NY Times <span className="text-primary text-sm block tracking-widest mt-1">CRITIC'S PICK</span></span>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;
