import React from 'react';
import { Link } from 'react-router-dom';
import logo from '@/assets/logo.png';
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';
import { FiArrowUp } from 'react-icons/fi';

function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="bg-gray-900 text-white pt-16 pb-8">
            <div className="container mx-auto px-4">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center mb-4">
                            <img src={logo} alt="CarLinker Logo" className="h-10 mr-3" />
                        </div>
                        <p className="text-gray-400 text-sm mb-6">
                            Find your perfect car with CarLinker. Buy, sell, and get expert advice.
                        </p>
                        {/* Social Media Icons */}
                        <div className="flex gap-3">
                            <a
                                href="#"
                                className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 hover:shadow-lg hover:shadow-blue-500/30 rounded-full flex items-center justify-center transition-all duration-200"
                            >
                                <FaFacebookF />
                            </a>
                            <a
                                href="#"
                                className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 hover:shadow-lg hover:shadow-blue-500/30 rounded-full flex items-center justify-center transition-all duration-200"
                            >
                                <FaTwitter />
                            </a>
                            <a
                                href="#"
                                className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 hover:shadow-lg hover:shadow-blue-500/30 rounded-full flex items-center justify-center transition-all duration-200"
                            >
                                <FaInstagram />
                            </a>
                            <a
                                href="#"
                                className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 hover:shadow-lg hover:shadow-blue-500/30 rounded-full flex items-center justify-center transition-all duration-200"
                            >
                                <FaYoutube />
                            </a>
                        </div>
                    </div>

                    {/* Useful Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Useful Link</h3>
                        <ul className="space-y-2">
                            <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link></li>
                            <li><Link to="/Explore" className="text-gray-400 hover:text-white transition-colors">Inventory</Link></li>
                            <li><Link to="/Experts" className="text-gray-400 hover:text-white transition-colors">Experts</Link></li>
                            <li><Link to="/Contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><Link to="/Contact" className="text-gray-400 hover:text-white transition-colors">Get in Touch</Link></li>
                            <li><Link to="/Contact" className="text-gray-400 hover:text-white transition-colors">Help Center</Link></li>
                            <li><Link to="/Contact" className="text-gray-400 hover:text-white transition-colors">Live Chat</Link></li>
                            <li><Link to="/Contact" className="text-gray-400 hover:text-white transition-colors">FAQ</Link></li>
                        </ul>
                    </div>

                    {/* Our Brands */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Our Brands</h3>
                        <ul className="space-y-2">
                            <li><span className="text-gray-400">Toyota</span></li>
                            <li><span className="text-gray-400">BMW</span></li>
                            <li><span className="text-gray-400">Audi</span></li>
                            <li><span className="text-gray-400">Mercedes</span></li>
                            <li><span className="text-gray-400">Honda</span></li>
                        </ul>
                    </div>

                    {/* Vehicles Type */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Vehicles Type</h3>
                        <ul className="space-y-2">
                            <li><span className="text-gray-400">Sedan</span></li>
                            <li><span className="text-gray-400">SUV</span></li>
                            <li><span className="text-gray-400">Hatchback</span></li>
                            <li><span className="text-gray-400">Electric</span></li>
                            <li><span className="text-gray-400">Hybrid</span></li>
                        </ul>
                    </div>
                </div>

                {/* Newsletter Section */}
                <div className="border-t border-gray-800 pt-8 mb-8">
                    <div className="max-w-2xl">
                        <h3 className="text-xl font-semibold mb-2">Subscribe to our Newsletter</h3>
                        <p className="text-gray-400 text-sm mb-4">
                            Get the latest updates on new cars, deals, and expert advice.
                        </p>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-white transition-all"
                            />
                            <button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:shadow-lg hover:shadow-blue-500/30 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <div className="text-gray-400 text-sm mb-4 md:mb-0">
                        © 2024-2025 CarLinker. All Rights Reserved.
                    </div>
                    <div className="flex gap-6 text-sm">
                        <Link to="/" className="text-gray-400 hover:text-white transition-colors">Terms & Conditions</Link>
                        <Link to="/" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link>
                    </div>
                </div>
            </div>

            {/* Back to Top Button */}
            <button
                onClick={scrollToTop}
                className="fixed bottom-8 right-8 bg-gradient-to-r from-blue-500 to-blue-600 hover:shadow-xl hover:shadow-blue-500/40 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 z-50"
                aria-label="Back to top"
            >
                <FiArrowUp className="text-xl" />
            </button>
        </footer>
    );
}

export default Footer;
