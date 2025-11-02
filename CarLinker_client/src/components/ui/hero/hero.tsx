import { useState } from 'react';
import HeroCar from '@/assets/HeroImages/volkswagen-golf.jpg';
import { FiSearch } from 'react-icons/fi';

interface HeroProps {
    onSearch?: (filters: { model?: string; fuelType?: string; maxPrice?: string }) => void;
}

function Hero({ onSearch }: HeroProps): JSX.Element {
    const [activeTab, setActiveTab] = useState<'all' | 'new' | 'used'>('all');
    const [searchFilters, setSearchFilters] = useState({
        carModel: '',
        carType: '',
        maxPrice: '',
    });

    const handleSearch = () => {
        if (onSearch) {
            onSearch({
                model: searchFilters.carModel,
                fuelType: searchFilters.carType,
                maxPrice: searchFilters.maxPrice,
            });
        }
        // Scroll to FeaturedCars section
        const featuredSection = document.getElementById('featured-cars');
        if (featuredSection) {
            featuredSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <div className="relative w-full h-[500px] md:h-[600px] overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0">
                <img
                    src={HeroCar}
                    className="w-full h-full object-cover"
                    alt="Hero Car"
                />
                <div className="absolute inset-0 bg-black/50"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 text-center">
                {/* Small tagline */}
                <p className="text-white/90 text-sm md:text-base mb-3 tracking-wide">
                    Find cars for sale and for rent near you
                </p>

                {/* Main Heading */}
                <h1 className="text-white font-bold text-4xl md:text-5xl lg:text-6xl mb-6 max-w-4xl leading-tight">
                    FIND YOUR PERFECT CAR
                </h1>

                {/* Tabs */}
                <div className="flex gap-6 mb-6">
                    <button
                        onClick={() => setActiveTab('all')}
                        className={`text-sm font-medium pb-1 transition-colors ${
                            activeTab === 'all'
                                ? 'text-white border-b-2 border-white'
                                : 'text-white/70 hover:text-white'
                        }`}
                    >
                        All
                    </button>
                    <button
                        onClick={() => setActiveTab('new')}
                        className={`text-sm font-medium pb-1 transition-colors ${
                            activeTab === 'new'
                                ? 'text-white border-b-2 border-white'
                                : 'text-white/70 hover:text-white'
                        }`}
                    >
                        New
                    </button>
                    <button
                        onClick={() => setActiveTab('used')}
                        className={`text-sm font-medium pb-1 transition-colors ${
                            activeTab === 'used'
                                ? 'text-white border-b-2 border-white'
                                : 'text-white/70 hover:text-white'
                        }`}
                    >
                        Used
                    </button>
                </div>

                {/* Search Bar */}
                <div className="bg-white rounded-full shadow-2xl p-3 flex flex-col md:flex-row items-center gap-2 w-full max-w-4xl">
                    {/* Any Makes Dropdown */}
                    <div className="flex-1 w-full md:w-auto">
                        <select
                            value={searchFilters.carModel}
                            onChange={(e) => setSearchFilters({ ...searchFilters, carModel: e.target.value })}
                            className="w-full px-6 py-3 rounded-full bg-transparent border-none outline-none text-gray-600 font-medium cursor-pointer appearance-none"
                            style={{ backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3e%3cpolyline points=\'6 9 12 15 18 9\'%3e%3c/polyline%3e%3c/svg%3e")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '1.25rem' }}
                        >
                            <option value="">Any Makes</option>
                            <option value="Golf">Golf</option>
                            <option value="Accord">Accord</option>
                            <option value="Camry">Camry</option>
                            <option value="Civic">Civic</option>
                            <option value="Corolla">Corolla</option>
                        </select>
                    </div>

                    {/* Any Models Dropdown */}
                    <div className="flex-1 w-full md:w-auto">
                        <select
                            value={searchFilters.carType}
                            onChange={(e) => setSearchFilters({ ...searchFilters, carType: e.target.value })}
                            className="w-full px-6 py-3 rounded-full bg-transparent border-none outline-none text-gray-600 font-medium cursor-pointer appearance-none"
                            style={{ backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3e%3cpolyline points=\'6 9 12 15 18 9\'%3e%3c/polyline%3e%3c/svg%3e")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '1.25rem' }}
                        >
                            <option value="">Any Models</option>
                            <option value="Petrol">Petrol</option>
                            <option value="Diesel">Diesel</option>
                            <option value="Electric">Electric</option>
                            <option value="Hybrid">Hybrid</option>
                        </select>
                    </div>

                    {/* Any Price Dropdown */}
                    <div className="flex-1 w-full md:w-auto">
                        <select
                            value={searchFilters.maxPrice}
                            onChange={(e) => setSearchFilters({ ...searchFilters, maxPrice: e.target.value })}
                            className="w-full px-6 py-3 rounded-full bg-transparent border-none outline-none text-gray-600 font-medium cursor-pointer appearance-none"
                            style={{ backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3e%3cpolyline points=\'6 9 12 15 18 9\'%3e%3c/polyline%3e%3c/svg%3e")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '1.25rem' }}
                        >
                            <option value="">Any Price</option>
                            <option value="10000">Under $10,000</option>
                            <option value="20000">Under $20,000</option>
                            <option value="30000">Under $30,000</option>
                            <option value="50000">Under $50,000</option>
                            <option value="100000">Under $100,000</option>
                        </select>
                    </div>

                    {/* Search Button */}
                    <button
                        onClick={handleSearch}
                        className="bg-gradient-to-r from-blue-500 to-blue-600 hover:shadow-xl hover:shadow-blue-500/40 text-white font-semibold px-8 py-3.5 rounded-full flex items-center gap-2 transition-all duration-300 w-full md:w-auto justify-center shadow-lg whitespace-nowrap"
                    >
                        <FiSearch className="text-lg" />
                        <span>Search 9451 Cars</span>
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Hero;
