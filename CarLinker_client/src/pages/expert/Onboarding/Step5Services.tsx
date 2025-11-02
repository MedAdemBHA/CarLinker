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

const Step5Services = ({ onNext, onPrev, onUpdate }: Props) => {
    const auth = useAuth();
    const [services, setServices] = useState([{ serviceName: '', description: '', price: 0, durationMinutes: 60, category: '' }]);

    const mutation = useMutation(
        async (data: any) => {
            const response = await fetch('http://localhost:8083/api/expert/onboarding/step/5', {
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
                toast.success('Services saved!');
                onUpdate({ services });
                onNext();
            },
            onError: () => toast.error('Failed to save'),
        }
    );

    const addService = () => setServices([...services, { serviceName: '', description: '', price: 0, durationMinutes: 60, category: '' }]);
    const removeService = (index: number) => setServices(services.filter((_, i) => i !== index));
    const updateService = (index: number, field: string, value: any) => {
        const updated = [...services];
        updated[index] = { ...updated[index], [field]: value };
        setServices(updated);
    };

    return (
        <form onSubmit={(e) => { e.preventDefault(); mutation.mutate(services); }} className="space-y-6">
            <h3 className="text-xl font-semibold mb-4">Services & Pricing</h3>
            
            {services.map((service, index) => (
                <div key={index} className="border p-4 rounded-md space-y-3">
                    <div className="flex justify-between items-center">
                        <h4 className="font-medium">Service {index + 1}</h4>
                        {services.length > 1 && <button type="button" onClick={() => removeService(index)} className="text-red-600 text-sm">Remove</button>}
                    </div>
                    <input type="text" value={service.serviceName} onChange={(e) => updateService(index, 'serviceName', e.target.value)} placeholder="Service Name *" required className="w-full px-3 py-2 border rounded-md" />
                    <textarea value={service.description} onChange={(e) => updateService(index, 'description', e.target.value)} placeholder="Description" rows={2} className="w-full px-3 py-2 border rounded-md" />
                    <div className="grid grid-cols-3 gap-3">
                        <div>
                            <label className="block text-xs mb-1">Price (DT) *</label>
                            <input type="number" value={service.price} onChange={(e) => updateService(index, 'price', Number(e.target.value))} required min="0" className="w-full px-3 py-2 border rounded-md" />
                        </div>
                        <div>
                            <label className="block text-xs mb-1">Duration (min) *</label>
                            <input type="number" value={service.durationMinutes} onChange={(e) => updateService(index, 'durationMinutes', Number(e.target.value))} required min="15" step="15" className="w-full px-3 py-2 border rounded-md" />
                        </div>
                        <div>
                            <label className="block text-xs mb-1">Category</label>
                            <select value={service.category} onChange={(e) => updateService(index, 'category', e.target.value)} className="w-full px-3 py-2 border rounded-md">
                                <option value="">Select</option>
                                <option value="Diagnostic">Diagnostic</option>
                                <option value="Repair">Repair</option>
                                <option value="Maintenance">Maintenance</option>
                                <option value="Inspection">Inspection</option>
                            </select>
                        </div>
                    </div>
                </div>
            ))}

            <button type="button" onClick={addService} className="text-blue-600 text-sm">+ Add Another Service</button>

            <div className="flex justify-between pt-4">
                <button type="button" onClick={onPrev} className="px-6 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">Back</button>
                <button type="submit" disabled={mutation.isLoading} className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50">{mutation.isLoading ? 'Saving...' : 'Save & Continue'}</button>
            </div>
        </form>
    );
};

export default Step5Services;
