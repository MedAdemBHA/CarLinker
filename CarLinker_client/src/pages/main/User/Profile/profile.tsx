import { useState } from 'react';
import { FiUser, FiTruck, FiCalendar, FiMessageSquare } from 'react-icons/fi';

import MyCarsComponent from '@/components/ui/profileElement/MyCarsComponent';
import MyProfileComponent from '@/components/ui/profileElement/MyProfileComponent';
import TestAppointmentComponent from '@/components/ui/profileElement/TestAppointmentComponent';
import MyConsultationsComponent from '@/components/ui/profileElement/MyConsultationsComponent';

export default function Profile() {
    const [selectedLink, setSelectedLink] = useState('profile');

    const menuItems = [
        { id: 'profile', label: 'My Profile', icon: FiUser },
        { id: 'cars', label: 'My Cars', icon: FiTruck },
        { id: 'appointment', label: 'Test Appointments', icon: FiCalendar },
        { id: 'consultations', label: 'My Consultations', icon: FiMessageSquare },
    ];

    const renderComponent = () => {
        switch (selectedLink) {
            case 'profile':
                return <MyProfileComponent />;
            case 'cars':
                return <MyCarsComponent />;
            case 'appointment':
                return <TestAppointmentComponent />;
            case 'consultations':
                return <MyConsultationsComponent />;
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="space-y-6">
                    {/* Page Header */}
                    <div className="mb-6">
                        <h1 className="text-3xl font-bold text-blue-600">My Account</h1>
                        <p className="text-blue-500 mt-1">Manage your profile and preferences</p>
                    </div>

                    {/* Enhanced Horizontal Navigation */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-2">
                        <nav className="flex gap-2 overflow-x-auto scrollbar-hide">
                            {menuItems.map((item) => {
                                const Icon = item.icon;
                                const isActive = selectedLink === item.id;
                                
                                return (
                                    <button
                                        key={item.id}
                                        onClick={() => setSelectedLink(item.id)}
                                        className={`flex items-center gap-3 px-6 py-3 whitespace-nowrap rounded-xl transition-all duration-200 relative group ${
                                            isActive
                                                ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/30'
                                                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                        }`}
                                    >
                                        <Icon className={`text-xl transition-transform group-hover:scale-110 ${
                                            isActive ? 'text-white' : 'text-gray-400'
                                        }`} />
                                        <span className="text-[15px] font-medium">{item.label}</span>
                                        {isActive && (
                                            <div className="absolute inset-0 rounded-xl bg-white/20 animate-pulse"></div>
                                        )}
                                    </button>
                                );
                            })}
                        </nav>
                    </div>

                    {/* Main Content */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 lg:p-8">
                        {renderComponent()}
                    </div>
                </div>
            </div>
        </div>
    );
}
