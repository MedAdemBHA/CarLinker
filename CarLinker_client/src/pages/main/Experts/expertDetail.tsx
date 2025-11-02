import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { getPublicExpertById } from '@/api/services/expertServices';
import { createConsultation, ConsultationDto } from '@/api/services/consultationServices';
import { useAuth } from '@/context/authContext/authContext';
import toast from 'react-hot-toast';
import { FiMail, FiPhone, FiAward, FiStar, FiCheckCircle } from 'react-icons/fi';

const ExpertDetail = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const auth = useAuth();
    
    const [showConsultationForm, setShowConsultationForm] = useState(false);
    const [formData, setFormData] = useState({
        consultationDate: '',
        consultationTime: '',
        message: '',
    });

    const { data: expert, isLoading, isError } = useQuery(
        ['expertDetail', id],
        () => getPublicExpertById(Number(id)),
        {
            enabled: !!id,
            onError: (error: any) => {
                toast.error(error.message || 'Failed to load expert details', {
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

    const consultationMutation = useMutation(
        (consultationData: ConsultationDto) =>
            createConsultation(auth.token || '', consultationData),
        {
            onSuccess: () => {
                toast.success('Consultation request sent successfully!', {
                    style: {
                        border: '1px solid #008000',
                        padding: '16px',
                        color: '#008000',
                    },
                    iconTheme: {
                        primary: '#008000',
                        secondary: '#FFFFFF',
                    },
                });
                setShowConsultationForm(false);
                setFormData({
                    consultationDate: '',
                    consultationTime: '',
                    message: '',
                });
                navigate('/myprofile');
            },
            onError: (error: any) => {
                toast.error(error.message || 'Failed to send consultation request', {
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

    const handleConsultationRequest = () => {
        if (!auth.isConnected) {
            toast.error('Please login to request a consultation', {
                style: {
                    border: '1px solid #3B82F6',
                    padding: '16px',
                    color: '#3B82F6',
                },
                iconTheme: {
                    primary: '#3B82F6',
                    secondary: '#FFFFFF',
                },
            });
            navigate('/auth/signin');
            return;
        }
        setShowConsultationForm(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!expert?.id) return;

        const consultationData: ConsultationDto = {
            expertId: expert.id,
            consultationDate: formData.consultationDate,
            consultationTime: formData.consultationTime,
            message: formData.message,
        };

        consultationMutation.mutate(consultationData);
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                    <p className="mt-4 text-gray-600">Loading expert details...</p>
                </div>
            </div>
        );
    }

    if (isError || !expert) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <p className="text-blue-600 text-xl mb-4">Expert not found</p>
                    <button
                        onClick={() => navigate('/experts')}
                        className="px-6 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-lg hover:shadow-blue-500/30 transition-all"
                    >
                        Back to Experts
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')]" />
                </div>
                <div className="relative container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold">Expert Profile</h1>
                </div>
            </div>

            <div className="container mx-auto px-4 py-12 max-w-6xl">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column - Expert Card */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-2xl shadow-lg overflow-hidden sticky top-8">
                            <div className="relative h-32 bg-gradient-to-br from-blue-500 to-blue-600">
                                <div className="absolute inset-0 bg-black/10"></div>
                            </div>
                            
                            <div className="relative px-6 pb-6">
                                {/* Profile Image */}
                                <div className="flex justify-center -mt-16 mb-4">
                                    {expert.photoUrl ? (
                                        <img
                                            className="w-32 h-32 rounded-full border-4 border-white object-cover shadow-xl"
                                            src={expert.photoUrl}
                                            alt={expert.name}
                                        />
                                    ) : (
                                        <div className="w-32 h-32 rounded-full border-4 border-white bg-gray-200 flex items-center justify-center shadow-xl">
                                            <span className="text-4xl text-gray-600 font-bold">
                                                {expert.name.charAt(0)}
                                            </span>
                                        </div>
                                    )}
                                </div>

                                {/* Name & Specialty */}
                                <div className="text-center mb-4">
                                    <h2 className="text-2xl font-bold text-gray-900 mb-1">
                                        {expert.name}
                                    </h2>
                                    <p className="text-blue-600 font-semibold">
                                        {expert.specialty}
                                    </p>
                                </div>

                                {/* Stats */}
                                <div className="flex items-center justify-center gap-6 mb-6 pb-6 border-b border-gray-100">
                                    <div className="text-center">
                                        <div className="flex items-center justify-center gap-1 text-gray-900 font-bold text-xl">
                                            <FiAward className="text-blue-500" />
                                            <span>{expert.yearsOfExperience}+</span>
                                        </div>
                                        <p className="text-xs text-gray-500 mt-1">Years Exp.</p>
                                    </div>
                                    <div className="text-center">
                                        <div className="flex items-center justify-center gap-1 text-gray-900 font-bold text-xl">
                                            <FiStar className="text-yellow-500 fill-yellow-500" />
                                            <span>4.9</span>
                                        </div>
                                        <p className="text-xs text-gray-500 mt-1">Rating</p>
                                    </div>
                                </div>

                                {/* Contact Info */}
                                <div className="space-y-3 mb-6">
                                    <div className="flex items-center gap-3 text-sm">
                                        <FiMail className="text-blue-500 text-lg" />
                                        <span className="text-gray-700">{expert.email}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm">
                                        <FiPhone className="text-blue-500 text-lg" />
                                        <span className="text-gray-700">{expert.phone}</span>
                                    </div>
                                </div>

                                {/* CTA Button */}
                                <button
                                    onClick={handleConsultationRequest}
                                    className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:shadow-xl hover:shadow-blue-500/40 text-white font-semibold py-3 px-6 rounded-full transition-all duration-300 shadow-lg"
                                >
                                    Book Consultation
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Details */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* About Section */}
                        <div className="bg-white rounded-2xl shadow-md p-6">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <FiCheckCircle className="text-blue-500" />
                                About {expert.name}
                            </h3>
                            <p className="text-gray-700 leading-relaxed">
                                {expert.bio || 'Experienced automotive professional ready to help you with all your car needs.'}
                            </p>
                        </div>

                        {/* Qualifications Section */}
                        <div className="bg-white rounded-2xl shadow-md p-6">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <FiAward className="text-blue-500" />
                                Qualifications & Certifications
                            </h3>
                            <p className="text-gray-700 leading-relaxed">
                                {expert.qualifications || 'Certified automotive expert with extensive training and experience.'}
                            </p>
                        </div>

                        {/* Services Section */}
                        <div className="bg-white rounded-2xl shadow-md p-6">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Services Offered</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                                        <FiCheckCircle className="text-blue-500" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-1">Vehicle Inspection</h4>
                                        <p className="text-sm text-gray-600">Comprehensive car inspection and evaluation</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                                        <FiCheckCircle className="text-blue-500" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-1">Buying Consultation</h4>
                                        <p className="text-sm text-gray-600">Expert advice on purchasing decisions</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                                        <FiCheckCircle className="text-blue-500" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-1">Selling Guidance</h4>
                                        <p className="text-sm text-gray-600">Help maximize your car's value</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                                        <FiCheckCircle className="text-blue-500" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-1">Maintenance Advice</h4>
                                        <p className="text-sm text-gray-600">Professional maintenance recommendations</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Consultation Form Modal */}
                {showConsultationForm && (
                    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50 p-4">
                        <div className="bg-white p-6 rounded-xl shadow-2xl max-w-md w-full mx-4">
                            <h2 className="text-2xl font-bold mb-4 text-gray-900">
                                Request Consultation
                            </h2>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Preferred Date *
                                    </label>
                                    <input
                                        type="date"
                                        name="consultationDate"
                                        value={formData.consultationDate}
                                        onChange={handleChange}
                                        required
                                        min={new Date().toISOString().split('T')[0]}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Preferred Time *
                                    </label>
                                    <input
                                        type="time"
                                        name="consultationTime"
                                        value={formData.consultationTime}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Message *
                                    </label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={4}
                                        placeholder="Describe what you need help with..."
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div className="flex justify-end space-x-3 pt-4">
                                    <button
                                        type="button"
                                        onClick={() => setShowConsultationForm(false)}
                                        className="px-6 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 focus:outline-none transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={consultationMutation.isLoading}
                                        className="px-6 py-2 text-white bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg hover:shadow-lg hover:shadow-blue-500/30 focus:outline-none disabled:opacity-50 transition-all duration-200"
                                    >
                                        {consultationMutation.isLoading
                                            ? 'Sending...'
                                            : 'Send Request'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ExpertDetail;
