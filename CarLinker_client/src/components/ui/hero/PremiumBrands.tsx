import React from 'react';

// Brand logos - you can replace these with actual logo images
const brands = [
    { name: 'Audi', logo: 'https://www.carlogos.org/car-logos/audi-logo.png' },
    { name: 'BMW', logo: 'https://www.carlogos.org/car-logos/bmw-logo.png' },
    { name: 'Ford', logo: 'https://www.carlogos.org/car-logos/ford-logo.png' },
    { name: 'Mercedes-Benz', logo: 'https://www.carlogos.org/car-logos/mercedes-benz-logo.png' },
    { name: 'Honda', logo: 'https://www.carlogos.org/car-logos/honda-logo.png' },
    { name: 'MG', logo: 'https://www.carlogos.org/car-logos/mg-logo.png' },
];

const PremiumBrands: React.FC = () => {
    return (
        <div className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
                {/* Section Title */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent mb-2">
                        Explore our premium brands
                    </h2>
                </div>

                {/* Brand Logos Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
                    {brands.map((brand) => (
                        <div
                            key={brand.name}
                            className="flex items-center justify-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer group"
                        >
                            <img
                                src={brand.logo}
                                alt={brand.name}
                                className="h-16 w-auto object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                            />
                        </div>
                    ))}
                </div>

                {/* Pagination Dots */}
                <div className="flex justify-center gap-2 mt-8">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-blue-600"></div>
                    <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                    <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                </div>
            </div>
        </div>
    );
};

export default PremiumBrands;
