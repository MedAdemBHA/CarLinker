import { useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { 
    getMyAppointments, 
    deleteAppointment, 
    updateAppointmentStatus,
    AppointmentData 
} from '@/api/services/appointmentServices';
import { baseUrl } from '@/apiConfig';
import { useAuth } from '@/context/authContext/authContext';
import { queryClient } from '@/main';
import toast from 'react-hot-toast';

const TestAppointmentComponent = () => {
    const [appointments, setAppointments] = useState<AppointmentData[]>([]);
    const auth = useAuth();
    const token = auth.token || '';
    const userId = auth.user?.userId || 0;

    const { error, isLoading } = useQuery(
        ['MyAppointments'],
        () => getMyAppointments(token),
        {
            onSuccess: (data) => {
                setAppointments(data);
            },
            onError: (error: Error) => {
                toast.error('Failed to fetch appointments: ' + error.message, {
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
        (appointmentId: number) => deleteAppointment(token, appointmentId),
        {
            onSuccess: () => {
                toast.success('Appointment cancelled successfully');
                queryClient.invalidateQueries(['MyAppointments']);
            },
            onError: (error: Error) => {
                toast.error('Failed to cancel appointment: ' + error.message);
            },
        }
    );

    const statusMutation = useMutation(
        ({ id, status }: { id: number; status: any }) =>
            updateAppointmentStatus(token, id, status),
        {
            onSuccess: () => {
                toast.success('Appointment status updated');
                queryClient.invalidateQueries(['MyAppointments']);
            },
            onError: (error: Error) => {
                toast.error('Failed to update status: ' + error.message);
            },
        }
    );

    const handleDelete = (id: number) => {
        if (window.confirm('Are you sure you want to cancel this appointment?')) {
            deleteMutation.mutate(id);
        }
    };

    const handleConfirm = (id: number) => {
        statusMutation.mutate({ id, status: 'CONFIRMED' });
    };

    const handleComplete = (id: number) => {
        statusMutation.mutate({ id, status: 'COMPLETED' });
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'PENDING':
                return 'bg-yellow-500';
            case 'CONFIRMED':
                return 'bg-blue-500';
            case 'COMPLETED':
                return 'bg-green-500';
            case 'CANCELLED':
                return 'bg-red-500';
            default:
                return 'bg-gray-500';
        }
    };

    const getTypeLabel = (type: string) => {
        return type === 'TEST_DRIVE' ? 'Test Drive' : 'Inspection';
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }
    if (error) {
        return (
            <div className="text-center py-12 text-red-600">
                Error loading appointments: {error.message}
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">My Appointments</h2>
                <p className="text-sm text-gray-500">Manage your test drive and inspection appointments</p>
            </div>
            <div className="space-y-4">
                {appointments.length === 0 ? (
                    <div className="text-center py-12 bg-gray-50 rounded-2xl">
                        <p className="text-gray-500">No appointments yet</p>
                    </div>
                ) : (
                    appointments.map((appointment) => (
                        <div
                            key={appointment.id}
                            className="bg-gray-50 rounded-2xl shadow-sm overflow-hidden md:flex border border-gray-200 hover:shadow-md transition-shadow"
                        >
                            {appointment.carImageUrl && (
                                <div className="md:flex-shrink-0">
                                    <img
                                        className="h-48 w-full object-cover md:h-full md:w-48"
                                        src={`${baseUrl}${appointment.carImageUrl}`}
                                        alt={`${appointment.carManufacturer} ${appointment.carModel}`}
                                    />
                                </div>
                            )}
                            <div className="p-6 w-full">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <div className="uppercase tracking-wide text-sm text-blue-600 font-semibold">
                                            {getTypeLabel(appointment.type)}
                                        </div>
                                        <h3 className="mt-1 text-lg font-semibold text-gray-900">
                                            {appointment.carManufacturer} {appointment.carModel} ({appointment.carYear})
                                        </h3>
                                        <p className="mt-1 text-gray-600">
                                            Price: ${appointment.carPrice?.toLocaleString()}
                                        </p>
                                    </div>
                                    <span
                                        className={`px-3 py-1 rounded-xl text-white text-sm font-semibold ${getStatusColor(
                                            appointment.status || 'PENDING'
                                        )}`}
                                    >
                                        {appointment.status}
                                    </span>
                                </div>

                                    <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <p className="text-gray-600">Date & Time:</p>
                                            <p className="font-semibold">
                                                {appointment.appointmentDate} at {appointment.appointmentTime}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-gray-600">Location:</p>
                                            <p className="font-semibold">{appointment.location}</p>
                                        </div>
                                        {appointment.buyerId === userId ? (
                                            <div>
                                                <p className="text-gray-600">Seller:</p>
                                                <p className="font-semibold">{appointment.sellerName}</p>
                                                <p className="text-sm text-gray-500">{appointment.sellerPhone}</p>
                                            </div>
                                        ) : (
                                            <div>
                                                <p className="text-gray-600">Buyer:</p>
                                                <p className="font-semibold">{appointment.buyerName}</p>
                                                <p className="text-sm text-gray-500">{appointment.buyerPhone}</p>
                                            </div>
                                        )}
                                    </div>

                                    {appointment.notes && (
                                        <div className="mt-4">
                                            <p className="text-gray-600 text-sm">Notes:</p>
                                            <p className="text-sm">{appointment.notes}</p>
                                        </div>
                                    )}

                                <div className="mt-4 flex gap-2">
                                    {appointment.buyerId === userId && appointment.status === 'PENDING' && (
                                        <button
                                            onClick={() => handleDelete(appointment.id!)}
                                            className="px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white font-medium rounded-xl hover:shadow-lg transition-all text-sm"
                                        >
                                            Cancel
                                        </button>
                                    )}
                                    {appointment.sellerId === userId && appointment.status === 'PENDING' && (
                                        <button
                                            onClick={() => handleConfirm(appointment.id!)}
                                            className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium rounded-xl hover:shadow-lg transition-all text-sm"
                                        >
                                            Confirm
                                        </button>
                                    )}
                                    {appointment.status === 'CONFIRMED' && (
                                        <button
                                            onClick={() => handleComplete(appointment.id!)}
                                            className="px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white font-medium rounded-xl hover:shadow-lg transition-all text-sm"
                                        >
                                            Mark as Completed
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default TestAppointmentComponent;
