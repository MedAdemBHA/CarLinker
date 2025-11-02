import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { baseUrl } from '@/apiConfig';
import { createAppointment, AppointmentData } from '@/api/services/appointmentServices';
import { useAuth } from '@/context/authContext/authContext';
import toast from 'react-hot-toast';
import { FiShare2, FiHeart, FiPrinter, FiMessageCircle, FiCalendar, FiDollarSign, FiMapPin } from 'react-icons/fi';
import { BsFuelPump, BsSpeedometer2 } from 'react-icons/bs';
import { GiGearStickPattern, GiCarDoor } from 'react-icons/gi';
import { MdEventSeat, MdSpeed } from 'react-icons/md';
import { AiOutlineNumber, AiOutlineCar } from 'react-icons/ai';
import { BiTachometer, BiPalette } from 'react-icons/bi';
import { FaCogs } from 'react-icons/fa';

const CarDetailNew = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const auth = useAuth();
    const [selectedImage, setSelectedImage] = useState(0);
    const [activeTab, setActiveTab] = useState<'overview' | 'features' | 'location'>('overview');
    const [showAppointmentForm, setShowAppointmentForm] = useState(false);
    const [appointmentType, setAppointmentType] = useState<'TEST_DRIVE' | 'INSPECTION'>('TEST_DRIVE');
    const [inspectionType, setInspectionType] = useState<'REMOTE' | 'GARAGE' | 'TEST_DRIVE'>('REMOTE');
    const [formData, setFormData] = useState({
        appointmentDate: '',
        appointmentTime: '',
        location: '',
        notes: '',
        expertId: '',
    });

    // Fetch experts list
    const { data: experts = [] } = useQuery(
        ['experts'],
        async () => {
            const response = await fetch(`${baseUrl}/api/experts`);
            if (!response.ok) throw new Error('Failed to fetch experts');
            return response.json();
        }
    );

    // Fetch car details
    const { data: car, isLoading, isError } = useQuery(
        ['carDetail', id],
        async () => {
            const response = await fetch(`${baseUrl}/api/cars/${id}`);
            if (!response.ok) throw new Error('Failed to fetch car details');
            return response.json();
        },
        {
            enabled: !!id,
            onError: (error: any) => {
                toast.error(error.message || 'Failed to load car details');
            },
        }
    );

    const appointmentMutation = useMutation(
        (appointmentData: AppointmentData) =>
            createAppointment(auth.token || '', appointmentData),
        {
            onSuccess: () => {
                toast.success('Appointment request sent successfully!');
                setShowAppointmentForm(false);
                setFormData({
                    appointmentDate: '',
                    appointmentTime: '',
                    location: '',
                    notes: '',
                    expertId: '',
                });
                navigate('/myprofile');
            },
            onError: (error: any) => {
                toast.error(error.message || 'Failed to create appointment');
            },
        }
    );

    const handleAppointmentRequest = (type: 'TEST_DRIVE' | 'INSPECTION') => {
        if (!auth.isConnected) {
            toast.error('Please login to request an appointment');
            navigate('/auth/signin');
            return;
        }
        
        if (car && auth.user && car.userID === (auth.user as any).userId) {
            toast.error('You cannot book an appointment for your own car');
            return;
        }
        
        setAppointmentType(type);
        setShowAppointmentForm(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!car?.id) return;

        if (appointmentType === 'INSPECTION' && formData.expertId) {
            try {
                const response = await fetch(`${baseUrl}/api/user/consultations`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${auth.token}`,
                    },
                    body: JSON.stringify({
                        expertId: parseInt(formData.expertId),
                        consultationDate: formData.appointmentDate,
                        consultationTime: formData.appointmentTime,
                        message: `Car: ${car.manufacturer} ${car.model} (${car.year}) - ${formData.notes}`,
                        inspectionType: inspectionType,
                        carLocation: formData.location,
                    }),
                });

                if (!response.ok) {
                    const error = await response.text();
                    throw new Error(error);
                }

                toast.success('Inspection request sent successfully!');
                setShowAppointmentForm(false);
                setFormData({
                    appointmentDate: '',
                    appointmentTime: '',
                    location: '',
                    notes: '',
                    expertId: '',
                });
                navigate('/myprofile');
            } catch (error: any) {
                toast.error(error.message || 'Failed to create inspection request');
            }
        } else {
            const appointmentData: AppointmentData = {
                carId: car.id,
                type: appointmentType,
                appointmentDate: formData.appointmentDate,
                appointmentTime: formData.appointmentTime,
                location: formData.location,
                notes: formData.notes,
            };

            appointmentMutation.mutate(appointmentData);
        }
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    if (isError || !car) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <p className="text-blue-600 text-xl mb-4">Car not found</p>
                    <button
                        onClick={() => navigate('/')}
                        className="px-6 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-lg hover:shadow-blue-500/30 transition-all"
                    >
                        Back to Home
                    </button>
                </div>
            </div>
        );
    }

    const formatPrice = (price: number) => {
        return `$${price.toLocaleString()}`;
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <div className="relative bg-gray-900 text-white py-16">
                <div className="absolute inset-0 opacity-20">
                    <img
                        src={`${baseUrl}${car.imageFiles[0]}`}
                        alt="Background"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="relative container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-bold text-center">CAR LISTING</h1>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 py-8">
                {/* Title and Actions */}
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-2">
                                {car.manufacturer}, {car.model}
                            </h2>
                            <div className="flex flex-wrap gap-3">
                                <span className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-md text-sm font-medium">
                                    <FiCalendar className="text-base" />
                                    {car.year}
                                </span>
                                <span className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-md text-sm font-medium">
                                    <AiOutlineCar className="text-base" />
                                    {car.manufacturer}
                                </span>
                                <span className="inline-flex items-center gap-2 px-3 py-1 bg-purple-50 text-purple-600 rounded-md text-sm font-medium">
                                    <FiMapPin className="text-base" />
                                    {car.location}
                                </span>
                                <span className="inline-flex items-center gap-2 px-3 py-1 bg-green-50 text-green-600 rounded-md text-sm font-medium">
                                    <FiHeart className="text-base" />
                                    New
                                </span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                                <FiPrinter className="text-xl text-gray-600" />
                            </button>
                            <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                                <FiShare2 className="text-xl text-gray-600" />
                            </button>
                            <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                                <FiHeart className="text-xl text-gray-600" />
                            </button>
                            <div className="text-right">
                                <p className="text-3xl font-bold text-gray-900">{formatPrice(car.price)}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Column - Images and Details */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Image Gallery */}
                        <div className="bg-white rounded-lg shadow-md overflow-hidden">
                            {/* Main Image */}
                            <div className="aspect-video">
                                <img
                                    src={`${baseUrl}${car.imageFiles[selectedImage]}`}
                                    alt={`${car.manufacturer} ${car.model}`}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            {/* Thumbnail Grid */}
                            <div className="grid grid-cols-4 gap-2 p-4">
                                {car.imageFiles.slice(0, 4).map((img: string, idx: number) => (
                                    <button
                                        key={idx}
                                        onClick={() => setSelectedImage(idx)}
                                        className={`aspect-video rounded-lg overflow-hidden border-2 transition-all ${
                                            selectedImage === idx
                                                ? 'border-blue-500'
                                                : 'border-gray-200 hover:border-gray-300'
                                        }`}
                                    >
                                        <img
                                            src={`${baseUrl}${img}`}
                                            alt={`Thumbnail ${idx + 1}`}
                                            className="w-full h-full object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Car Overview */}
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <h3 className="text-xl font-bold text-gray-900 mb-6">Car Overview</h3>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                                <div className="flex items-start gap-3">
                                    <AiOutlineCar className="text-blue-500 text-xl mt-1" />
                                    <div>
                                        <p className="text-sm text-gray-500">Condition</p>
                                        <p className="font-semibold text-gray-900">New</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <FaCogs className="text-blue-500 text-xl mt-1" />
                                    <div>
                                        <p className="text-sm text-gray-500">Cylinders</p>
                                        <p className="font-semibold text-gray-900">6</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <AiOutlineNumber className="text-blue-500 text-xl mt-1" />
                                    <div>
                                        <p className="text-sm text-gray-500">Stock Number</p>
                                        <p className="font-semibold text-gray-900">{car.id}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <BsFuelPump className="text-blue-500 text-xl mt-1" />
                                    <div>
                                        <p className="text-sm text-gray-500">Fuel Type</p>
                                        <p className="font-semibold text-gray-900">{car.fuelType}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <AiOutlineNumber className="text-blue-500 text-xl mt-1" />
                                    <div>
                                        <p className="text-sm text-gray-500">VIN Number</p>
                                        <p className="font-semibold text-gray-900">SAV{car.id}54524</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <GiCarDoor className="text-blue-500 text-xl mt-1" />
                                    <div>
                                        <p className="text-sm text-gray-500">Doors</p>
                                        <p className="font-semibold text-gray-900">4</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <FiCalendar className="text-blue-500 text-xl mt-1" />
                                    <div>
                                        <p className="text-sm text-gray-500">Year</p>
                                        <p className="font-semibold text-gray-900">{car.year}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <BiPalette className="text-blue-500 text-xl mt-1" />
                                    <div>
                                        <p className="text-sm text-gray-500">Color</p>
                                        <p className="font-semibold text-gray-900">{car.color}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <MdEventSeat className="text-blue-500 text-xl mt-1" />
                                    <div>
                                        <p className="text-sm text-gray-500">Seats</p>
                                        <p className="font-semibold text-gray-900">5</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <GiGearStickPattern className="text-blue-500 text-xl mt-1" />
                                    <div>
                                        <p className="text-sm text-gray-500">Transmission</p>
                                        <p className="font-semibold text-gray-900">{car.transmission}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <BiTachometer className="text-blue-500 text-xl mt-1" />
                                    <div>
                                        <p className="text-sm text-gray-500">City MPG</p>
                                        <p className="font-semibold text-gray-900">26</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <BsSpeedometer2 className="text-blue-500 text-xl mt-1" />
                                    <div>
                                        <p className="text-sm text-gray-500">Engine Size</p>
                                        <p className="font-semibold text-gray-900">3.5L</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <MdSpeed className="text-blue-500 text-xl mt-1" />
                                    <div>
                                        <p className="text-sm text-gray-500">Highways MPG</p>
                                        <p className="font-semibold text-gray-900">33</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <AiOutlineCar className="text-blue-500 text-xl mt-1" />
                                    <div>
                                        <p className="text-sm text-gray-500">Drive Type</p>
                                        <p className="font-semibold text-gray-900">RWD</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Tabs Section */}
                        <div className="bg-white rounded-lg shadow-md">
                            <div className="border-b border-gray-200">
                                <div className="flex gap-8 px-6">
                                    <button
                                        onClick={() => setActiveTab('overview')}
                                        className={`py-4 font-semibold transition-colors relative ${
                                            activeTab === 'overview'
                                                ? 'text-gray-900'
                                                : 'text-gray-500 hover:text-gray-700'
                                        }`}
                                    >
                                        Overview
                                        {activeTab === 'overview' && (
                                            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-blue-600"></div>
                                        )}
                                    </button>
                                    <button
                                        onClick={() => setActiveTab('features')}
                                        className={`py-4 font-semibold transition-colors relative ${
                                            activeTab === 'features'
                                                ? 'text-gray-900'
                                                : 'text-gray-500 hover:text-gray-700'
                                        }`}
                                    >
                                        Features & Options
                                        {activeTab === 'features' && (
                                            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-blue-600"></div>
                                        )}
                                    </button>
                                    <button
                                        onClick={() => setActiveTab('location')}
                                        className={`py-4 font-semibold transition-colors relative ${
                                            activeTab === 'location'
                                                ? 'text-gray-900'
                                                : 'text-gray-500 hover:text-gray-700'
                                        }`}
                                    >
                                        Vehicle Location
                                        {activeTab === 'location' && (
                                            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-blue-600"></div>
                                        )}
                                    </button>
                                </div>
                            </div>
                            <div className="p-6">
                                {activeTab === 'overview' && (
                                    <div className="prose max-w-none">
                                        <p className="text-gray-700 leading-relaxed">
                                            {car.description || 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'}
                                        </p>
                                        <p className="text-gray-700 leading-relaxed mt-4">
                                            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                                        </p>
                                    </div>
                                )}
                                {activeTab === 'features' && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {car.option && car.option.map((feature: string) => (
                                            <div key={feature} className="flex items-center gap-2">
                                                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                                <span className="text-gray-700">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                                {activeTab === 'location' && (
                                    <div>
                                        <p className="text-gray-700 mb-4">
                                            <strong>Location:</strong> {car.location}
                                        </p>
                                        <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
                                            <p className="text-gray-500">Map placeholder</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* General Information */}
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">General Information</h3>
                            <ul className="space-y-2">
                                <li className="flex items-start gap-2">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                                    <span className="text-gray-700">Lorem ipsum dolor sit amet, consectetur adipiscing elit</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                                    <span className="text-gray-700">Consectetur adipiscing elit, sed do eiusmod tempor incididunt</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                                    <span className="text-gray-700">Ut enim ad minim veniam, quis nostrud exercitation</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Right Column - Sidebar */}
                    <div className="space-y-6">
                        {/* Schedule Test Drive */}
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <button 
                                onClick={() => handleAppointmentRequest('TEST_DRIVE')}
                                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:shadow-lg hover:shadow-blue-500/30 text-white font-semibold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-all duration-200 mb-3"
                            >
                                <FiCalendar className="text-lg" />
                                <span>Schedule Test Drive</span>
                            </button>
                            <button 
                                onClick={() => handleAppointmentRequest('INSPECTION')}
                                className="w-full border-2 border-gray-300 hover:border-gray-400 text-gray-700 font-semibold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors"
                            >
                                <FiDollarSign className="text-lg" />
                                <span>Request Inspection</span>
                            </button>
                        </div>

                        {/* Dealer Info */}
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <div className="flex items-center gap-4 mb-4">
                                <img
                                    src="https://ui-avatars.com/api/?name=David+Oremba&background=ef4444&color=fff"
                                    alt="Dealer"
                                    className="w-16 h-16 rounded-full"
                                />
                                <div>
                                    <h4 className="font-bold text-gray-900">{car.name}</h4>
                                    <p className="text-sm text-gray-500">Owner of listing</p>
                                </div>
                            </div>
                            <div className="space-y-3">
                                <input
                                    type="text"
                                    placeholder="Your Name"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                                <input
                                    type="email"
                                    placeholder="E-mail"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                                <input
                                    type="tel"
                                    placeholder="Phone"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                                <textarea
                                    placeholder="Message"
                                    rows={4}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                ></textarea>
                                <button className="w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors">
                                    <span>Message Dealer</span>
                                    <FiMessageCircle className="text-lg" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Appointment Form Modal */}
            {showAppointmentForm && (
                <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50 p-4">
                    <div className="bg-white p-6 rounded-xl shadow-2xl max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
                        <h2 className="text-2xl font-bold mb-4 text-gray-900">
                            {appointmentType === 'TEST_DRIVE' ? 'Schedule Test Drive' : 'Request Inspection'}
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Preferred Date *
                                </label>
                                <input
                                    type="date"
                                    name="appointmentDate"
                                    value={formData.appointmentDate}
                                    onChange={handleChange}
                                    required
                                    min={new Date().toISOString().split('T')[0]}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Preferred Time *
                                </label>
                                <input
                                    type="time"
                                    name="appointmentTime"
                                    value={formData.appointmentTime}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            {appointmentType === 'INSPECTION' && (
                                <>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Inspection Type *
                                        </label>
                                        <select
                                            value={inspectionType}
                                            onChange={(e) => setInspectionType(e.target.value as any)}
                                            required
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        >
                                            <option value="REMOTE">Remote Inspection (Expert comes to car)</option>
                                            <option value="GARAGE">Garage Inspection (At expert facility)</option>
                                            <option value="TEST_DRIVE">Test Drive with Expert</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Select Expert *
                                        </label>
                                        <select
                                            name="expertId"
                                            value={formData.expertId}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        >
                                            <option value="">Choose an expert...</option>
                                            {experts.map((expert: any) => (
                                                <option key={expert.id} value={expert.id}>
                                                    {expert.name} - {expert.specialty}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </>
                            )}

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Location *
                                </label>
                                <input
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    required
                                    placeholder="Meeting location"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Notes
                                </label>
                                <textarea
                                    name="notes"
                                    value={formData.notes}
                                    onChange={handleChange}
                                    rows={3}
                                    placeholder="Any additional information..."
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div className="flex justify-end space-x-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowAppointmentForm(false)}
                                    className="px-6 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 focus:outline-none transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={appointmentMutation.isLoading}
                                    className="px-6 py-2 text-white bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg hover:shadow-lg hover:shadow-blue-500/30 focus:outline-none disabled:opacity-50 transition-all duration-200"
                                >
                                    {appointmentMutation.isLoading
                                        ? 'Sending...'
                                        : 'Send Request'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CarDetailNew;
