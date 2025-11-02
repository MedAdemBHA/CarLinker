import React, { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { FiUpload, FiSave } from 'react-icons/fi';

import { useMutation, useQuery } from '@tanstack/react-query';

import {
    colors,
    fuelType,
    manufacturers,
    option,
    transmission,
} from './addFormCardUtils';
import { addCar } from '@/api/services/carServices';
import { getCarWithID, updateCarWithID } from '@/api/services/userController';
import { Dropdown } from '@/components/commons/dropdown/dopdown';
import { CheckboxGroup } from '@/components/commons/dropdown/dropdownMulti';
import { Input } from '@/components/commons/input/input';
import { useAuth } from '@/context/authContext/authContext';

import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';
import { z } from 'zod';

const MAX_FILE_SIZE = 1024 * 1024 * 5;
const ACCEPTED_IMAGE_MIME_TYPES = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/webp',
];

type Item = {
    manufacturer?: string;
    model?: string;
    mileage?: string;
    location?: string;
    year?: string;
    price?: number;
    color?: string;
    fuelType?: string;
    option?: string[];
    transmission?: string;
    description?: string;
    images?: FileList | undefined;
};
const carPostSchema = z.object({
    manufacturer: z.string().min(1, 'Please select a manufacturer.'),
    model: z
        .string()
        .min(1, 'Please select a model.')
        .max(50, 'Model name cannot exceed 50 characters.')
        .regex(/^[a-zA-Z0-9\s\-]+$/, 'Invalid model name format.'),

    mileage: z
        .string()
        .min(0, 'Mileage cannot be negative.')
        .max(6, 'Mileage cannot exceed 999,999.')
        .regex(/^\d+$/, 'Mileage must be a valid number.'),
    location: z
        .string()
        .min(1, 'Please pick a location.')
        .max(255, 'Location cannot exceed 255 characters.')
        .regex(
            /^[\w\s,-]+(?:, [\w\s,-]+)?$/,
            'Invalid location format. Example: "Sousse, Tunisie".',
        ),

    year: z
        .string()
        .min(4, 'Please select a year.')
        .regex(
            /^(19\d{2}|20(?:[012]\d|3[01]))$/,
            'Year must be between 1900 and 2024.',
        ),

    price: z
        .string()
        .min(0, 'Minimum price is 1,000 DT.')
        .max(9, 'Maximum price is 200,000 DT.'),
    color: z.string().min(1, 'Please pick a color.'),

    fuelType: z.string().min(1, 'Please select a fuel type.'),

    option: z.any(),

    transmission: z.string().min(1, 'Please select your transmission type.'),
    description: z
        .string()
        .min(1, 'Description must be at least 1 character long.')
        .max(1000, 'Description cannot exceed 1000 characters.'),
    images: z
        .any()
        .refine(
            (files) => files && files.length < 3,
            'Please select MAX 3 image.',
        )

        .refine((files) => {
            return files?.[0]?.size <= MAX_FILE_SIZE;
        }, `Maximum image size is 5MB.`)
        .refine(
            (files) => ACCEPTED_IMAGE_MIME_TYPES.includes(files?.[0]?.type),
            'Only .jpg, .jpeg, .png, and .webp formats are supported.',
        ), // Allows any type
});

