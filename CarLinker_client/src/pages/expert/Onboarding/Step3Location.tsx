import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useAuth } from '@/context/authContext/authContext';
import toast from 'react-hot-toast';
import { baseUrl } from '@/apiConfig';

interface Props {
    onNext: () => void;
    onPrev: () => void;
    onUpdate: (data: any) => void;
}

const Step3Location = ({ onNext, onPrev, onUpdate }: Props) => {
    const auth = useAuth();
    const [formData, setFormData] = useState({
        addressLine1: '',
        addressLine2: '',
        city: '',
        state: '',
        postalCode: '',
        country: 'Tunisia',
        latitude: null,
        longitude: null,
        serviceRadiusKm: 50,
    });

    const mutation = useMutation(
        async (data: any) => {
            const response = await fetch('http://localhost:8083/api/expert/onboarding/step/3', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${auth.token}`,
                },
                body: JSON.stringify(data),
            });
            if (!response.ok) throw new Error('Failed');
            return response.json();
        },
        {
            onSuccess: () => {
                toast.success('Location saved!');
                onUpdate(formData);
                onNext();
            },
            onError: () => toast.error('Failed to save'),
        }
    );

    return (
        <form onSubmit={(e) => { e.preventDefault(); mutation.mutate(formData); }} className="space-y-6">
            <h3 className="text-xl font-semibold mb-4">Business Location</h3>
            
            <div>
                <label className="block text-sm font-medium mb-2">Address Line 1 *</label>
                <input type="text" value={formData.addressLine1} onChange={(e) => setFormData({ ...formData, addressLine1: e.target.value })} required className="w-full px-3 py-2 border rounded-md" />
            </div>

            <div>
                <label className="block text-sm font-medium mb-2">Address Line 2</label>
                <input type="text" value={formData.addressLine2} onChange={(e) => setFormData({ ...formData, addressLine2: e.target.value })} className="w-full px-3 py-2 border rounded-md" />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium mb-2">City *</label>
                    <input type="text" value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} required className="w-full px-3 py-2 border rounded-md" />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-2">State</label>
                    <input type="text" value={formData.state} onChange={(e) => setFormData({ ...formData, state: e.target.value })} className="w-full px-3 py-2 border rounded-md" />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium mb-2">Postal Code</label>
                    <input type="text" value={formData.postalCode} onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })} className="w-full px-3 py-2 border rounded-md" />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-2">Country</label>
                    <input type="text" value={formData.country} onChange={(e) => setFormData({ ...formData, country: e.target.value })} className="w-full px-3 py-2 border rounded-md" />
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium mb-2">Service Radius (KM): {formData.serviceRadiusKm}</label>
                <input type="range" min="10" max="100" value={formData.serviceRadiusKm} onChange={(e) => setFormData({ ...formData, serviceRadiusKm: Number(e.target.value) })} className="w-full" />
            </div>

            <div className="flex justify-between pt-4">
                <button type="button" onClick={onPrev} className="px-6 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">Back</button>
                <button type="submit" disabled={mutation.isLoading} className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50">{mutation.isLoading ? 'Saving...' : 'Save & Continue'}</button>
            </div>
        </form>
    );
};

export default Step3Location;
