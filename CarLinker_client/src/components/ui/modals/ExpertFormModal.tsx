import React, { useState, useEffect } from 'react';
import { FiUpload, FiX } from 'react-icons/fi';

interface ExpertFormModalProps {
    show: boolean;
    onClose: () => void;
    onSubmit: (expertData: ExpertFormData) => void;
    expert?: Expert | null;
}

interface ExpertFormData {
    name: string;
    email: string;
    phone: string;
    specialty: string;
    qualifications: string;
    bio: string;
    photoUrl: string;
    yearsOfExperience: number;
}

const ExpertFormModal: React.FC<ExpertFormModalProps> = ({
    show,
    onClose,
    onSubmit,
    expert,
}) => {
    const [formData, setFormData] = useState<ExpertFormData>({
        name: '',
        email: '',
        phone: '',
        specialty: '',
        qualifications: '',
        bio: '',
        photoUrl: '',
        yearsOfExperience: 0,
    });
    const [previewImage, setPreviewImage] = useState<string>('');

    useEffect(() => {
        if (expert) {
            setFormData({
                name: expert.name,
                email: expert.email,
                phone: expert.phone,
                specialty: expert.specialty,
                qualifications: expert.qualifications,
                bio: expert.bio,
                photoUrl: expert.photoUrl || '',
                yearsOfExperience: expert.yearsOfExperience,
            });
            setPreviewImage(expert.photoUrl || '');
        } else {
            setFormData({
                name: '',
                email: '',
                phone: '',
                specialty: '',
                qualifications: '',
                bio: '',
                photoUrl: '',
                yearsOfExperience: 0,
            });
            setPreviewImage('');
        }
    }, [expert, show]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]:
                name === 'yearsOfExperience' ? parseInt(value) || 0 : value,
        }));
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            // For now, create a preview locally but store as URL
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result as string;
                setPreviewImage(base64String);
                // In production, upload file to cloud storage and get URL
                // For now, you can use a placeholder or ask user for image URL
                // setFormData((prev) => ({
                //     ...prev,
                //     photoUrl: uploadedImageUrl,
                // }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemoveImage = () => {
        setFormData((prev) => ({
            ...prev,
            photoUrl: '',
        }));
        setPreviewImage('');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    if (!show) return null;

    return (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50 overflow-y-auto">
            <div className="bg-white p-6 rounded-lg shadow-xl max-w-2xl w-full mx-4 my-8">
                <h2 className="text-2xl font-bold mb-4">
                    {expert ? 'Edit Expert' : 'Add New Expert'}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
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
                            <label className="block text-sm font-medium text-gray-700 mb-1">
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

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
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
                            <label className="block text-sm font-medium text-gray-700 mb-1">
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
                        <label className="block text-sm font-medium text-gray-700 mb-1">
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
                        <label className="block text-sm font-medium text-gray-700 mb-1">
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
                            Expert Photo URL
                        </label>
                        <div className="space-y-3">
                            {previewImage && (
                                <div className="relative inline-block">
                                    <img
                                        src={previewImage}
                                        alt="Preview"
                                        className="h-32 w-32 rounded-lg object-cover border-2 border-blue-300"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleRemoveImage}
                                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                                    >
                                        <FiX className="text-lg" />
                                    </button>
                                </div>
                            )}
                            <input
                                type="url"
                                name="photoUrl"
                                value={formData.photoUrl}
                                onChange={handleChange}
                                placeholder="https://example.com/photo.jpg"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <div className="flex items-center gap-2">
                                <label className="flex items-center gap-2 px-4 py-2 bg-blue-50 border-2 border-dashed border-blue-300 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors">
                                    <FiUpload className="text-blue-600 text-lg" />
                                    <span className="text-sm font-medium text-blue-600">
                                        Preview Image
                                    </span>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageUpload}
                                        className="hidden"
                                    />
                                </label>
                            </div>
                            <p className="text-xs text-gray-500">
                                Enter image URL or upload to preview. Supported formats: JPG, PNG, GIF
                            </p>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Bio *
                        </label>
                        <textarea
                            name="bio"
                            value={formData.bio}
                            onChange={handleChange}
                            required
                            rows={4}
                            placeholder="Brief description of expertise and background..."
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div className="flex justify-end space-x-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 focus:outline-none"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none"
                        >
                            {expert ? 'Update Expert' : 'Add Expert'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ExpertFormModal;
