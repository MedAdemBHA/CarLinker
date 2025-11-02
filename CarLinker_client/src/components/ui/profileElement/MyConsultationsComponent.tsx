import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import {
    getMyConsultations,
    deleteConsultation,
    ConsultationStatus,
} from '@/api/services/consultationServices';
import { useAuth } from '@/context/authContext/authContext';
import { queryClient } from '@/main';
import toast from 'react-hot-toast';

const MyConsultationsComponent = () => {
    const auth = useAuth();
    const token = auth.token || '';
    const [selectedStatus, setSelectedStatus] = useState<string>('ALL');

    const { data: consultations = [], isLoading } = useQuery(
        ['myConsultations'],
        () => getMyConsultations(token),
        {
            enabled: !!token,
            onError: (error: any) => {
                toast.error(error.message || 'Failed to load consultations', {
                    style: {
                        border: '1px solid #FF0000',
                        padding: '16px',
                        color: '#FF0000',
                    },
                    iconTheme: {
                        primary: '#FF0000',
                        secondary: '#FFFFFF',
                    },
                });
            },
        }
    );

    const deleteMutation = useMutation(
        (id: number) => deleteConsultation(token, id),
        {
            onSuccess: () => {
                queryClient.invalidateQueries(['myConsultations']);
                toast.success('Consultation cancelled successfully', {
                    style: {
                        border: '1px solid #008000',
                        padding: '16px',
                        color: '#008000',
                    },
                    iconTheme: {
                        primary: '#008000',
                        secondary: '#FFFFFF',
                    },
                });
            },
            onError: (error: any) => {
                toast.error(error.message || 'Failed to cancel consultation', {
                    style: {
                        border: '1px solid #FF0000',
                        padding: '16px',
                        color: '#FF0000',
                    },
                    iconTheme: {
                        primary: '#FF0000',
                        secondary: '#FFFFFF',
                    },
                });
            },
        }
    );

    const handleCancel = (id: number) => {
        if (window.confirm('Are you sure you want to cancel this consultation?')) {
            deleteMutation.mutate(id);
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'PENDING':
                return 'bg-yellow-100 text-yellow-800';
            case 'CONFIRMED':
                return 'bg-blue-100 text-blue-800';
            case 'COMPLETED':
                return 'bg-green-100 text-green-800';
            case 'CANCELLED':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const filteredConsultations = consultations.filter((consultation: any) =>
        selectedStatus === 'ALL' ? true : consultation.status === selectedStatus
    );

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">My Consultations</h2>
                <p className="text-sm text-gray-500">View and manage your expert consultations</p>
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-2">
                {['ALL', 'PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED'].map(
                    (status) => (
                        <button
                            key={status}
                            onClick={() => setSelectedStatus(status)}
                            className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 whitespace-nowrap ${
                                selectedStatus === status
                                    ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                        >
                            {status}
                        </button>
                    )
                )}
            </div>

            {/* Consultations List */}
            {filteredConsultations.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-2xl">
                            <svg
                                className="mx-auto h-16 w-16 text-gray-400 mb-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                />
                            </svg>
                            <h3 className="text-lg font-medium text-gray-900 mb-2">
                                No Consultations Found
                            </h3>
                            <p className="text-gray-600">
                                {selectedStatus === 'ALL'
                                    ? "You haven't requested any consultations yet."
                                    : `No ${selectedStatus.toLowerCase()} consultations.`}
                            </p>
                </div>
            ) : (
                <div className="space-y-4">
                    {filteredConsultations.map((consultation: any) => (
                        <div
                            key={consultation.id}
                            className="bg-gray-50 border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-shadow"
                        >
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex items-start space-x-4">
                                            {consultation.expertPhotoUrl ? (
                                                <img
                                                    src={consultation.expertPhotoUrl}
                                                    alt={consultation.expertName}
                                                    className="w-16 h-16 rounded-full object-cover"
                                                />
                                            ) : (
                                                <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
                                                    <span className="text-2xl font-bold text-blue-600">
                                                        {consultation.expertName?.charAt(0)}
                                                    </span>
                                                </div>
                                            )}
                                            <div>
                                                <h3 className="text-lg font-semibold text-gray-900">
                                                    {consultation.expertName}
                                                </h3>
                                                <p className="text-sm text-blue-600">
                                                    {consultation.expertSpecialty}
                                                </p>
                                                <p className="text-sm text-gray-600 mt-1">
                                                    {consultation.expertEmail} •{' '}
                                                    {consultation.expertPhone}
                                                </p>
                                            </div>
                                        </div>
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                                                consultation.status
                                            )}`}
                                        >
                                            {consultation.status}
                                        </span>
                                    </div>

                                    <div className="border-t pt-4 space-y-2">
                                        <div className="flex items-center text-gray-700">
                                            <svg
                                                className="w-5 h-5 mr-2 text-gray-500"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                                />
                                            </svg>
                                            <span className="font-medium">
                                                {new Date(
                                                    consultation.consultationDate
                                                ).toLocaleDateString()}{' '}
                                                at {consultation.consultationTime}
                                            </span>
                                        </div>

                                        <div className="mt-3">
                                            <p className="text-sm font-medium text-gray-700 mb-1">
                                                Your Message:
                                            </p>
                                            <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded">
                                                {consultation.message}
                                            </p>
                                        </div>

                                        {consultation.expertResponse && (
                                            <div className="mt-3">
                                                <p className="text-sm font-medium text-gray-700 mb-1">
                                                    Expert Response:
                                                </p>
                                                <p className="text-sm text-gray-600 bg-blue-50 p-3 rounded">
                                                    {consultation.expertResponse}
                                                </p>
                                            </div>
                                        )}
                                    </div>

                                    {consultation.status === 'PENDING' && (
                                        <div className="mt-4 flex justify-end">
                                            <button
                                                onClick={() => handleCancel(consultation.id)}
                                                className="px-4 py-2 text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors"
                                            >
                                                Cancel Consultation
                                            </button>
                                        </div>
                                    )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyConsultationsComponent;
