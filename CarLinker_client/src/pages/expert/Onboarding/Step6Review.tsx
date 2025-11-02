import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/authContext/authContext';
import toast from 'react-hot-toast';
import { baseUrl } from '@/apiConfig';

interface Props {
    onPrev: () => void;
    data: any;
}

const Step6Review = ({ onPrev }: Props) => {
    const auth = useAuth();
    const navigate = useNavigate();

    const mutation = useMutation(
        async () => {
            const response = await fetch('http://localhost:8083/api/expert/onboarding/complete', {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${auth.token}`,
                },
            });
            if (!response.ok) throw new Error('Failed');
            return response.json();
        },
        {
            onSuccess: () => {
                toast.success('Onboarding submitted! Awaiting admin approval.');
                navigate('/expert/profile');
            },
            onError: () => toast.error('Failed to complete onboarding'),
        }
    );

    return (
        <div className="space-y-6">
            <h3 className="text-xl font-semibold mb-4">Review & Complete</h3>
            
            <div className="bg-blue-50 p-4 rounded-md">
                <p className="text-sm text-blue-800">
                    You've completed all onboarding steps! Submit your application for admin review.
                </p>
            </div>

            <div className="space-y-4">
                <div>
                    <h4 className="font-medium mb-2">What happens next?</h4>
                    <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                        <li>Admin will review your application</li>
                        <li>Upon approval, you'll get a 15-day FREE trial</li>
                        <li>You'll appear in expert listings</li>
                        <li>Customers can request consultations</li>
                        <li>After trial, admin will assign a paid subscription</li>
                    </ul>
                </div>

                <div className="border-t pt-4">
                    <label className="flex items-center space-x-2">
                        <input type="checkbox" required className="w-4 h-4" />
                        <span className="text-sm">I agree to the terms and conditions</span>
                    </label>
                </div>
            </div>

            <div className="flex justify-between pt-4">
                <button type="button" onClick={onPrev} className="px-6 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">Back</button>
                <button onClick={() => mutation.mutate()} disabled={mutation.isLoading} className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50">{mutation.isLoading ? 'Submitting...' : 'Submit Application'}</button>
            </div>
        </div>
    );
};

export default Step6Review;
