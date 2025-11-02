import React from 'react';

import { useMutation } from '@tanstack/react-query';

import { updateCarStatusID } from '@/api/services/adminServices';
import { baseUrl } from '@/apiConfig';
import { useAuth } from '@/context/authContext/authContext';
import { queryClient } from '@/main';

interface TableRowCarProps {
    car: Car;
    onDelete: (id: number) => void;
}

const TableRowCar: React.FC<TableRowCarProps> = ({ car, onDelete }) => {
    const mutation = useMutation(updateCarStatusID);
    const auth = useAuth();
    const token = auth.token || '';

    const handlePullUpdate = async () => {
        if (!auth.token) {
            console.error('Authentication token is missing.');
            return;
        }
        try {
            await mutation.mutateAsync(
                { token: token, id: car.id },
                {
                    onSuccess: () => {
                        queryClient.invalidateQueries({
                            queryKey: ['AllCars'],
                        });
                    },
                },
            );
        } catch (error) {
            console.error('An error occurred:', error);
        }
    };

    return (
        <tr className="hover:bg-gray-50 transition-colors">
            <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-500">{car.id}</div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-500">
                    <img
                        className="w-[50px] rounded-md object-cover"
                        src={`${baseUrl}${car.imageFiles[0]}`}
                        alt="Car Image"
                    />
                </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                    <div>
                        <div className="text-sm font-medium text-gray-900">
                            {car.manufacturer} {car.model}
                        </div>
                        <div className="text-sm text-gray-500 line-clamp-1">
                            {car.description}
                        </div>
                    </div>
                </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-500">{car.mileage} KM</div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-500">{car.name}</div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {car.description}
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                        car.status
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                    }`}
                >
                    {car.status ? 'Active' : 'Inactive'}
                </span>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <label className="inline-flex items-center cursor-pointer">
                    <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={car.status}
                        onChange={handlePullUpdate}
                    />
                    <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-red-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-500"></div>
                </label>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm">
                <button
                    onClick={() => onDelete(car.id)}
                    className="text-red-600 hover:text-red-800 font-medium cursor-pointer"
                >
                    Delete
                </button>
            </td>
        </tr>
    );
};

export default TableRowCar;
