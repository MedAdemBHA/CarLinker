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

const Step2Experience = ({ onNext, onPrev, onUpdate }: Props) => {
    const auth = useAuth();
    const [formData, setFormData] = useState({
        yearsOfExperience: 0,
        specialty: '',
        qualifications: '',
        bio: '',
    });

    const mutation = useMutation(
        async (data: any) => {
            const response = await fetch('http://localhost:8083/api/expert/onboarding/step/2', {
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
                toast.success('Experience saved!');
                onUpdate(formData);
                onNext();
            },
            onError: () => toast.error('Failed to save'),
        }
    );

    return (
        <form onSubmit={(e) => { e.preventDefault(); mutation.mutate(formData); }} className="space-y-6">
            <h3 className="text-xl font-semibold mb-4">Professional Experience</h3>
            
            <div>
                <label className="block text-sm font-medium mb-2">Years of Experience *</label>
                <input type="number" value={formData.yearsOfExperience} onChange={(e) => setFormData({ ...formData, yearsOfExperience: Number(e.target.value) })} required min="0" className="w-full px-3 py-2 border rounded-md" />
            </div>

            <div>
                <label className="block text-sm font-medium mb-2">Specialty *</label>
                <input type="text" value={formData.specialty} onChange={(e) => setFormData({ ...formData, specialty: e.target.value })} required className="w-full px-3 py-2 border rounded-md" placeholder="Engine Diagnostics, Electrical Systems, etc." />
            </div>

            <div>
                <label className="block text-sm font-medium mb-2">Qualifications *</label>
                <textarea value={formData.qualifications} onChange={(e) => setFormData({ ...formData, qualifications: e.target.value })} required rows={3} className="w-full px-3 py-2 border rounded-md" placeholder="ASE Certified, Manufacturer Training, etc." />
            </div>

            <div>
                <label className="block text-sm font-medium mb-2">Bio *</label>
                <textarea value={formData.bio} onChange={(e) => setFormData({ ...formData, bio: e.target.value })} required rows={4} className="w-full px-3 py-2 border rounded-md" placeholder="Tell customers about your experience..." />
            </div>

            <div className="flex justify-between pt-4">
                <button type="button" onClick={onPrev} className="px-6 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">Back</button>
                <button type="submit" disabled={mutation.isLoading} className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50">{mutation.isLoading ? 'Saving...' : 'Save & Continue'}</button>
            </div>
        </form>
    );
};

export default Step2Experience;
