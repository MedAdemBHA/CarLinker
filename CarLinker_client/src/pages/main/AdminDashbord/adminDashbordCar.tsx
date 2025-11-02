import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';

import { getAllCars } from '@/api/services/adminServices';
import Dashboard from '@/components/ui/dashbord/dashboard';
import Skeleton from '@/components/ui/dashbord/skeleton';
import { useAuth } from '@/context/authContext/authContext';

import toast from 'react-hot-toast';

const AdminDashboardCar = () => {
    const auth = useAuth();
    const [carsData, setCarsData] = useState([]);

    const allCars = useQuery(['AllCars'], () => getAllCars(auth.token || ''), {
        onSuccess: (data) => {
            setCarsData(data);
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
    });

    // Calculate car statistics
    const totalCars = carsData.length;
    const activeCars = carsData.filter((car: any) => car.isActive).length;
    const inactiveCars = totalCars - activeCars;

    const statisticsData = {
        statistics: [
            { count: totalCars, label: 'All Cars' },
            { count: activeCars, label: 'Active Cars' },
            { count: inactiveCars, label: 'Inactive Cars' },
        ],
    };

    return (
        <>
            {allCars.isFetching ? (
                <Skeleton />
            ) : (
                <Dashboard
                    headings={[
                        'Id',
                        'img',
                        'Car Mark',
                        'mileage',
                        'Seller Name',
                        'description',
                        'status',
                        'Edit',
                        'delete',
                    ]}
                    cars={carsData}
                    name="Cars"
                    statistics={statisticsData.statistics}
                />
            )}
        </>
    );
};

export default AdminDashboardCar;
