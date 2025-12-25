import React from 'react';

const About = () => {
    return (
        <section className="bg-charcoal-900 pt-24 md:pt-32 min-h-screen">
            <div className="container mx-auto px-6 mb-12 md:mb-24">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div className="relative">
                        <div className="absolute -inset-4 border-2 border-primary/20 rounded-none z-0"></div>
                        <img
                            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                            alt="Chef plating dish"
                            className="relative z-10 w-full h-[500px] object-cover grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl"
                        />
                    </div>
                    <div>
                        <span className="text-primary tracking-widest uppercase text-sm font-semibold">Our Story</span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mt-4 mb-6">Culinary Excellence <br /> Since 2010</h2>
                        <p className="text-gray-400 mb-6 leading-relaxed">
                            At Punjab Chilli Kebab, we believe that food is an art form. Our executive chef brings a fusion of modern techniques and classic flavors, sourcing only the finest ingredients from local producers and global markets.
                        </p>
                        <p className="text-gray-400 mb-8 leading-relaxed">
                            Every dish tells a story, crafted with passion and precision to deliver an unforgettable dining experience that stimulates all the senses.
                        </p>
                        <div className="flex items-center space-x-4">
                            <img src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80" alt="Chef Signature" className="w-16 h-16 object-cover rounded-full border-2 border-primary" />
                            <div>
                                <p className="text-white font-serif text-lg">Marco Pierre</p>
                                <p className="text-accent text-sm">Executive Chef</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Philosophy Section */}
            <div className="bg-black py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5"></div>
                <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
                    <span className="text-primary tracking-widest uppercase text-sm font-semibold mb-4 block">Our Philosophy</span>
                    <h3 className="text-3xl md:text-4xl font-serif text-white mb-8">Sustainable Luxury</h3>
                    <p className="text-gray-400 text-lg leading-relaxed">
                        We are committed to sustainability without compromising on quality. We work closely with local farmers and artisans to ensure that every ingredient we serve is ethically sourced and of the highest caliber. Our goal is to create a dining experience that is not only delicious but also responsible.
                    </p>
                </div>
            </div>

            {/* Team Section */}
            <div className="py-24">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-serif text-white mb-4">Meet the Team</h2>
                        <p className="text-gray-400">The masters behind the magic.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-charcoal-800 p-6 text-center border border-white/5 hover:border-primary/30 transition-all group">
                            <div className="mb-6 overflow-hidden rounded-full w-48 h-48 mx-auto border-4 border-white/5 group-hover:border-primary transition-colors">
                                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt="Manager" />
                            </div>
                            <h4 className="text-xl font-serif text-white mb-1">David Sterling</h4>
                            <p className="text-primary text-sm uppercase tracking-wider mb-4">General Manager</p>
                            <p className="text-gray-500 text-sm">Ensuring every guest feels like royalty from the moment they step in.</p>
                        </div>
                        <div className="bg-charcoal-800 p-6 text-center border border-white/5 hover:border-primary/30 transition-all group transform md:-translate-y-8">
                            <div className="mb-6 overflow-hidden rounded-full w-48 h-48 mx-auto border-4 border-white/5 group-hover:border-primary transition-colors">
                                <img src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt="Head Chef" />
                            </div>
                            <h4 className="text-xl font-serif text-white mb-1">Marco Pierre</h4>
                            <p className="text-primary text-sm uppercase tracking-wider mb-4">Executive Chef</p>
                            <p className="text-gray-500 text-sm">Visionary culinary artist blending tradition with avant-garde techniques.</p>
                        </div>
                        <div className="bg-charcoal-800 p-6 text-center border border-white/5 hover:border-primary/30 transition-all group">
                            <div className="mb-6 overflow-hidden rounded-full w-48 h-48 mx-auto border-4 border-white/5 group-hover:border-primary transition-colors">
                                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt="Sommelier" />
                            </div>
                            <h4 className="text-xl font-serif text-white mb-1">Elena Rostova</h4>
                            <p className="text-primary text-sm uppercase tracking-wider mb-4">Head Sommelier</p>
                            <p className="text-gray-500 text-sm">Curating a world-class wine list to perfectly pair with every dish.</p>
                        </div>
                    </div>
                </div>
            </div>

        </section>
    );
};

export default About;
