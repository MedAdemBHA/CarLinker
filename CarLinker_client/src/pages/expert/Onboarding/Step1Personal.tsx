import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useAuth } from '@/context/authContext/authContext';
import toast from 'react-hot-toast';

interface Props {
    onNext: () => void;
    onUpdate: (data: any) => void;
}

const Step1Personal = ({ onNext, onUpdate }: Props) => {
    const auth = useAuth();
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        photoUrl: '',
    });

    const mutation = useMutation(
        async (data: any) => {
            const response = await fetch('http://localhost:8083/api/expert/onboarding/step/1', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${auth.token}`,
                },
                body: JSON.stringify(data),
            });
            if (!response.ok) throw new Error('Failed to save');
            return response.json();
        },
        {
            onSuccess: () => {
                toast.success('Personal information saved!');
                onUpdate(formData);
                onNext();
            },
            onError: () => {
                toast.error('Failed to save personal information');
            },
        }
    );

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        mutation.mutate(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Personal Information
            </h3>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                </label>
                <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="John Doe"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                </label>
                <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="+216 12 345 678"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Profile Photo URL
                </label>
                <input
                    type="url"
                    value={formData.photoUrl}
                    onChange={(e) => setFormData({ ...formData, photoUrl: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="https://example.com/photo.jpg"
                />
            </div>

            <div className="flex justify-end pt-4">
                <button
                    type="submit"
                    disabled={mutation.isLoading}
                    className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
                >
                    {mutation.isLoading ? 'Saving...' : 'Save & Continue'}
                </button>
            </div>
        </form>
    );
};

export default Step1Personal;
