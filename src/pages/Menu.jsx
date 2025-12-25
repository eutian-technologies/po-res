import React, { useState } from 'react';

const MENU_ITEMS = {
    starters: [
        { name: "Wagyu Beef Carpaccio", price: "$24", desc: "Truffle oil, parmesan shavings, capers", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
        { name: "Seared Scallops", price: "$22", desc: "Cauliflower purée, crispy pancetta, lemon foam", image: "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
        { name: "Burrata & Heirloom Tomato", price: "$19", desc: "Basil pesto, balsamic glaze, toasted pine nuts", image: "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
    ],
    mains: [
        { name: "Pan-Seared Sea Bass", price: "$38", desc: "Saffron risotto, asparagus, beurre blanc", image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
        { name: "Charcoal Grilled Ribeye", price: "$45", desc: "Wild mushroom sauce, truffle mash, confit garlic", image: "https://images.unsplash.com/photo-1546241072-48010ad2862c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
        { name: "Duck Breast Magret", price: "$36", desc: "Cherry reduction, sweet potato fondant, bok choy", image: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
    ],
    desserts: [
        { name: "Dark Chocolate Fondant", price: "$16", desc: "Salted caramel ice cream, gold leaf", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
        { name: "Lemon Basil Tart", price: "$14", desc: "Meringue kisses, raspberry coulis", image: "https://images.unsplash.com/photo-1519340333755-56e9c1d04579?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
    ],
    drinks: [
        { name: "Smoked Old Fashioned", price: "$18", desc: "Woodford Reserve, maple syrup, angostura bitters", image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
        { name: "Punjab Special Martini", price: "$16", desc: "Black vodka, blackberry liqueur, dry vermouth", image: "https://images.unsplash.com/photo-1575023782549-62ca0d244b39?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
    ]
};

const Menu = () => {
    const [activeCategory, setActiveCategory] = useState('mains');

    return (
        <section className="section-padding bg-charcoal-800 relative pt-32 min-h-screen">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
            <div className="container mx-auto">
                <div className="text-center mb-16">
                    <span className="text-accent tracking-widest uppercase text-sm font-semibold">Exquisite Flavors</span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mt-4">The Menu</h2>
                </div>

                <div className="flex justify-center flex-wrap gap-4 mb-12">
                    {Object.keys(MENU_ITEMS).map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-6 py-2 rounded-full uppercase text-xs tracking-wider transition-all ${activeCategory === cat
                                ? 'bg-primary text-white shadow-lg shadow-primary/25'
                                : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-12 gap-y-12">
                    {MENU_ITEMS[activeCategory].map((item, idx) => (
                        <div key={idx} className="bg-charcoal-900 overflow-hidden group border border-white/5 hover:border-primary/30 transition-all cursor-pointer">
                            <div className="flex flex-col md:flex-row h-full">
                                <div className="md:w-1/3 h-48 md:h-auto overflow-hidden">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                </div>
                                <div className="p-6 md:w-2/3 flex flex-col justify-center">
                                    <div className="flex justify-between items-baseline mb-3">
                                        <h3 className="text-xl font-serif font-medium text-white group-hover:text-primary transition-colors">{item.name}</h3>
                                        <span className="text-accent font-bold text-lg">{item.price}</span>
                                    </div>
                                    <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Menu;
