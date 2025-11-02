import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation, useQuery } from '@tanstack/react-query';

import { deleteCarWithID, getMyCars } from '@/api/services/userController';
import { baseUrl } from '@/apiConfig';
import noImages from '@/assets/HeroImages/ADD_UR_FIRST_CAR.png';
import { useAuth } from '@/context/authContext/authContext';
import { queryClient } from '@/main';
import DeleteConfirmationModal from '../modals/DeleteConfirmationModal';

interface CarProps {
    id: number;
    manufacturer: string;
    model: string;
    mileage: string;
    price: number;
    year: string;
    status: boolean;
    description: string;
    location: string;
    imageFiles: string[];
}

const MyCarsComponent = () => {
    const [carsList, setCarsList] = useState<CarProps[]>([]);
    const auth = useAuth();
    const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
    const [carIdToDelete, setCarIdToDelete] = useState<number | null>(null);
    const token = auth.token || '';

    const {
        error,
        isLoading,
    } = useQuery(['MyCars'], () => getMyCars(auth.token || ''), {
        onSuccess: (data) => {
            setCarsList(data);
        },
    });

    const openDeleteConfirmation = (id: number) => {
        setCarIdToDelete(id);
        setShowDeleteConfirmation(true);
    };

    const closeDeleteConfirmation = () => {
        setCarIdToDelete(null);
        setShowDeleteConfirmation(false);
    };

    const deleteCarMutation = useMutation(deleteCarWithID);

    const handleDeleteConfirmation = async () => {
        if (carIdToDelete) {
            try {
                await deleteCarMutation.mutateAsync(
                    {
                        token: token,
                        id: carIdToDelete,
                    },
                    {
                        onSuccess: () => {
                            queryClient.invalidateQueries({
                                queryKey: ['MyCars'],
                            });
                        },
                    },
                );
            } catch (error) {
                console.error('Failed to delete car');
            }
        }
    };

    if (isLoading) {
        return (
            <div className="space-y-4">
                <div className="animate-pulse bg-gray-200 h-48 w-full rounded-2xl"></div>
                <div className="animate-pulse bg-gray-200 h-48 w-full rounded-2xl"></div>
            </div>
        );
    }
    if (error) {
        return (
            <div className="text-center py-12">
                <img src={noImages} alt="No cars" className="mx-auto max-w-md" />
                <p className="mt-4 text-gray-600">No cars found</p>
            </div>
        );
    }
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">My Cars</h2>
                <p className="text-sm text-gray-500">Manage your listed vehicles</p>
            </div>
            <div className="space-y-4">
                {carsList.map((car, index) => (
                    <div
                        className="bg-gray-50 rounded-2xl shadow-sm overflow-hidden border border-gray-200 hover:shadow-md transition-shadow relative"
                        key={index}
                    >
                        <div className="md:flex">
                            <div className="md:shrink-0">
                                <img
                                    className="h-48 w-full object-cover md:h-full md:w-64"
                                    src={`${baseUrl}${car.imageFiles[0]}`}
                                    alt={`${car.manufacturer} ${car.model}`}
                                />
                            </div>
                            <div className="p-6">
                                <div className="uppercase tracking-wide text-sm text-blue-600 font-semibold">
                                    {car.manufacturer} {car.model}
                                </div>
                                <p className="mt-2 text-gray-600 text-sm">
                                    {car.description}
                                </p>
                                <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                                    <p className="text-gray-600">
                                        <span className="font-medium">Mileage:</span> {car.mileage} km
                                    </p>
                                    <p className="text-gray-600">
                                        <span className="font-medium">Year:</span> {car.year}
                                    </p>
                                    <p className="text-gray-600">
                                        <span className="font-medium">Location:</span> {car.location}
                                    </p>
                                    <p className="text-gray-900 font-bold text-lg">
                                        ${car.price}
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="absolute top-2 right-2 flex gap-2">
                            <Link
                                to={`/addcar/update/${car.id}`}
                                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium rounded-xl hover:shadow-lg transition-all text-sm"
                            >
                                Edit
                            </Link>
                            <button
                                onClick={() => openDeleteConfirmation(car.id)}
                                className="px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white font-medium rounded-xl hover:shadow-lg transition-all text-sm"
                            >
                                Delete
                            </button>
                        </div>
                        <div className="absolute left-2 top-2">
                            <span
                                className={`px-3 py-1 rounded-xl text-white font-medium text-sm ${
                                    car.status ? 'bg-green-500' : 'bg-yellow-500'
                                }`}
                            >
                                {car.status ? 'Approved' : 'Pending'}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
            <DeleteConfirmationModal
                show={showDeleteConfirmation}
                onClose={closeDeleteConfirmation}
                onConfirm={handleDeleteConfirmation}
            />
        </div>
    );
};

export default MyCarsComponent;
