import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { FiEdit2 } from 'react-icons/fi';
import {
    getMyExpertProfile,
    updateMyExpertProfile,
} from '@/api/services/expertProfileServices';
import { ExpertDto } from '@/api/services/expertServices';
import { useAuth } from '@/context/authContext/authContext';
import { queryClient } from '@/main';
import ExpertLayout from '@/components/ui/dashbord/ExpertLayout';
import toast from 'react-hot-toast';

const ExpertProfile = () => {
    const auth = useAuth();
    const token = auth.token || '';
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState<ExpertDto>({
        name: '',
        email: '',
        phone: '',
        specialty: '',
        qualifications: '',
        bio: '',
        photoUrl: '',
        yearsOfExperience: 0,
    });

    const { data: expertProfile, isLoading } = useQuery(
        ['myExpertProfile'],
        () => getMyExpertProfile(token),
        {
            enabled: !!token,
            onSuccess: (data) => {
                setFormData(data);
            },
            onError: (error: any) => {
                toast.error(error.message || 'Failed to load profile', {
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

    const updateMutation = useMutation(
        (data: ExpertDto) => updateMyExpertProfile(token, data),
        {
            onSuccess: () => {
                queryClient.invalidateQueries(['myExpertProfile']);
                toast.success('Profile updated successfully!', {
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
                setIsEditing(false);
            },
            onError: (error: any) => {
                toast.error(error.message || 'Failed to update profile', {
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

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]:
                name === 'yearsOfExperience' ? parseInt(value) || 0 : value,
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updateMutation.mutate(formData);
    };

    const handleCancel = () => {
        if (expertProfile) {
            setFormData(expertProfile);
        }
        setIsEditing(false);
    };

    if (isLoading) {
        return (
            <ExpertLayout>
                <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                        <p className="mt-4 text-gray-600">Loading profile...</p>
                    </div>
                </div>
            </ExpertLayout>
        );
    }

    return (
        <ExpertLayout>
            <div className="p-8 space-y-6">
                {/* Page Header */}
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
                        <p className="text-gray-500 mt-1">Manage your expert profile information</p>
                    </div>
                    {!isEditing && (
                        <button
                            onClick={() => setIsEditing(true)}
                            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 font-medium flex items-center gap-2"
                        >
                            <FiEdit2 className="text-lg" />
                            Edit Profile
                        </button>
                    )}
                </div>

                {/* Profile Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                    {isEditing ? (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Name *
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Email *
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Phone *
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Years of Experience *
                                    </label>
                                    <input
                                        type="number"
                                        name="yearsOfExperience"
                                        value={formData.yearsOfExperience}
                                        onChange={handleChange}
                                        required
                                        min="0"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Specialty *
                                </label>
                                <input
                                    type="text"
                                    name="specialty"
                                    value={formData.specialty}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g., Engine Specialist, Electrical Systems"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Qualifications *
                                </label>
                                <input
                                    type="text"
                                    name="qualifications"
                                    value={formData.qualifications}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g., ASE Certified, Master Technician"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Photo URL
                                </label>
                                <input
                                    type="url"
                                    name="photoUrl"
                                    value={formData.photoUrl || ''}
                                    onChange={handleChange}
                                    placeholder="https://example.com/photo.jpg"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Bio *
                                </label>
                                <textarea
                                    name="bio"
                                    value={formData.bio}
                                    onChange={handleChange}
                                    required
                                    rows={6}
                                    placeholder="Brief description of your expertise and background..."
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div className="flex justify-end space-x-3 pt-4">
                                <button
                                    type="button"
                                    onClick={handleCancel}
                                    className="px-6 py-3 text-gray-700 bg-gray-200 rounded-xl hover:bg-gray-300 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={updateMutation.isLoading}
                                    className="px-6 py-3 text-white bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl hover:shadow-lg transition-all duration-200 disabled:opacity-50"
                                >
                                    {updateMutation.isLoading
                                        ? 'Saving...'
                                        : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    ) : (
                        <div className="space-y-8">
                            {/* Profile Photo */}
                            {expertProfile?.photoUrl && (
                                <div className="flex justify-center">
                                    <div className="relative">
                                        <img
                                            src={expertProfile.photoUrl}
                                            alt={expertProfile.name}
                                            className="w-32 h-32 rounded-full object-cover ring-4 ring-blue-100"
                                        />
                                        <div className="absolute bottom-0 right-0 w-8 h-8 bg-green-500 rounded-full border-4 border-white"></div>
                                    </div>
                                </div>
                            )}

                            {/* Info Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-gray-50 p-4 rounded-xl">
                                    <h3 className="text-sm font-medium text-gray-500 mb-1">Name</h3>
                                    <p className="text-lg font-semibold text-gray-900">
                                        {expertProfile?.name}
                                    </p>
                                </div>
                                <div className="bg-gray-50 p-4 rounded-xl">
                                    <h3 className="text-sm font-medium text-gray-500 mb-1">Email</h3>
                                    <p className="text-lg font-semibold text-gray-900">
                                        {expertProfile?.email}
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-gray-50 p-4 rounded-xl">
                                    <h3 className="text-sm font-medium text-gray-500 mb-1">Phone</h3>
                                    <p className="text-lg font-semibold text-gray-900">
                                        {expertProfile?.phone}
                                    </p>
                                </div>
                                <div className="bg-gray-50 p-4 rounded-xl">
                                    <h3 className="text-sm font-medium text-gray-500 mb-1">
                                        Years of Experience
                                    </h3>
                                    <p className="text-lg font-semibold text-gray-900">
                                        {expertProfile?.yearsOfExperience} years
                                    </p>
                                </div>
                            </div>

                            <div className="bg-gray-50 p-4 rounded-xl">
                                <h3 className="text-sm font-medium text-gray-500 mb-1">Specialty</h3>
                                <p className="text-lg font-semibold text-gray-900">
                                    {expertProfile?.specialty}
                                </p>
                            </div>

                            <div className="bg-gray-50 p-4 rounded-xl">
                                <h3 className="text-sm font-medium text-gray-500 mb-1">
                                    Qualifications
                                </h3>
                                <p className="text-lg font-semibold text-gray-900">
                                    {expertProfile?.qualifications}
                                </p>
                            </div>

                            <div className="bg-gray-50 p-4 rounded-xl">
                                <h3 className="text-sm font-medium text-gray-500 mb-1">Bio</h3>
                                <p className="text-gray-900 leading-relaxed">
                                    {expertProfile?.bio}
                                </p>
                            </div>

                            <div className="bg-gray-50 p-4 rounded-xl">
                                <h3 className="text-sm font-medium text-gray-500 mb-2">Status</h3>
                                <span
                                    className={`inline-flex items-center px-4 py-2 rounded-xl text-sm font-medium ${
                                        expertProfile?.isActive
                                            ? 'bg-green-100 text-green-800'
                                            : 'bg-red-100 text-red-800'
                                    }`}
                                >
                                    {expertProfile?.isActive ? 'Active' : 'Inactive'}
                                </span>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </ExpertLayout>
    );
};

export default ExpertProfile;
