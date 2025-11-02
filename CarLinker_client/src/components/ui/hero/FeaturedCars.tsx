import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getAllActiveCars, searchCars } from '@/api/services/carServices';
import { CarCard } from '@/components/ui/cards/carCard';
import toast from 'react-hot-toast';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

interface FeaturedCarsProps {
    filters?: { model?: string; fuelType?: string; maxPrice?: string };
}

const FeaturedCars = ({ filters }: FeaturedCarsProps) => {
    const [activeTab, setActiveTab] = useState<'new' | 'used' | 'stock'>('new');
    const [currentPage, setCurrentPage] = useState(1);
    const carsPerPage = 8;

    const { data: cars = [], isLoading } = useQuery(
        ['featuredCars', filters],
        () => {
            const hasFilters = filters && Object.values(filters).some(val => val);
            if (hasFilters) {
                const searchFilters: any = { ...filters };
                if (searchFilters.maxPrice) {
                    searchFilters.maxPrice = parseInt(searchFilters.maxPrice);
                }
                return searchCars(searchFilters);
            }
            return getAllActiveCars();
        },
        {
            onError: (error: any) => {
                toast.error('Failed to load cars: ' + error.message);
            },
        }
    );

    // Reset to page 1 when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [filters]);

    // Pagination logic
    const totalPages = Math.ceil(cars.length / carsPerPage);
    const startIndex = (currentPage - 1) * carsPerPage;
    const endIndex = startIndex + carsPerPage;
    const displayCars = cars.slice(startIndex, endIndex);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        window.scrollTo({ top: 600, behavior: 'smooth' });
    };

    return (
        <div id="featured-cars" className="py-16 bg-white scroll-mt-16">
            <div className="container mx-auto px-4">
                {/* Tabs */}
                <div className="flex gap-6 border-b border-gray-200 mb-8">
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
                            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500"></div>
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
                            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500"></div>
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
                            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500"></div>
                        )}
                    </button>
                </div>

                {/* Cars Grid */}
                {isLoading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-red-500"></div>
                    </div>
                ) : displayCars.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-500">No cars available</p>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {displayCars.map((car: any) => (
                                <CarCard key={car.id} data={car} />
                            ))}
                        </div>

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div className="flex items-center justify-center gap-2 mt-12">
                                {/* Previous Button */}
                                <button
                                    onClick={() => handlePageChange(currentPage - 1)}
                                    disabled={currentPage === 1}
                                    className="p-2 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    <FiChevronLeft className="text-xl" />
                                </button>

                                {/* Page Numbers */}
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                                    <button
                                        key={page}
                                        onClick={() => handlePageChange(page)}
                                        className={`w-10 h-10 rounded-lg font-medium transition-colors ${
                                            currentPage === page
                                                ? 'bg-red-500 text-white'
                                                : 'border border-gray-300 hover:bg-gray-100 text-gray-700'
                                        }`}
                                    >
                                        {page}
                                    </button>
                                ))}

                                {/* Next Button */}
                                <button
                                    onClick={() => handlePageChange(currentPage + 1)}
                                    disabled={currentPage === totalPages}
                                    className="p-2 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    <FiChevronRight className="text-xl" />
                                </button>
                            </div>
                        )}

                        {/* Results Info */}
                        <div className="text-center mt-6 text-sm text-gray-600">
                            Showing {startIndex + 1}-{Math.min(endIndex, cars.length)} of {cars.length} cars
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default FeaturedCars;
