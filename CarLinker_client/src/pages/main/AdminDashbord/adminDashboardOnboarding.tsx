import { useQuery, useMutation } from '@tanstack/react-query';
import { FiTrendingUp } from 'react-icons/fi';
import { useAuth } from '@/context/authContext/authContext';
import { queryClient } from '@/main';
import DashboardLayout from '@/components/ui/dashbord/DashboardLayout';
import toast from 'react-hot-toast';

const AdminDashboardOnboarding = () => {
    const auth = useAuth();

    // Fetch all onboarding records
    const { data: allOnboarding = [], isLoading } = useQuery(['allOnboarding'], async () => {
        const response = await fetch('http://localhost:8083/api/admin/onboarding', {
            headers: { Authorization: `Bearer ${auth.token}` },
        });
        if (!response.ok) throw new Error('Failed to fetch');
        return response.json();
    });

    // Filter pending applications (both AWAITING_APPROVAL and old COMPLETED status)
    const pending = allOnboarding.filter((o: any) => 
        o.status === 'AWAITING_APPROVAL' || o.status === 'COMPLETED'
    );

    const approveMutation = useMutation(
        async (onboardingId: number) => {
            const response = await fetch(`http://localhost:8083/api/admin/onboarding/${onboardingId}/approve`, {
                method: 'POST',
                headers: { Authorization: `Bearer ${auth.token}` },
            });
            if (!response.ok) throw new Error('Failed');
            return response.text();
        },
        {
            onSuccess: () => {
                queryClient.invalidateQueries(['allOnboarding']);
                toast.success('Expert approved with 15-day free trial!');
            },
            onError: (error: any) => toast.error('Failed to approve: ' + error.message),
        }
    );

    const rejectMutation = useMutation(
        async (onboardingId: number) => {
            const response = await fetch(`http://localhost:8083/api/admin/onboarding/${onboardingId}/reject`, {
                method: 'POST',
                headers: { Authorization: `Bearer ${auth.token}` },
            });
            if (!response.ok) throw new Error('Failed');
            return response.text();
        },
        {
            onSuccess: () => {
                queryClient.invalidateQueries(['allOnboarding']);
                toast.success('Application rejected');
            },
            onError: (error: any) => toast.error('Failed to reject: ' + error.message),
        }
    );

    if (isLoading) return <div className="p-8">Loading...</div>;

    return (
        <DashboardLayout>
            <div className="p-8 space-y-6">
                {/* Page Header */}
                <div className="mb-6">
                    <h1 className="text-3xl font-bold text-gray-900">Expert Applications</h1>
                    <p className="text-gray-500 mt-1">Review and approve expert onboarding applications</p>
                </div>

                {/* Statistics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                                    <FiTrendingUp className="text-2xl text-white" />
                                </div>
                            </div>
                            <p className="text-4xl font-bold mb-2">{allOnboarding.length}</p>
                            <p className="text-white/90 text-sm font-medium">Total</p>
                        </div>
                        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full"></div>
                    </div>
                    <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                                    <FiTrendingUp className="text-2xl text-white" />
                                </div>
                            </div>
                            <p className="text-4xl font-bold mb-2">{pending.length}</p>
                            <p className="text-white/90 text-sm font-medium">Pending</p>
                        </div>
                        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full"></div>
                    </div>
                    <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                                    <FiTrendingUp className="text-2xl text-white" />
                                </div>
                            </div>
                            <p className="text-4xl font-bold mb-2">{allOnboarding.filter((o: any) => o.status === 'APPROVED').length}</p>
                            <p className="text-white/90 text-sm font-medium">Approved</p>
                        </div>
                        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full"></div>
                    </div>
                    <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                                    <FiTrendingUp className="text-2xl text-white" />
                                </div>
                            </div>
                            <p className="text-4xl font-bold mb-2">{allOnboarding.filter((o: any) => o.status === 'REJECTED').length}</p>
                            <p className="text-white/90 text-sm font-medium">Rejected</p>
                        </div>
                        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full"></div>
                    </div>
                </div>

                {/* Pending Applications */}
                <div className="mb-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">
                        Pending Applications ({pending.length})
                    </h2>
                </div>

                {pending.length === 0 ? (
                    <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500 mb-6">
                        <p>No pending applications</p>
                    </div>
                ) : (
                    <div className="grid gap-6 mb-6">
                        {pending.map((onboarding: any) => (
                            <div key={onboarding.id} className="bg-white rounded-lg shadow p-6">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h4 className="text-xl font-semibold">Expert ID: {onboarding.expertId}</h4>
                                        <p className="text-sm text-gray-600 mt-1">
                                            Submitted: {new Date(onboarding.completedAt).toLocaleDateString()}
                                        </p>
                                        <div className="mt-4 space-y-2">
                                            <p className="text-sm">
                                                <span className="font-medium">Status:</span> {onboarding.status}
                                            </p>
                                            <p className="text-sm">
                                                <span className="font-medium">Steps Completed:</span>
                                                {onboarding.personalInfoCompleted && ' Personal ✓'}
                                                {onboarding.experienceCompleted && ' Experience ✓'}
                                                {onboarding.locationCompleted && ' Location ✓'}
                                                {onboarding.certificationsCompleted && ' Certifications ✓'}
                                                {onboarding.servicesCompleted && ' Services ✓'}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex gap-3">
                                        <button
                                            onClick={() => approveMutation.mutate(onboarding.id)}
                                            disabled={approveMutation.isLoading}
                                            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50"
                                        >
                                            Approve (15-day trial)
                                        </button>
                                        <button
                                            onClick={() => rejectMutation.mutate(onboarding.id)}
                                            disabled={rejectMutation.isLoading}
                                            className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50"
                                        >
                                            Reject
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* All Applications */}
                <div className="mb-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">
                        All Applications ({allOnboarding.length})
                    </h2>
                </div>

                <div className="grid gap-6">
                    {allOnboarding.map((onboarding: any) => (
                        <div key={onboarding.id} className="bg-white rounded-lg shadow p-6">
                            <div className="flex justify-between items-start">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3">
                                        <h4 className="text-xl font-semibold">Expert ID: {onboarding.expertId}</h4>
                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                            onboarding.status === 'APPROVED' ? 'bg-green-100 text-green-800' :
                                            onboarding.status === 'REJECTED' ? 'bg-red-100 text-red-800' :
                                            onboarding.status === 'AWAITING_APPROVAL' || onboarding.status === 'COMPLETED' ? 'bg-yellow-100 text-yellow-800' :
                                            'bg-gray-100 text-gray-800'
                                        }`}>
                                            {onboarding.status}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-600 mt-1">
                                        Submitted: {onboarding.completedAt ? new Date(onboarding.completedAt).toLocaleDateString() : 'Not completed'}
                                    </p>
                                    <div className="mt-4 space-y-2">
                                        <p className="text-sm">
                                            <span className="font-medium">Steps Completed:</span>
                                            {onboarding.personalInfoCompleted && ' Personal ✓'}
                                            {onboarding.experienceCompleted && ' Experience ✓'}
                                            {onboarding.locationCompleted && ' Location ✓'}
                                            {onboarding.certificationsCompleted && ' Certifications ✓'}
                                            {onboarding.servicesCompleted && ' Services ✓'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </DashboardLayout>
    );
};

export default AdminDashboardOnboarding;
