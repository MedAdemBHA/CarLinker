import React, { useState } from 'react';
import { SearchFilters } from '@/api/services/carServices';

interface FilterComponentProps {
    onSearch: (filters: SearchFilters) => void;
    onReset: () => void;
}

const FilterComponent: React.FC<FilterComponentProps> = ({ onSearch, onReset }) => {
    const [filters, setFilters] = useState<SearchFilters>({
        manufacturer: '',
        model: '',
        minPrice: undefined,
        maxPrice: undefined,
        location: '',
        fuelType: '',
        transmission: '',
        minYear: '',
        maxYear: '',
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    ) => {
        const { id, value } = e.target;
        setFilters({ ...filters, [id]: value });
    };

    const handleResetClick = () => {
        setFilters({
            manufacturer: '',
            model: '',
            minPrice: undefined,
            maxPrice: undefined,
            location: '',
            fuelType: '',
            transmission: '',
            minYear: '',
            maxYear: '',
        });
        onReset();
    };

    const handleSearchClick = () => {
        onSearch(filters);
    };

    return (
        <div className="m-4 ">
            <div className="rounded-xl border  bg-white p-6">
                <h2 className="text-stone-700 text-xl font-bold">
                    Apply filters
                </h2>
                <p className="mt-1 text-sm">
                    Use filters to further refine search
                </p>
                <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    <div className="flex flex-col">
                        <label htmlFor="manufacturer" className="text-stone-600 text-sm font-medium">
                            Manufacturer
                        </label>
                        <input
                            type="text"
                            id="manufacturer"
                            placeholder="e.g., Toyota, BMW"
                            className="mt-2 block w-full rounded-md border border-gray-200 px-2 py-2 shadow-sm outline-none focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                            onChange={handleChange}
                            value={filters.manufacturer}
                        />
                    </div>

                    <div className="flex flex-col">
                        <label htmlFor="model" className="text-stone-600 text-sm font-medium">
                            Model
                        </label>
                        <input
                            type="text"
                            id="model"
                            placeholder="e.g., Camry, X5"
                            className="mt-2 block w-full rounded-md border border-gray-200 px-2 py-2 shadow-sm outline-none focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                            onChange={handleChange}
                            value={filters.model}
                        />
                    </div>

                    <div className="flex flex-col">
                        <label htmlFor="minPrice" className="text-stone-600 text-sm font-medium">
                            Min Price
                        </label>
                        <input
                            type="number"
                            id="minPrice"
                            placeholder="0"
                            className="mt-2 block w-full rounded-md border border-gray-200 px-2 py-2 shadow-sm outline-none focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                            onChange={handleChange}
                            value={filters.minPrice || ''}
                        />
                    </div>

                    <div className="flex flex-col">
                        <label htmlFor="maxPrice" className="text-stone-600 text-sm font-medium">
                            Max Price
                        </label>
                        <input
                            type="number"
                            id="maxPrice"
                            placeholder="100000"
                            className="mt-2 block w-full rounded-md border border-gray-200 px-2 py-2 shadow-sm outline-none focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                            onChange={handleChange}
                            value={filters.maxPrice || ''}
                        />
                    </div>

                    <div className="flex flex-col">
                        <label htmlFor="location" className="text-stone-600 text-sm font-medium">
                            Location
                        </label>
                        <input
                            type="text"
                            id="location"
                            placeholder="e.g., New York"
                            className="mt-2 block w-full rounded-md border border-gray-200 px-2 py-2 shadow-sm outline-none focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                            onChange={handleChange}
                            value={filters.location}
                        />
                    </div>

                    <div className="flex flex-col">
                        <label htmlFor="fuelType" className="text-stone-600 text-sm font-medium">
                            Fuel Type
                        </label>
                        <select
                            id="fuelType"
                            className="mt-2 block w-full rounded-md border border-gray-200 px-2 py-2 shadow-sm outline-none focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                            onChange={handleChange}
                            value={filters.fuelType}
                        >
                            <option value="">All</option>
                            <option value="Petrol">Petrol</option>
                            <option value="Diesel">Diesel</option>
                            <option value="Electric">Electric</option>
                            <option value="Hybrid">Hybrid</option>
                        </select>
                    </div>

                    <div className="flex flex-col">
                        <label htmlFor="transmission" className="text-stone-600 text-sm font-medium">
                            Transmission
                        </label>
                        <select
                            id="transmission"
                            className="mt-2 block w-full rounded-md border border-gray-200 px-2 py-2 shadow-sm outline-none focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                            onChange={handleChange}
                            value={filters.transmission}
                        >
                            <option value="">All</option>
                            <option value="MANUAL">Manual</option>
                            <option value="AUTOMATIC">Automatic</option>
                        </select>
                    </div>

                    <div className="flex flex-col">
                        <label htmlFor="minYear" className="text-stone-600 text-sm font-medium">
                            Min Year
                        </label>
                        <input
                            type="text"
                            id="minYear"
                            placeholder="2015"
                            className="mt-2 block w-full rounded-md border border-gray-200 px-2 py-2 shadow-sm outline-none focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                            onChange={handleChange}
                            value={filters.minYear}
                        />
                    </div>

                    <div className="flex flex-col">
                        <label htmlFor="maxYear" className="text-stone-600 text-sm font-medium">
                            Max Year
                        </label>
                        <input
                            type="text"
                            id="maxYear"
                            placeholder="2024"
                            className="mt-2 block w-full rounded-md border border-gray-200 px-2 py-2 shadow-sm outline-none focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                            onChange={handleChange}
                            value={filters.maxYear}
                        />
                    </div>
                </div>

                <div className="mt-6 grid w-full grid-cols-2 justify-end space-x-4 md:flex">
                    <button
                        className="active:scale-95 rounded-lg bg-gray-200 px-8 py-2 font-medium text-gray-600 outline-none focus:ring hover:opacity-90"
                        onClick={handleResetClick}
                    >
                        Reset
                    </button>
                    <button
                        className="active:scale-95 rounded-lg bg-blue-600 px-8 py-2 font-medium text-white outline-none focus:ring hover:opacity-90"
                        onClick={handleSearchClick}
                    >
                        Search
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FilterComponent;
