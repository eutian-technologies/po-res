import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const Contact = () => {
    return (
        <section className="section-padding bg-black relative overflow-hidden pt-24 md:pt-32 min-h-screen">
            <div className="absolute inset-0 bg-primary/5"></div>
            <div className="container mx-auto relative z-10">
                <div className="grid md:grid-cols-2 gap-16">
                    <div>
                        <span className="text-primary uppercase tracking-widest text-sm font-bold">Reservations</span>
                        <h2 className="text-5xl font-serif font-bold text-white mt-4 mb-8">Book Your Table</h2>
                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-2 gap-6">
                                <input type="text" placeholder="Name" className="bg-charcoal-900 border border-white/10 p-4 text-white focus:border-primary outline-none transition-colors" />
                                <input type="tel" placeholder="Phone" className="bg-charcoal-900 border border-white/10 p-4 text-white focus:border-primary outline-none transition-colors" />
                            </div>
                            <input type="email" placeholder="Email" className="w-full bg-charcoal-900 border border-white/10 p-4 text-white focus:border-primary outline-none transition-colors" />
                            <div className="grid grid-cols-2 gap-6">
                                <input type="date" className="bg-charcoal-900 border border-white/10 p-4 text-white focus:border-primary outline-none transition-colors" />
                                <select className="bg-charcoal-900 border border-white/10 p-4 text-white focus:border-primary outline-none transition-colors">
                                    <option>2 Guests</option>
                                    <option>4 Guests</option>
                                    <option>6+ Guests</option>
                                </select>
                            </div>
                            <button className="btn-primary w-full">Confirm Reservation</button>
                        </form>
                    </div>

                    <div className="space-y-8 flex flex-col">
                        <div>
                            <h3 className="text-2xl font-serif text-white mb-6">Contact Info</h3>
                            <div className="space-y-4">
                                <div className="flex items-center space-x-4 text-gray-400">
                                    <MapPin className="text-primary" />
                                    <span>123 Culinary Ave, Metropolis, NY 10012</span>
                                </div>
                                <div className="flex items-center space-x-4 text-gray-400">
                                    <Phone className="text-primary" />
                                    <span>+1 (555) 123-4567</span>
                                </div>
                                <div className="flex items-center space-x-4 text-gray-400">
                                    <Mail className="text-primary" />
                                    <span>reservations@obsidian.com</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-2xl font-serif text-white mb-6">Opening Hours</h3>
                            <div className="bg-charcoal-900 p-6 border border-white/5 rounded-lg">
                                <div className="space-y-4 text-gray-400">
                                    <div className="flex justify-between border-b border-white/10 pb-2">
                                        <span className="text-white">Mon - Thu</span>
                                        <span>5:00 PM - 10:00 PM</span>
                                    </div>
                                    <div className="flex justify-between border-b border-white/10 pb-2">
                                        <span className="text-white">Fri - Sat</span>
                                        <span>5:00 PM - 11:00 PM</span>
                                    </div>
                                    <div className="flex justify-between border-b border-white/10 pb-2">
                                        <span className="text-white">Sunday</span>
                                        <span>4:00 PM - 9:00 PM</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Map Integration */}
                        <div className="w-full h-64 rounded-lg overflow-hidden border border-white/10 mt-4">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869402!2d-74.11976373946229!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1650000000000!5m2!1sen!2s"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
