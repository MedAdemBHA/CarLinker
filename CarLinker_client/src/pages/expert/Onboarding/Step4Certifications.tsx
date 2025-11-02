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

const Step4Certifications = ({ onNext, onPrev, onUpdate }: Props) => {
    const auth = useAuth();
    const [certs, setCerts] = useState([{ certificateName: '', issuingOrganization: '', issueDate: '', expiryDate: '', documentUrl: '', description: '' }]);

    const mutation = useMutation(
        async (data: any) => {
            const response = await fetch('http://localhost:8083/api/expert/onboarding/step/4', {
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
                toast.success('Certifications saved!');
                onUpdate({ certifications: certs });
                onNext();
            },
            onError: () => toast.error('Failed to save'),
        }
    );

    const addCert = () => setCerts([...certs, { certificateName: '', issuingOrganization: '', issueDate: '', expiryDate: '', documentUrl: '', description: '' }]);
    const removeCert = (index: number) => setCerts(certs.filter((_, i) => i !== index));
    const updateCert = (index: number, field: string, value: string) => {
        const updated = [...certs];
        updated[index] = { ...updated[index], [field]: value };
        setCerts(updated);
    };

    return (
        <form onSubmit={(e) => { e.preventDefault(); mutation.mutate(certs); }} className="space-y-6">
            <h3 className="text-xl font-semibold mb-4">Certifications</h3>
            
            {certs.map((cert, index) => (
                <div key={index} className="border p-4 rounded-md space-y-3">
                    <div className="flex justify-between items-center">
                        <h4 className="font-medium">Certificate {index + 1}</h4>
                        {certs.length > 1 && <button type="button" onClick={() => removeCert(index)} className="text-red-600 text-sm">Remove</button>}
                    </div>
                    <input type="text" value={cert.certificateName} onChange={(e) => updateCert(index, 'certificateName', e.target.value)} placeholder="Certificate Name *" required className="w-full px-3 py-2 border rounded-md" />
                    <input type="text" value={cert.issuingOrganization} onChange={(e) => updateCert(index, 'issuingOrganization', e.target.value)} placeholder="Issuing Organization" className="w-full px-3 py-2 border rounded-md" />
                    <div className="grid grid-cols-2 gap-3">
                        <input type="date" value={cert.issueDate} onChange={(e) => updateCert(index, 'issueDate', e.target.value)} className="w-full px-3 py-2 border rounded-md" />
                        <input type="date" value={cert.expiryDate} onChange={(e) => updateCert(index, 'expiryDate', e.target.value)} className="w-full px-3 py-2 border rounded-md" />
                    </div>
                    <input type="url" value={cert.documentUrl} onChange={(e) => updateCert(index, 'documentUrl', e.target.value)} placeholder="Document URL" className="w-full px-3 py-2 border rounded-md" />
                </div>
            ))}

            <button type="button" onClick={addCert} className="text-blue-600 text-sm">+ Add Another Certificate</button>

            <div className="flex justify-between pt-4">
                <button type="button" onClick={onPrev} className="px-6 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">Back</button>
                <button type="submit" disabled={mutation.isLoading} className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50">{mutation.isLoading ? 'Saving...' : 'Save & Continue'}</button>
            </div>
        </form>
    );
};

export default Step4Certifications;
