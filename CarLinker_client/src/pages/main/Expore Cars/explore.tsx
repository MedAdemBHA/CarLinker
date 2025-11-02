import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getAllActiveCars, searchCars, SearchFilters } from '@/api/services/carServices';
import { CarCard } from '@/components/ui/cards/carCard';
import Filter from '@/components/ui/headers/filter';
import toast from 'react-hot-toast';

function About() {
    const [carDataArray, setCarDataArray] = useState([]);
    const [searchFilters, setSearchFilters] = useState<SearchFilters>({});
    const [activeTab, setActiveTab] = useState<'new' | 'used' | 'stock'>('used');
    // const carDataArray = [
    //     {
    //         id: 12,
    //         manufacturer: 'VW',
    //         model: 'Golf5',
    //         mileage: '300 000',
    //         color: 'Pink',
    //         fuelType: 'Petrol',
    //         price: 25000,
    //         year: '2020',
    //         status: true,
    //         option: ['BLUETOOTH', 'GPS', 'ALARM', 'AIRBAG'],
    //         transmission: 'MANUAL',
    //         description: 'Well-maintained car',
    //         location: 'New York',
    //         images: null,
    //         imageFiles: ['/images/1712683541910_maruti_suzuki_xl6.jpg'],
    //         userID: 81,
    //         name: 'mohsen@mohsen.com',
    //         phone: '+216 52 067 544',
    //         lastLoginDate: '2024-04-12T12:16:11',
    //     },
    // ];

    const { isLoading } = useQuery(
        ['AllActiveCars', searchFilters],
        () => {
            const hasFilters = Object.values(searchFilters).some(val => val !== undefined && val !== null && val !== '');
            return hasFilters ? searchCars(searchFilters) : getAllActiveCars();
        },
        {
            onSuccess: (data) => {
                setCarDataArray(data);
            },
            onError: (error: Error) => {
                toast.error('Failed to fetch cars: ' + error.message, {
                    style: {
                        border: '1px solid #FF0000',
                        padding: '16px',
                        color: '#FF0000',
                    },
                    iconTheme: {
                        primary: '#FF0000',
                        secondary: '#FFFFFF',
                    },
                });
            },
        }
    );

    const handleSearch = (filters: SearchFilters) => {
        setSearchFilters(filters);
    };

    const handleReset = () => {
        setSearchFilters({});
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Page Header */}
            <div className="bg-white border-b">
                <div className="container mx-auto px-4 py-8">
                    <div className="text-sm text-gray-500 mb-2">
                        Home / Discover
                    </div>
                    <h1 className="text-4xl font-bold text-gray-900">
                        Discover Cars
                    </h1>
                </div>
            </div>

            {/* Filter Section */}
            <div className="container mx-auto px-4">
                <Filter onSearch={handleSearch} onReset={handleReset} />
            </div>

            {/* Tabs */}
            <div className="container mx-auto px-4 mt-8">
                <div className="flex gap-6 border-b border-gray-200">
                    <button
                        onClick={() => setActiveTab('new')}
                        className={`pb-4 px-2 font-semibold transition-colors relative ${
                            activeTab === 'new'
                                ? 'text-gray-900'
                                : 'text-gray-500 hover:text-gray-700'
                        }`}
                    >
                        New Cars
                        {activeTab === 'new' && (
                            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-blue-600"></div>
                        )}
                    </button>
                    <button
                        onClick={() => setActiveTab('used')}
                        className={`pb-4 px-2 font-semibold transition-colors relative ${
                            activeTab === 'used'
                                ? 'text-gray-900'
                                : 'text-gray-500 hover:text-gray-700'
                        }`}
                    >
                        Used Cars
                        {activeTab === 'used' && (
                            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-blue-600"></div>
                        )}
                    </button>
                    <button
                        onClick={() => setActiveTab('stock')}
                        className={`pb-4 px-2 font-semibold transition-colors relative ${
                            activeTab === 'stock'
                                ? 'text-gray-900'
                                : 'text-gray-500 hover:text-gray-700'
                        }`}
                    >
                        In Stock
                        {activeTab === 'stock' && (
                            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-blue-600"></div>
                        )}
                    </button>
                </div>
            </div>

            {/* Cars Grid */}
            <div className="container mx-auto px-4 py-8">
                {isLoading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                    </div>
                ) : carDataArray.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-64 bg-white rounded-xl shadow-md">
                        <svg
                            className="w-16 h-16 text-gray-400 mb-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                            />
                        </svg>
                        <p className="text-xl text-gray-500 font-medium">No cars found</p>
                        <p className="text-sm text-gray-400 mt-2">Try adjusting your filters</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {carDataArray.map((carData, index) => (
                            <CarCard key={index} data={carData} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default About;
