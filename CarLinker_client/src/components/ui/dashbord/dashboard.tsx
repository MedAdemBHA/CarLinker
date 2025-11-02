import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { FiTrendingUp } from 'react-icons/fi';
import DashboardLayout from './DashboardLayout';

import {
    deleteCarWithID,
    deleteUserWithID,
} from '@/api/services/adminServices';
import TableCar from '@/components/commons/input/Tables/TableCar';
import TableUser from '@/components/commons/input/Tables/TableUser';
// Import TableCar component
import { useAuth } from '@/context/authContext/authContext';
import { queryClient } from '@/main';

import DeleteConfirmationModal from '../modals/DeleteConfirmationModal';

import toast from 'react-hot-toast';

interface DashboardProps {
    statistics?: Statistic[];
    users?: User[];
    cars?: Car[];
    name: string;
    headings: string[];
}

const Dashboard: React.FC<DashboardProps> = ({
    statistics,
    users,
    cars,
    name,
    headings,
}) => {
    const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<{
        type: 'user' | 'car';
        id: number;
    } | null>(null);
    const auth = useAuth();
    const token = auth.token || '';

    const deleteUser = useMutation(deleteUserWithID);
    const deleteCar = useMutation(deleteCarWithID);

    const openDeleteConfirmation = (type: 'user' | 'car', id: number) => {
        setItemToDelete({ type, id });
        setShowDeleteConfirmation(true);
    };

    const closeDeleteConfirmation = () => {
        setItemToDelete(null);
        setShowDeleteConfirmation(false);
    };

    const handleDeleteConfirmation = async () => {
        if (itemToDelete !== null) {
            try {
                if (itemToDelete.type === 'user') {
                    await deleteUser.mutateAsync(
                        {
                            token: token,
                            id: itemToDelete.id,
                        },
                        {
                            onSuccess: () => {
                                queryClient.invalidateQueries({
                                    queryKey: ['AllUsers'],
                                });
                                toast.success('User deleted successfully ', {
                                    style: {
                                        border: '1px solid #008000', // Green border
                                        padding: '16px',
                                        color: '#008000', // Green text color
                                    },
                                    iconTheme: {
                                        primary: '#008000', // Green icon color
                                        secondary: '#FFFFFF', // White background for the icon
                                    },
                                });
                            },
                        },
                    );
                } else if (itemToDelete.type === 'car') {
                    await deleteCar.mutateAsync(
                        {
                            token: token,
                            id: itemToDelete.id,
                        },
                        {
                            onSuccess: () => {
                                queryClient.invalidateQueries({
                                    queryKey: ['AllCars'],
                                });
                                toast.success('Car deleted successfully ', {
                                    style: {
                                        border: '1px solid #008000', // Green border
                                        padding: '16px',
                                        color: '#008000', // Green text color
                                    },
                                    iconTheme: {
                                        primary: '#008000', // Green icon color
                                        secondary: '#FFFFFF', // White background for the icon
                                    },
                                });
                            },
                        },
                    );
                }
            } catch (error) {
                console.error(`Failed to delete ${itemToDelete.type}:`, error);
            } finally {
                closeDeleteConfirmation();
            }
        }
    };

    return (
        <DashboardLayout>
            <div className="p-8 space-y-6">
                {/* Page Title */}
                <div className="mb-6">
                    <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                    <p className="text-gray-500 mt-1">Welcome back! Here's what's happening today.</p>
                </div>

                {/* Statistics Cards */}
                {statistics && statistics.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        {statistics.map((statistic, index) => {
                            const gradients = [
                                'from-blue-500 to-blue-600',
                                'from-purple-500 to-purple-600',
                                'from-pink-500 to-pink-600',
                            ];
                            const gradient = gradients[index % gradients.length];
                            
                            return (
                                <div key={index} className={`bg-gradient-to-br ${gradient} rounded-2xl shadow-lg p-6 text-white relative overflow-hidden`}>
                                    <div className="relative z-10">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                                                <FiTrendingUp className="text-2xl text-white" />
                                            </div>
                                            <span className="text-sm font-medium bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                                                +0.4%
                                            </span>
                                        </div>
                                        <p className="text-4xl font-bold mb-2">{statistic.count}</p>
                                        <p className="text-white/90 text-sm font-medium">{statistic.label}</p>
                                    </div>
                                    {/* Decorative circles */}
                                    <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full"></div>
                                    <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/5 rounded-full"></div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* Data Table */}
                {users && (
                    <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
                        <div className="p-6 border-b border-gray-100">
                            <h2 className="text-xl font-bold text-gray-900">All {name}</h2>
                        </div>
                        <TableUser
                            headings={headings}
                            data={users}
                            onDelete={(id) => openDeleteConfirmation('user', id)}
                        />
                    </div>
                )}

                {cars && (
                    <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
                        <div className="p-6 border-b border-gray-100">
                            <h2 className="text-xl font-bold text-gray-900">All {name}</h2>
                        </div>
                        <TableCar
                            headings={headings}
                            data={cars}
                            onDelete={(id) => openDeleteConfirmation('car', id)}
                        />
                    </div>
                )}
            </div>
            
            <DeleteConfirmationModal
                show={showDeleteConfirmation}
                onClose={closeDeleteConfirmation}
                onConfirm={handleDeleteConfirmation}
            />
        </DashboardLayout>
    );
};

export default Dashboard;
