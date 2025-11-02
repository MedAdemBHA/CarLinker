import { Link } from 'react-router-dom';
import { baseUrl } from '@/apiConfig';
import { FiArrowRight } from 'react-icons/fi';
import { BsFuelPump } from 'react-icons/bs';
import { GiGearStickPattern } from 'react-icons/gi';
import PropTypes from 'prop-types';

interface OriginalData {
    id: number;
    manufacturer: string;
    model: string;
    mileage: string;
    color: string;
    fuelType: string;
    price: number;
    year: string;
    status: boolean;
    option: string[];
    transmission: string;
    description: string;
    location: string;
    images: null | any[]; // Depending on the actual structure of images
    imageFiles: string[];
    userID: number;
    name: string;
    phone: string;
    lastLoginDate: string;
}
export const CarCard = ({ data }: { data: OriginalData }) => {
    const {
        color,
        year,
        manufacturer,
        model,
        imageFiles,
        price,
        mileage,
        lastLoginDate,
        transmission,
        option,
    } = data;

    const formatNumberWithSpaceSeparator = (number: number | string) => {
        const formattedNumber = parseInt(number as string, 10).toLocaleString();
        return formattedNumber.replace(/,/g, ' ');
    };

    const formattedPrice = formatNumberWithSpaceSeparator(price);
    const formattedLastLoginDate = new Date(lastLoginDate)
        .toISOString()
        .split('T')[0]
        .replace(/-/g, '/');
    
    // Check if car is new (posted within last 7 days)
    const isNew = () => {
        const postDate = new Date(lastLoginDate);
        const now = new Date();
        const diffTime = Math.abs(now.getTime() - postDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays <= 7;
    };

    return (
        <div className="relative bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
            {/* New Badge */}
            {isNew() && (
                <div className="absolute top-3 right-3 bg-gray-100 text-gray-700 text-xs font-semibold px-3 py-1.5 rounded-full z-10">
                    New
                </div>
            )}

            {/* Image */}
            <Link to={`/cars/${data.id}`}>
                <div className="relative overflow-hidden h-52">
                    <img
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        src={`${baseUrl}${imageFiles[0]}`}
                        alt={`${manufacturer} ${model}`}
                    />
                </div>
            </Link>

            {/* Content */}
            <div className="p-5">
                {/* Title */}
                <Link to={`/cars/${data.id}`}>
                    <h3 className="text-lg font-bold text-gray-900 mb-1 hover:text-blue-600 transition-colors">
                        {manufacturer}, {model}
                    </h3>
                </Link>

                {/* Subtitle */}
                <p className="text-sm text-gray-500 mb-4">
                    {year} {mileage} {data.fuelType} Line Night Ed Premium
                </p>

                {/* Specs Row */}
                <div className="flex items-center justify-between mb-5 pb-4 border-b border-gray-100">
                    <div className="flex flex-col items-center">
                        <GiGearStickPattern className="text-gray-400 text-xl mb-1" />
                        <span className="text-xs text-gray-600">{mileage} miles</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <BsFuelPump className="text-gray-400 text-xl mb-1" />
                        <span className="text-xs text-gray-600">{data.fuelType}</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <svg className="w-5 h-5 text-gray-400 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                        </svg>
                        <span className="text-xs text-gray-600">{transmission}</span>
                    </div>
                </div>

                {/* Price and Button */}
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-2xl font-bold text-gray-900">
                            ${formattedPrice}
                        </p>
                    </div>
                    <Link
                        to={`/cars/${data.id}`}
                        className="bg-gradient-to-r from-blue-500 to-blue-600 hover:shadow-lg hover:shadow-blue-500/30 text-white px-5 py-2.5 rounded-full flex items-center gap-2 transition-all duration-300 group/btn"
                    >
                        <span className="text-sm font-semibold">View Details</span>
                        <FiArrowRight className="text-lg group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </div>
        </div>
    );
};

CarCard.propTypes = {
    data: PropTypes.shape({
        year: PropTypes.number.isRequired,
        make: PropTypes.string.isRequired,
        model: PropTypes.string.isRequired,
        img: PropTypes.string.isRequired,
        rentalPrice: PropTypes.string.isRequired,
        tags: PropTypes.arrayOf(PropTypes.string),
    }).isRequired,
    onToggleLike: PropTypes.func,
};
