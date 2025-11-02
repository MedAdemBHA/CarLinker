import React from 'react';
import { Link } from 'react-router-dom';
import { FiStar, FiMapPin, FiAward } from 'react-icons/fi';

interface ExpertCardProps {
    expert: Expert;
}

const ExpertCard: React.FC<ExpertCardProps> = ({ expert }) => {
    return (
        <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
            {/* Profile Image Section */}
            <div className="relative h-40 bg-gradient-to-br from-blue-500 to-blue-600">
                <div className="absolute inset-0 bg-black/10"></div>
                {expert.photoUrl ? (
                    <img
                        className="w-24 h-24 rounded-full absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 border-4 border-white object-cover shadow-lg"
                        src={expert.photoUrl}
                        alt={expert.name}
                    />
                ) : (
                    <div className="w-24 h-24 rounded-full absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 border-4 border-white bg-gray-200 flex items-center justify-center shadow-lg">
                        <span className="text-3xl text-gray-600 font-bold">
                            {expert.name.charAt(0)}
                        </span>
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="pt-16 pb-6 px-6 text-center">
                {/* Name */}
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {expert.name}
                </h3>
                
                {/* Specialty */}
                <p className="text-blue-600 font-semibold mb-3 text-sm">
                    {expert.specialty}
                </p>

                {/* Stats Row */}
                <div className="flex items-center justify-center gap-4 mb-4 text-sm">
                    <div className="flex items-center gap-1 text-gray-600">
                        <FiAward className="text-blue-500" />
                        <span>{expert.yearsOfExperience}+ years</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-600">
                        <FiStar className="text-yellow-500 fill-yellow-500" />
                        <span>4.9</span>
                    </div>
                </div>

                {/* Bio */}
                <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
                    {expert.bio || 'Experienced automotive professional ready to help you with all your car needs.'}
                </p>

                {/* Qualifications */}
                {expert.qualifications && (
                    <div className="mb-4 pb-4 border-b border-gray-100">
                        <p className="text-xs text-gray-500 mb-1">Certifications</p>
                        <p className="text-sm font-medium text-gray-700 line-clamp-1">
                            {expert.qualifications}
                        </p>
                    </div>
                )}

                {/* Location */}
                {(expert as any).city && (
                    <div className="flex items-center justify-center gap-1 text-sm text-gray-600 mb-4">
                        <FiMapPin className="text-blue-500" />
                        <span>{(expert as any).city}</span>
                    </div>
                )}

                {/* Action Button */}
                <Link
                    to={`/experts/${expert.id}`}
                    className="inline-block w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:shadow-xl hover:shadow-blue-500/40 text-white font-semibold py-3 px-6 rounded-full transition-all duration-300"
                >
                    Book Consultation
                </Link>
            </div>
        </div>
    );
};

export default ExpertCard;
