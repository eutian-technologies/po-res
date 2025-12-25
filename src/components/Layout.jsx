import React, { useState, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Instagram, Facebook, Twitter, Home, UtensilsCrossed, Image, MapPin } from 'lucide-react';

const Layout = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Menu', path: '/menu' },
        { name: 'Gallery', path: '/gallery' },
        { name: 'Contact', path: '/contact' },
    ];

    const bottomNavItems = [
        { name: 'Home', path: '/', icon: <Home size={20} /> },
        { name: 'Menu', path: '/menu', icon: <UtensilsCrossed size={20} /> },
        { name: 'Gallery', path: '/gallery', icon: <Image size={20} /> },
        { name: 'Location', path: '/contact', icon: <MapPin size={20} /> },
    ];

    return (
        <div className="bg-charcoal-900 min-h-screen text-gray-200 selection:bg-primary selection:text-white flex flex-col pb-16 md:pb-0">
            {/* Navigation */}
            <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-4' : 'bg-transparent py-6'}`}>
                <div className="container mx-auto px-6 flex justify-between items-center">
                    <Link to="/" className="text-xl md:text-2xl font-serif font-bold tracking-wider text-white">
                        PUNJAB CHILLI KEBAB<span className="text-primary">.</span>
                    </Link>

                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((item) => (
                            <Link
                                key={item.name}
                                to={item.path}
                                className={`text-sm uppercase tracking-widest hover:text-primary transition-colors ${location.pathname === item.path ? 'text-primary' : ''}`}
                            >
                                {item.name}
                            </Link>
                        ))}
                        <Link to="/contact" className="btn-primary">Book a Table</Link>
                    </div>

                    <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                        {isMobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden absolute top-full left-0 w-full bg-charcoal-900 border-b border-white/10 p-6 flex flex-col space-y-4 shadow-2xl">
                        {navLinks.map((item) => (
                            <Link
                                key={item.name}
                                to={item.path}
                                className="text-left text-sm uppercase tracking-widest hover:text-primary py-2"
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>
                )}
            </nav>

            {/* Mobile Bottom Navigation */}
            <div className="fixed bottom-0 left-0 w-full bg-charcoal-900 border-t border-white/10 p-2 md:hidden z-50 flex justify-around items-center h-16 safe-pb-4">
                {bottomNavItems.map((item) => (
                    <Link
                        key={item.name}
                        to={item.path}
                        className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${location.pathname === item.path ? 'text-primary' : 'text-gray-400'}`}
                    >
                        {item.icon}
                        <span className="text-[10px] uppercase tracking-wider">{item.name}</span>
                    </Link>
                ))}
            </div>

            {/* Main Content */}
            <main className="flex-grow">
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="bg-charcoal-900 py-8 border-t border-white/5 text-center mt-auto mb-16 md:mb-0">
                <div className="container mx-auto px-6 mb-8">
                    <div className="flex justify-center space-x-6">
                        <Instagram className="text-white hover:text-primary cursor-pointer transition-colors" />
                        <Facebook className="text-white hover:text-primary cursor-pointer transition-colors" />
                        <Twitter className="text-white hover:text-primary cursor-pointer transition-colors" />
                    </div>
                </div>
                <p className="text-gray-600 text-sm">© 2025 Punjab Chilli Kebab. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default Layout;
