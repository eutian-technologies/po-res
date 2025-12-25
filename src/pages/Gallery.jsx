import React from 'react';

const Gallery = () => {
    return (
        <section className="section-padding bg-charcoal-900 pt-32 min-h-screen">
            <div className="container mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-white">The Atmosphere</h2>
                    <p className="text-gray-400 mt-4 max-w-2xl mx-auto">Immerse yourself in the ambiance of Punjab Chilli Kebab. Every corner is designed to provide a luxurious and comfortable dining experience.</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 h-[600px]">
                    <div className="col-span-2 row-span-2 overflow-hidden relative group">
                        <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Restaurant interior" />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <p className="text-white font-serif text-xl">Main Hall</p>
                        </div>
                    </div>
                    <div className="overflow-hidden relative group">
                        <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Cocktail" />
                    </div>
                    <div className="overflow-hidden relative group">
                        <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Dish detail" />
                    </div>
                    <div className="overflow-hidden relative group col-span-2 row-span-1">
                        <img src="https://images.unsplash.com/photo-1550966871-3ed3c47e7488?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Plating" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Gallery;
