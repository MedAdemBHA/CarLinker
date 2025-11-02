import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery } from '@tanstack/react-query';

import { getMyProfile, updateProfile } from '@/api/services/userController';
import { Input } from '@/components/commons/input/input';
import { useAuth } from '@/context/authContext/authContext';

import toast from 'react-hot-toast';

type Item = {
    id: number;
    name?: string;
    email?: string;
    password?: string;
    city: string;
    phone: string;
    lastLoginDate: string;
    isActive: boolean;
};

const MyProfileComponent = () => {
    const methods = useForm<Item>();
    const [userData, setUserData] = useState<Item | null>(null);

    const auth = useAuth();
    const navigate = useNavigate();
    const token = auth.token || '';
    const mutation = useMutation(updateProfile);
    const {
        error,
        isLoading,
    } = useQuery(['MyProfile'], () => getMyProfile(auth.token || ''), {
        onSuccess: (data) => {
            auth.status({
                isActive: data.isActive,
            });
            reset({
                name: data?.name,
                email: data?.email,
                city: data.city,
                phone: data?.phone,
            });
            setUserData(data);
        },
    });
    const formattedLastLogin = userData?.lastLoginDate
        ? new Date(userData.lastLoginDate).toLocaleString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: 'numeric',
              minute: 'numeric',
              second: 'numeric',
          })
        : 'Date unavailable';

    const { handleSubmit, reset } = methods;

    const onSubmit = async (data: Item) => {
        try {
            await mutation.mutateAsync(
                { token: token, userData: data },
                {
                    onSuccess: () => {
                        toast.success('Login successful!', {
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
                        navigate('/');
                    },
                },
            );
        } catch (error) {
            console.error('An error occurred:', error);
        }
    };
    if (isLoading || error) {
        return (
            <div className="space-y-4">
                <div className="animate-pulse bg-gray-200 h-12 w-full rounded-xl"></div>
                <div className="animate-pulse bg-gray-200 h-12 w-full rounded-xl"></div>
                <div className="animate-pulse bg-gray-200 h-12 w-full rounded-xl"></div>
                <div className="animate-pulse bg-gray-200 h-12 w-full rounded-xl"></div>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <div>
                <h2 className="text-xl font-bold text-gray-900 mb-1">My Profile</h2>
                <p className="text-xs text-gray-500">Last login: {formattedLastLogin}</p>
            </div>
            
            <FormProvider {...methods}>
                <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl">
                    <div className="space-y-4">
                        <Input
                            name="name"
                            label="Name"
                            type="name"
                            icon="fa-solid fa-user"
                            placeholder="Enter your name"
                            classNameIN="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-xl focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                            classNameLA="block mb-1 text-sm font-medium text-gray-700"
                        />
                        
                        <Input
                            name="email"
                            label="Email"
                            type="email"
                            icon="fa-solid fa-envelope"
                            placeholder="Enter your email"
                            classNameIN="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-xl focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                            classNameLA="block mb-1 text-sm font-medium text-gray-700"
                        />

                        <Input
                            name="city"
                            label="City"
                            type="text"
                            icon="fa-solid fa-location-dot"
                            placeholder="Enter your city"
                            classNameIN="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-xl focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                            classNameLA="block mb-1 text-sm font-medium text-gray-700"
                        />
                        
                        <Input
                            name="phone"
                            label="Phone"
                            type="tel"
                            icon="fa-solid fa-phone"
                            placeholder="Enter your phone number"
                            classNameIN="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-xl focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                            classNameLA="block mb-1 text-sm font-medium text-gray-700"
                        />
                    </div>
                    
                    <div className="flex justify-end mt-6">
                        <button
                            className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium rounded-xl hover:shadow-lg transition-all duration-200"
                            type="submit"
                        >
                            Update Profile
                        </button>
                    </div>
                </form>
            </FormProvider>
        </div>
    );
};

export default MyProfileComponent;
