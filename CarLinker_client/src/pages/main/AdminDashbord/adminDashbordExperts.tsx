import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { FiTrendingUp } from 'react-icons/fi';

import {
    getAllExperts,
    createExpert,
    updateExpert,
    deleteExpert,
    toggleExpertStatus,
    ExpertDto,
} from '@/api/services/expertServices';
import TableExpert from '@/components/commons/input/Tables/TableExpert';
import DeleteConfirmationModal from '@/components/ui/modals/DeleteConfirmationModal';
import ExpertFormModal from '@/components/ui/modals/ExpertFormModal';
import DashboardLayout from '@/components/ui/dashbord/DashboardLayout';
import Skeleton from '@/components/ui/dashbord/skeleton';
import { useAuth } from '@/context/authContext/authContext';
import { queryClient } from '@/main';

import toast from 'react-hot-toast';

const AdminDashboardExperts = () => {
    const auth = useAuth();
    const token = auth.token || '';

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showFormModal, setShowFormModal] = useState(false);
    const [selectedExpert, setSelectedExpert] = useState<Expert | null>(null);
    const [expertToDelete, setExpertToDelete] = useState<number | null>(null);

    // Fetch all experts
    const {
        data: experts = [],
        isLoading,
        isFetching,
    } = useQuery(['allExperts'], () => getAllExperts(token), {
        onError: (error: Error) => {
            toast.error(error.message, {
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
    });

    // Mutations
    const createMutation = useMutation(
        (expertData: ExpertDto) => createExpert(token, expertData),
        {
            onSuccess: () => {
                queryClient.invalidateQueries(['allExperts']);
                toast.success('Expert added successfully', {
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
                setShowFormModal(false);
            },
            onError: (error: Error) => {
                toast.error(error.message, {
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
        },
    );

    const updateMutation = useMutation(
        ({ id, data }: { id: number; data: ExpertDto }) =>
            updateExpert(token, id, data),
        {
            onSuccess: () => {
                queryClient.invalidateQueries(['allExperts']);
                toast.success('Expert updated successfully', {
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
                setShowFormModal(false);
                setSelectedExpert(null);
            },
            onError: (error: Error) => {
                toast.error(error.message, {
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
        },
    );

    const deleteMutation = useMutation(
        (id: number) => deleteExpert(token, id),
        {
            onSuccess: () => {
                queryClient.invalidateQueries(['allExperts']);
                toast.success('Expert deleted successfully', {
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
            onError: (error: Error) => {
                toast.error(error.message, {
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
        },
    );

    const toggleStatusMutation = useMutation(
        (id: number) => toggleExpertStatus(token, id),
        {
            onSuccess: () => {
                queryClient.invalidateQueries(['allExperts']);
                toast.success('Expert status updated', {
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
            onError: (error: Error) => {
                toast.error(error.message, {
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
        },
    );

    // Handlers
    const handleAddExpert = () => {
        setSelectedExpert(null);
        setShowFormModal(true);
    };

    const handleEditExpert = (expert: any) => {
        setSelectedExpert(expert as Expert);
        setShowFormModal(true);
    };

    const handleDeleteExpert = (id: number) => {
        setExpertToDelete(id);
        setShowDeleteModal(true);
    };

    const handleToggleStatus = (id: number) => {
        toggleStatusMutation.mutate(id);
    };

    const handleFormSubmit = (expertData: ExpertDto) => {
        if (selectedExpert) {
            updateMutation.mutate({ id: selectedExpert.id, data: expertData });
        } else {
            createMutation.mutate(expertData);
        }
    };

    const confirmDelete = () => {
        if (expertToDelete) {
            deleteMutation.mutate(expertToDelete);
        }
        setShowDeleteModal(false);
        setExpertToDelete(null);
    };

    // Statistics
    const activeExperts = experts.filter((e: ExpertDto) => e.isActive).length;
    const inactiveExperts = experts.filter((e: ExpertDto) => !e.isActive).length;

    const statisticsData = {
        statistics: [
            { count: experts.length, label: 'Total Experts' },
            { count: activeExperts, label: 'Active Experts' },
            { count: inactiveExperts, label: 'Inactive Experts' },
        ],
    };

    if (isLoading || isFetching) {
        return <Skeleton />;
    }

    return (
        <DashboardLayout>
            <div className="p-8 space-y-6">
                {/* Page Header */}
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Experts</h1>
                        <p className="text-gray-500 mt-1">Manage your expert consultants</p>
                    </div>
                    <button
                        onClick={handleAddExpert}
                        className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 font-medium"
                    >
                        Add New Expert
                    </button>
                </div>

                {/* Statistics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {statisticsData.statistics.map((statistic, index) => {
                        const gradients = [
                            'from-blue-500 to-blue-600',
                            'from-green-500 to-green-600',
                            'from-orange-500 to-orange-600',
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

                {/* Experts Table */}
                <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
                    <div className="p-6 border-b border-gray-100">
                        <h2 className="text-xl font-bold text-gray-900">All Experts</h2>
                    </div>
                    <TableExpert
                        headings={[
                            'Name',
                            'Specialty',
                            'Phone',
                            'Experience',
                            'Status',
                            'Edit',
                            'Toggle',
                            'Delete',
                        ]}
                        data={experts as any}
                        onDelete={handleDeleteExpert}
                        onToggleStatus={handleToggleStatus}
                        onEdit={handleEditExpert}
                    />
                </div>
            </div>

            <DeleteConfirmationModal
                show={showDeleteModal}
                onClose={() => setShowDeleteModal(false)}
                onConfirm={confirmDelete}
            />

            <ExpertFormModal
                show={showFormModal}
                onClose={() => {
                    setShowFormModal(false);
                    setSelectedExpert(null);
                }}
                onSubmit={handleFormSubmit}
                expert={selectedExpert}
            />
        </DashboardLayout>
    );
};

export default AdminDashboardExperts;
