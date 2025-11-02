import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { FiTrendingUp } from 'react-icons/fi';
import { useAuth } from '@/context/authContext/authContext';
import { queryClient } from '@/main';
import DashboardLayout from '@/components/ui/dashbord/DashboardLayout';
import toast from 'react-hot-toast';

// Note: Create these services in subscriptionServices.ts
interface SubscriptionDto {
    id?: number;
    expertId: number;
    expertName?: string;
    expertEmail?: string;
    status: 'ACTIVE' | 'PENDING' | 'EXPIRED' | 'CANCELLED' | 'SUSPENDED';
    monthlyFee: number;
    startDate?: string;
    expiryDate?: string;
    lastPaymentDate?: string;
    nextPaymentDate?: string;
    totalPaid?: number;
}

const AdminDashboardSubscriptions = () => {
    const auth = useAuth();
    const token = auth.token || '';
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [selectedExpert, setSelectedExpert] = useState<number | null>(null);
    const [monthlyFee, setMonthlyFee] = useState(30);
    const [durationMonths, setDurationMonths] = useState(1);

    // Placeholder - implement actual API calls
    const { data: subscriptions = [], isLoading } = useQuery(['subscriptions'], async () => {
        const response = await fetch('http://localhost:8083/api/admin/subscriptions', {
            headers: { Authorization: `Bearer ${token}` },
        });
        if (!response.ok) throw new Error('Failed to fetch subscriptions');
        return response.json();
    });

    const { data: experts = [] } = useQuery(['allExperts'], async () => {
        const response = await fetch('http://localhost:8083/api/experts', {
            headers: { Authorization: `Bearer ${token}` },
        });
        if (!response.ok) throw new Error('Failed to fetch experts');
        return response.json();
    });

    const createMutation = useMutation(
        async (data: any) => {
            const response = await fetch('http://localhost:8083/api/admin/subscriptions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(data),
            });
            if (!response.ok) throw new Error('Failed to create subscription');
            return response.json();
        },
        {
            onSuccess: () => {
                queryClient.invalidateQueries(['subscriptions']);
                toast.success('Subscription created successfully!');
                setShowCreateModal(false);
                resetForm();
            },
            onError: (error: any) => {
                toast.error(error.message || 'Failed to create subscription');
            },
        }
    );

    const updateStatusMutation = useMutation(
        async ({ id, status }: { id: number; status: string }) => {
            const response = await fetch(`http://localhost:8083/api/admin/subscriptions/${id}/status?status=${status}`, {
                method: 'PUT',
                headers: { Authorization: `Bearer ${token}` },
            });
            if (!response.ok) throw new Error('Failed to update status');
            return response.text();
        },
        {
            onSuccess: () => {
                queryClient.invalidateQueries(['subscriptions']);
                toast.success('Status updated successfully!');
            },
            onError: (error: any) => {
                toast.error(error.message || 'Failed to update status');
            },
        }
    );

    const resetForm = () => {
        setSelectedExpert(null);
        setMonthlyFee(30);
        setDurationMonths(1);
    };

    const handleCreateSubscription = () => {
        if (!selectedExpert) {
            toast.error('Please select an expert');
            return;
        }

        createMutation.mutate({
            expertId: selectedExpert,
            monthlyFee,
            durationMonths,
        });
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'ACTIVE':
                return 'bg-green-100 text-green-800';
            case 'PENDING':
                return 'bg-yellow-100 text-yellow-800';
            case 'EXPIRED':
                return 'bg-red-100 text-red-800';
            case 'CANCELLED':
                return 'bg-gray-100 text-gray-800';
            case 'SUSPENDED':
                return 'bg-orange-100 text-orange-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="text-xl">Loading subscriptions...</div>
            </div>
        );
    }

    return (
        <DashboardLayout>
            <div className="p-8 space-y-6">
                {/* Page Header */}
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Subscriptions</h1>
                        <p className="text-gray-500 mt-1">Manage expert subscriptions and payments</p>
                    </div>
                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 font-medium"
                    >
                        Create Subscription
                    </button>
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
                            <p className="text-4xl font-bold mb-2">{subscriptions.length}</p>
                            <p className="text-white/90 text-sm font-medium">Total Subscriptions</p>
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
                            <p className="text-4xl font-bold mb-2">{subscriptions.filter((s: SubscriptionDto) => s.status === 'ACTIVE').length}</p>
                            <p className="text-white/90 text-sm font-medium">Active</p>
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
                            <p className="text-4xl font-bold mb-2">{subscriptions.filter((s: SubscriptionDto) => s.status === 'PENDING').length}</p>
                            <p className="text-white/90 text-sm font-medium">Pending</p>
                        </div>
                        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full"></div>
                    </div>
                    <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                                    <FiTrendingUp className="text-2xl text-white" />
                                </div>
                            </div>
                            <p className="text-4xl font-bold mb-2">{subscriptions.filter((s: SubscriptionDto) => s.status === 'ACTIVE').reduce((sum: number, s: SubscriptionDto) => sum + s.monthlyFee, 0)} DT</p>
                            <p className="text-white/90 text-sm font-medium">Monthly Revenue</p>
                        </div>
                        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full"></div>
                    </div>
                </div>

                {/* Subscriptions Table */}
                <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
                    <div className="p-6 border-b border-gray-100">
                        <h2 className="text-xl font-bold text-gray-900">All Subscriptions</h2>
                    </div>
                    <table className="min-w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                    Expert
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                    Status
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                    Monthly Fee
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                    Expiry Date
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                    Total Paid
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {subscriptions.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-4 text-center text-gray-500">
                                        No subscriptions found. Create one to get started.
                                    </td>
                                </tr>
                            ) : (
                                subscriptions.map((subscription: SubscriptionDto) => (
                                    <tr key={subscription.id}>
                                        <td className="px-6 py-4">
                                            <div>
                                                <div className="font-medium text-gray-900">
                                                    {subscription.expertName}
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    {subscription.expertEmail}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span
                                                className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(
                                                    subscription.status
                                                )}`}
                                            >
                                                {subscription.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-900">
                                            {subscription.monthlyFee} DT
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-900">
                                            {subscription.expiryDate
                                                ? new Date(subscription.expiryDate).toLocaleDateString()
                                                : 'N/A'}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-900">
                                            {subscription.totalPaid || 0} DT
                                        </td>
                                        <td className="px-6 py-4 text-sm">
                                            <select
                                                onChange={(e) =>
                                                    updateStatusMutation.mutate({
                                                        id: subscription.id!,
                                                        status: e.target.value,
                                                    })
                                                }
                                                className="border rounded px-2 py-1"
                                                defaultValue={subscription.status}
                                            >
                                                <option value="ACTIVE">Activate</option>
                                                <option value="SUSPENDED">Suspend</option>
                                                <option value="CANCELLED">Cancel</option>
                                            </select>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Create Subscription Modal */}
                {showCreateModal && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                        <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
                            <h2 className="text-2xl font-bold mb-4">Create Subscription</h2>
                            
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Select Expert *
                                    </label>
                                    <select
                                        value={selectedExpert || ''}
                                        onChange={(e) => setSelectedExpert(Number(e.target.value))}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                    >
                                        <option value="">-- Select Expert --</option>
                                        {experts.map((expert: any) => (
                                            <option key={expert.id} value={expert.id}>
                                                {expert.name} ({expert.email})
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Monthly Fee (DT) *
                                    </label>
                                    <input
                                        type="number"
                                        value={monthlyFee}
                                        onChange={(e) => setMonthlyFee(Number(e.target.value))}
                                        min="1"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Duration (Months) *
                                    </label>
                                    <input
                                        type="number"
                                        value={durationMonths}
                                        onChange={(e) => setDurationMonths(Number(e.target.value))}
                                        min="1"
                                        max="12"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                    />
                                </div>

                                <div className="bg-blue-50 p-3 rounded">
                                    <p className="text-sm text-blue-800">
                                        Total: {monthlyFee * durationMonths} DT for {durationMonths} month(s)
                                    </p>
                                </div>
                            </div>

                            <div className="flex justify-end space-x-3 mt-6">
                                <button
                                    onClick={() => {
                                        setShowCreateModal(false);
                                        resetForm();
                                    }}
                                    className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleCreateSubscription}
                                    disabled={createMutation.isLoading}
                                    className="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:opacity-50"
                                >
                                    {createMutation.isLoading ? 'Creating...' : 'Create Subscription'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
};

export default AdminDashboardSubscriptions;