const CarForm: React.FC = () => {
    const navigate = useNavigate();
    const auth = useAuth();
    const { pathname } = useLocation();
    const [selectedImage, setSelectedImage] = useState<FileList | null>(null);

    const { id } = useParams<{ id?: string }>();
    const token = auth.token || '';
    const methods = useForm<Item>({
        resolver: zodResolver(carPostSchema),
        defaultValues: {
            manufacturer: '',
            model: '',
            mileage: '',
            location: '',
            year: '',
            price: 0,
            color: '',
            fuelType: '',
            option: [],
            transmission: '',
            description: '',
            images: undefined,
        },
    });
    const addMyCar = useMutation(addCar);
    const updateMyCar = useMutation(updateCarWithID);
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = methods;
    const mode = pathname.includes('new') ? 'new' : 'udapte';

    const getCarByID = useQuery(
        ['carMYData', id],
        () => getCarWithID(auth.token || '', id || ''),
        {
            enabled: !!id,

            onSuccess: (data) => {
                console.log(data);
                reset({
                    color: data?.color || '',
                    description: data?.description || '',
                    fuelType: data?.fuelType || '',
                    location: data?.location || '',
                    manufacturer: data?.manufacturer || '',
                    mileage: data?.mileage || '',
                    model: data?.model || '',
                    year: data?.year || '',
                    price: data?.price || '',
                    transmission: data?.transmission || '',
                    option: data?.option || [],
                });
            },
        },
    );

    const onSubmit = async (data: Item) => {
        if (mode === 'new') {
            try {
                await addMyCar.mutateAsync(
                    { token: token, carData: data },
                    {
                        onSuccess: () => {
                            navigate('/myprofile');
                            toast.success('Car added successfully ', {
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
                        onError: () => {
                            toast.error('failed add Car.', {
                                style: {
                                    border: '1px solid #FF0000', // Red border
                                    padding: '16px',
                                    color: '#FF0000', // Red text color
                                },
                                iconTheme: {
                                    primary: '#FF0000', // Red icon color
                                    secondary: '#FFFFFF', // White background for the icon
                                },
                            });
                        },
                    },
                );
            } catch (error) {
                console.error('An error occurred:', error);
            }
        } else {
            try {
                if (!id) {
                    throw new Error('Car ID is undefined.');
                }
                await updateMyCar.mutateAsync(
                    { token: token, carData: data, id: id },
                    {
                        onSuccess: () => {
                            navigate('/myprofile');
                            toast.success('Car added successfully ', {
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
                        onError: () => {
                            toast.error('failed add Car.', {
                                style: {
                                    border: '1px solid #FF0000', // Red border
                                    padding: '16px',
                                    color: '#FF0000', // Red text color
                                },
                                iconTheme: {
                                    primary: '#FF0000', // Red icon color
                                    secondary: '#FFFFFF', // White background for the icon
                                },
                            });
                        },
                    },
                );
            } catch (error) {
                console.error('An error occurred:', error);
            }
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            {/* Hero Section */}
            <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 mb-8">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')]" />
                </div>
                <div className="relative container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold">
                        {mode === 'new' ? 'List Your Car' : 'Update Your Listing'}
                    </h1>
                    <p className="text-xl text-gray-300 mt-4">
                        {mode === 'new' ? 'Fill in the details to list your car for sale' : 'Update your car listing information'}
                    </p>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4">
                <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
                    <FormProvider {...methods}>
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        <Dropdown
                            label="Manufacturer"
                            name="manufacturer"
                            options={manufacturers}
                            register={register}
                            errors={errors}
                        />

                        <Input
                            name="model"
                            label="Model"
                            type="name"
                            icon="fa-solid fa-key"
                            placeholder="Model"
                        />

                        <Input
                            name="mileage"
                            label="Mileage"
                            type="number"
                            icon="fa-solid fa-key"
                            placeholder="Mileage"
                        />

                        <Input
                            name="price"
                            label="Price"
                            type="number"
                            icon="fa-solid fa-key"
                            placeholder="Price"
                        />

                        <Input
                            name="location"
                            label="Location"
                            type="text"
                            icon="fa-solid fa-key"
                            placeholder="Location"
                        />

                        <Input
                            name="year"
                            label="Year"
                            type="number"
                            icon="fa-solid fa-key"
                            placeholder="Year"
                        />

                        <Dropdown
                            label="Color"
                            name="color"
                            options={colors}
                            register={register}
                            errors={errors}
                        />
                        <Dropdown
                            label="Fuel Type"
                            name="fuelType"
                            options={fuelType}
                            register={register}
                            errors={errors}
                        />

                        <CheckboxGroup
                            label="Options"
                            name="option"
                            options={option}
                            register={register}
                            errors={errors}
                        />
                        <Dropdown
                            label="Transmission"
                            name="transmission"
                            options={transmission}
                            register={register}
                            errors={errors}
                        />

                                <div className="sm:col-span-2 lg:col-span-3">
                                    <label
                                        className="block text-sm font-medium text-gray-700 mb-2"
                                        htmlFor="textarea"
                                    >
                                        Description
                                    </label>
                                    <textarea
                                        {...methods.register('description')}
                                        id="textarea"
                                        rows={5}
                                        placeholder="Describe your car's condition, features, and any additional information..."
                                        className="block w-full px-4 py-3 text-gray-700 bg-white border border-gray-300 rounded-lg focus:border-red-500 focus:ring-2 focus:ring-red-500 focus:outline-none transition-colors"
                                    ></textarea>
                                    {errors.description && (
                                        <div className="text-sm italic text-red-500 mt-1">
                                            {errors.description.message}
                                        </div>
                                    )}
                                </div>
                                <div className="sm:col-span-2 lg:col-span-3">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Car Images (Max 3)
                                    </label>
                                    <div className="mt-1 flex justify-center px-6 pt-8 pb-8 border-2 border-gray-300 border-dashed rounded-xl hover:border-red-400 transition-colors bg-gray-50">
                                        <div className="space-y-2 text-center">
                                            <FiUpload className="mx-auto h-12 w-12 text-gray-400" />
                                            <div className="flex flex-col items-center">
                                                <label
                                                    htmlFor="file-upload"
                                                    className="relative cursor-pointer bg-white rounded-lg px-4 py-2 font-medium text-red-500 hover:text-red-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-red-500 focus-within:ring-offset-2"
                                                >
                                                    <span>Upload files</span>
                                                    <input
                                                        id="file-upload"
                                                        type="file"
                                                        className="sr-only"
                                                        multiple
                                                        accept="image/*"
                                                        {...methods.register('images', {})}
                                                    />
                                                </label>
                                                <p className="text-xs text-gray-500 mt-2">
                                                    PNG, JPG, WEBP up to 5MB each
                                                </p>
                                            </div>
                                            {errors.images && (
                                                <div className="text-sm italic text-red-500 mt-2">
                                                    {errors.images.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end gap-4 mt-8 pt-6 border-t border-gray-200">
                                <button
                                    type="button"
                                    onClick={() => navigate('/myprofile')}
                                    className="px-6 py-3 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 focus:outline-none transition-colors font-medium"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={addMyCar.isLoading || updateMyCar.isLoading}
                                    className="px-8 py-3 text-white bg-red-500 rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-all duration-200 font-semibold flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <FiSave className="text-lg" />
                                    {addMyCar.isLoading || updateMyCar.isLoading ? 'Saving...' : mode === 'new' ? 'List Car' : 'Update Listing'}
                                </button>
                            </div>
                        </form>
                    </FormProvider>
                </div>
            </div>
        </div>
    );
};

export default CarForm;
