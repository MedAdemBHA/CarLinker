import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { FiTrendingUp, FiCalendar, FiCheck, FiClock } from 'react-icons/fi';
import { useAuth } from '@/context/authContext/authContext';
import { queryClient } from '@/main';
import ExpertLayout from '@/components/ui/dashbord/ExpertLayout';
import toast from 'react-hot-toast';

interface Reservation {
    id: number;
    userId: number;
    userName: string;
    userEmail: string;
    expertId: number;
    serviceType: string;
    scheduledDate: string;
    scheduledTime: string;
    status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED' | 'NO_SHOW';
    notes?: string;
    createdAt: string;
}

const ExpertReservations = () => {
    const auth = useAuth();
    const [filter, setFilter] = useState<'ALL' | 'PENDING' | 'CONFIRMED' | 'COMPLETED'>('PENDING');
    const [typeFilter, setTypeFilter] = useState<'ALL' | 'REMOTE' | 'GARAGE' | 'TEST_DRIVE'>('ALL');

    // Fetch reservations for this expert
    const { data: reservations = [], isLoading } = useQuery(['expertReservations'], async () => {
        const response = await fetch(`http://localhost:8083/api/expert/reservations`, {
            headers: { Authorization: `Bearer ${auth.token}` },
        });
        if (!response.ok) throw new Error('Failed to fetch reservations');
        return response.json();
    });

    // Approve reservation
    const approveMutation = useMutation(
        async (reservationId: number) => {
            const response = await fetch(`http://localhost:8083/api/expert/reservations/${reservationId}/approve`, {
                method: 'PUT',
                headers: { Authorization: `Bearer ${auth.token}` },
            });
            if (!response.ok) throw new Error('Failed to approve');
            return response.json();
        },
        {
            onSuccess: () => {
                queryClient.invalidateQueries(['expertReservations']);
                toast.success('Reservation approved!');
            },
            onError: () => toast.error('Failed to approve reservation'),
        }
    );

    // Reject reservation
    const rejectMutation = useMutation(
        async (reservationId: number) => {
            const response = await fetch(`http://localhost:8083/api/expert/reservations/${reservationId}/reject`, {
                method: 'PUT',
                headers: { Authorization: `Bearer ${auth.token}` },
            });
            if (!response.ok) throw new Error('Failed to reject');
            return response.json();
        },
        {
            onSuccess: () => {
                queryClient.invalidateQueries(['expertReservations']);
                toast.success('Reservation rejected');
            },
            onError: () => toast.error('Failed to reject reservation'),
        }
    );

    // Complete reservation
    const completeMutation = useMutation(
        async (reservationId: number) => {
            const response = await fetch(`http://localhost:8083/api/expert/reservations/${reservationId}/complete`, {
                method: 'PUT',
                headers: { Authorization: `Bearer ${auth.token}` },
            });
            if (!response.ok) throw new Error('Failed to complete');
            return response.json();
        },
        {
            onSuccess: () => {
                queryClient.invalidateQueries(['expertReservations']);
                toast.success('Reservation marked as completed!');
            },
            onError: () => toast.error('Failed to complete reservation'),
        }
    );

    const filteredReservations = reservations.filter((r: Reservation) => {
        const statusMatch = filter === 'ALL' ? true : r.status === filter;
        const typeMatch = typeFilter === 'ALL' ? true : (r as any).inspectionType === typeFilter;
        return statusMatch && typeMatch;
    });

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'PENDING': return 'bg-yellow-100 text-yellow-800';
            case 'CONFIRMED': return 'bg-green-100 text-green-800';
            case 'CANCELLED': return 'bg-red-100 text-red-800';
            case 'COMPLETED': return 'bg-blue-100 text-blue-800';
            case 'NO_SHOW': return 'bg-gray-100 text-gray-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    if (isLoading) {
        return (
            <ExpertLayout>
                <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                        <p className="mt-4 text-gray-600">Loading reservations...</p>
                    </div>
                </div>
            </ExpertLayout>
        );
    }

    return (
        <ExpertLayout>
            <div className="p-8 space-y-6">
                {/* Page Header */}
                <div className="mb-6">
                    <h1 className="text-3xl font-bold text-gray-900">Reservations</h1>
                    <p className="text-gray-500 mt-1">Manage your consultation bookings</p>
                </div>

                {/* Statistics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                                    <FiCalendar className="text-2xl text-white" />
                                </div>
                            </div>
                            <p className="text-4xl font-bold mb-2">{reservations.length}</p>
                            <p className="text-white/90 text-sm font-medium">Total</p>
                        </div>
                        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full"></div>
                    </div>
                    <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                                    <FiClock className="text-2xl text-white" />
                                </div>
                            </div>
                            <p className="text-4xl font-bold mb-2">{reservations.filter((r: Reservation) => r.status === 'PENDING').length}</p>
                            <p className="text-white/90 text-sm font-medium">Pending</p>
                        </div>
                        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full"></div>
                    </div>
                    <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                                    <FiCheck className="text-2xl text-white" />
                                </div>
                            </div>
                            <p className="text-4xl font-bold mb-2">{reservations.filter((r: Reservation) => r.status === 'CONFIRMED').length}</p>
                            <p className="text-white/90 text-sm font-medium">Confirmed</p>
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
                            <p className="text-4xl font-bold mb-2">{reservations.filter((r: Reservation) => r.status === 'COMPLETED').length}</p>
                            <p className="text-white/90 text-sm font-medium">Completed</p>
                        </div>
                        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full"></div>
                    </div>
                </div>

                {/* Inspection Type Tabs */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 mb-4">
                    <div className="flex border-b border-gray-100">
                        <button
                            onClick={() => setTypeFilter('ALL')}
                            className={`px-6 py-3 font-medium transition-colors ${
                                typeFilter === 'ALL'
                                    ? 'border-b-2 border-blue-600 text-blue-600'
                                    : 'text-gray-600 hover:text-gray-900'
                            }`}
                        >
                            All Types
                        </button>
                        <button
                            onClick={() => setTypeFilter('REMOTE')}
                            className={`px-6 py-3 font-medium ${
                                typeFilter === 'REMOTE'
                                    ? 'border-b-2 border-green-600 text-green-600'
                                    : 'text-gray-600 hover:text-gray-900'
                            }`}
                        >
                            🏠 Remote Inspection
                        </button>
                        <button
                            onClick={() => setTypeFilter('GARAGE')}
                            className={`px-6 py-3 font-medium ${
                                typeFilter === 'GARAGE'
                                    ? 'border-b-2 border-green-600 text-green-600'
                                    : 'text-gray-600 hover:text-gray-900'
                            }`}
                        >
                            🔧 Garage Inspection
                        </button>
                        <button
                            onClick={() => setTypeFilter('TEST_DRIVE')}
                            className={`px-6 py-3 font-medium ${
                                typeFilter === 'TEST_DRIVE'
                                    ? 'border-b-2 border-green-600 text-green-600'
                                    : 'text-gray-600 hover:text-gray-900'
                            }`}
                        >
                            🚗 Test Drive
                        </button>
                    </div>
                </div>

                {/* Status Filter Tabs */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 mb-6">
                    <div className="flex border-b border-gray-100">
                        <button
                            onClick={() => setFilter('PENDING')}
                            className={`px-6 py-3 font-medium ${
                                filter === 'PENDING'
                                    ? 'border-b-2 border-blue-600 text-blue-600'
                                    : 'text-gray-600 hover:text-gray-900'
                            }`}
                        >
                            Pending ({reservations.filter((r: Reservation) => r.status === 'PENDING').length})
                        </button>
                        <button
                            onClick={() => setFilter('CONFIRMED')}
                            className={`px-6 py-3 font-medium ${
                                filter === 'CONFIRMED'
                                    ? 'border-b-2 border-blue-600 text-blue-600'
                                    : 'text-gray-600 hover:text-gray-900'
                            }`}
                        >
                            Confirmed ({reservations.filter((r: Reservation) => r.status === 'CONFIRMED').length})
                        </button>
                        <button
                            onClick={() => setFilter('COMPLETED')}
                            className={`px-6 py-3 font-medium ${
                                filter === 'COMPLETED'
                                    ? 'border-b-2 border-blue-600 text-blue-600'
                                    : 'text-gray-600 hover:text-gray-900'
                            }`}
                        >
                            Completed ({reservations.filter((r: Reservation) => r.status === 'COMPLETED').length})
                        </button>
                        <button
                            onClick={() => setFilter('ALL')}
                            className={`px-6 py-3 font-medium ${
                                filter === 'ALL'
                                    ? 'border-b-2 border-blue-600 text-blue-600'
                                    : 'text-gray-600 hover:text-gray-900'
                            }`}
                        >
                            All ({reservations.length})
                        </button>
                    </div>
                </div>

                {/* Reservations List */}
                {filteredReservations.length === 0 ? (
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center text-gray-500">
                        <p>No {filter.toLowerCase()} reservations</p>
                    </div>
                ) : (
                    <div className="grid gap-4">
                        {filteredReservations.map((reservation: Reservation) => (
                            <div key={reservation.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
                                <div className="flex justify-between items-start">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className="text-xl font-semibold">{reservation.userName}</h3>
                                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(reservation.status)}`}>
                                                {reservation.status}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-600 mb-1">
                                            <strong>Email:</strong> {reservation.userEmail}
                                        </p>
                                        <p className="text-sm text-gray-600 mb-1">
                                            <strong>Type:</strong> {
                                                (reservation as any).inspectionType === 'REMOTE' ? '🏠 Remote Inspection' :
                                                (reservation as any).inspectionType === 'GARAGE' ? '🔧 Garage Inspection' :
                                                (reservation as any).inspectionType === 'TEST_DRIVE' ? '🚗 Test Drive' :
                                                'Consultation'
                                            }
                                        </p>
                                        {(reservation as any).carLocation && (
                                            <p className="text-sm text-gray-600 mb-1">
                                                <strong>Location:</strong> {(reservation as any).carLocation}
                                            </p>
                                        )}
                                        <p className="text-sm text-gray-600 mb-1">
                                            <strong>Date:</strong> {new Date(reservation.scheduledDate).toLocaleDateString()} at {reservation.scheduledTime}
                                        </p>
                                        {reservation.notes && (
                                            <p className="text-sm text-gray-600 mt-2">
                                                <strong>Notes:</strong> {reservation.notes}
                                            </p>
                                        )}
                                        <p className="text-xs text-gray-400 mt-2">
                                            Requested: {new Date(reservation.createdAt).toLocaleString()}
                                        </p>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex gap-2 ml-4">
                                        {reservation.status === 'PENDING' && (
                                            <>
                                                <button
                                                    onClick={() => approveMutation.mutate(reservation.id)}
                                                    disabled={approveMutation.isLoading}
                                                    className="px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 disabled:opacity-50"
                                                >
                                                    Approve
                                                </button>
                                                <button
                                                    onClick={() => rejectMutation.mutate(reservation.id)}
                                                    disabled={rejectMutation.isLoading}
                                                    className="px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 disabled:opacity-50"
                                                >
                                                    Reject
                                                </button>
                                            </>
                                        )}
                                        {reservation.status === 'CONFIRMED' && (
                                            <button
                                                onClick={() => completeMutation.mutate(reservation.id)}
                                                disabled={completeMutation.isLoading}
                                                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 disabled:opacity-50"
                                            >
                                                Mark as Completed
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </ExpertLayout>
    );
};

export default ExpertReservations;
