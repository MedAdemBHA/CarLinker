import { useAuth } from '@/context/authContext/authContext';
import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { FiCalendar, FiClock, FiDollarSign, FiActivity } from 'react-icons/fi';
import ExpertLayout from '@/components/ui/dashbord/ExpertLayout';

const ExpertDashboard = () => {
    const auth = useAuth();
    const navigate = useNavigate();

    const { data: onboardingStatus, isLoading } = useQuery(['onboardingStatus'], async () => {
        const response = await fetch('http://localhost:8083/api/expert/onboarding/status', {
            headers: { Authorization: `Bearer ${auth.token}` },
        });
        if (response.ok) return response.json();
        return null;
    });

    // Redirect to onboarding if not completed
    useEffect(() => {
        if (onboardingStatus && (onboardingStatus.status === 'PENDING' || onboardingStatus.status === 'IN_PROGRESS')) {
            navigate('/expert/onboarding');
        }
    }, [onboardingStatus, navigate]);

    if (isLoading) {
        return (
            <ExpertLayout>
                <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                        <p className="mt-4 text-gray-600">Loading...</p>
                    </div>
                </div>
            </ExpertLayout>
        );
    }

    return (
        <ExpertLayout>
            <div className="p-8 space-y-6">
                {/* Page Header */}
                <div className="mb-6">
                    <h1 className="text-3xl font-bold text-gray-900">Welcome, {auth.user?.name}!</h1>
                    <p className="text-gray-500 mt-1">Manage your expert services and consultations</p>
                </div>

                {/* Status Alert */}
                {onboardingStatus && (onboardingStatus.status === 'AWAITING_APPROVAL' || onboardingStatus.status === 'COMPLETED') && (
                    <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
                        <div className="flex">
                            <div className="flex-shrink-0">
                                <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div className="ml-3">
                                <p className="text-sm text-yellow-700">
                                    Your application is pending admin approval. You'll receive a 15-day free trial once approved!
                                </p>
                                <button
                                    onClick={() => navigate('/expert/onboarding')}
                                    className="text-sm font-medium text-yellow-700 underline mt-1"
                                >
                                    View Application Status →
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {onboardingStatus && onboardingStatus.status === 'APPROVED' && (
                    <div className="bg-green-50 border-l-4 border-green-400 p-4 mb-6">
                        <div className="flex">
                            <div className="flex-shrink-0">
                                <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div className="ml-3">
                                <p className="text-sm text-green-700">
                                    🎉 Congratulations! Your account is active with a 15-day free trial.
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {onboardingStatus && onboardingStatus.status === 'REJECTED' && (
                    <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-6">
                        <div className="flex">
                            <div className="flex-shrink-0">
                                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div className="ml-3">
                                <p className="text-sm text-red-700">
                                    Your application was not approved. Please contact support for more information.
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {onboardingStatus && (onboardingStatus.status === 'PENDING' || onboardingStatus.status === 'IN_PROGRESS') && (
                    <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
                        <div className="flex">
                            <div className="flex-shrink-0">
                                <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div className="ml-3">
                                <p className="text-sm text-blue-700">
                                    Complete your onboarding to submit your application for approval.
                                </p>
                                <Link to="/expert/onboarding" className="text-sm font-medium text-blue-700 underline mt-1 inline-block">
                                    Continue Onboarding →
                                </Link>
                            </div>
                        </div>
                    </div>
                )}

                {/* Statistics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                                    <FiCalendar className="text-2xl text-white" />
                                </div>
                            </div>
                            <p className="text-4xl font-bold mb-2">0</p>
                            <p className="text-white/90 text-sm font-medium">Total Consultations</p>
                        </div>
                        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full"></div>
                    </div>
                    <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                                    <FiClock className="text-2xl text-white" />
                                </div>
                            </div>
                            <p className="text-4xl font-bold mb-2">0</p>
                            <p className="text-white/90 text-sm font-medium">Pending Requests</p>
                        </div>
                        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full"></div>
                    </div>
                    <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                                    <FiDollarSign className="text-2xl text-white" />
                                </div>
                            </div>
                            <p className="text-4xl font-bold mb-2">0 DT</p>
                            <p className="text-white/90 text-sm font-medium">This Month Revenue</p>
                        </div>
                        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full"></div>
                    </div>
                    <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                                    <FiActivity className="text-2xl text-white" />
                                </div>
                            </div>
                            <p className="text-4xl font-bold mb-2">0</p>
                            <p className="text-white/90 text-sm font-medium">Active Services</p>
                        </div>
                        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full"></div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Link to="/expert/profile" className="p-4 border-2 border-blue-200 rounded-xl hover:border-blue-500 hover:shadow-md transition">
                            <div className="flex items-center mb-2">
                                <svg className="w-6 h-6 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                                <h3 className="font-semibold text-blue-600">Manage Profile</h3>
                            </div>
                            <p className="text-sm text-gray-600">Update your information</p>
                        </Link>
                        <Link to="/expert/reservations" className="p-4 border-2 border-green-200 rounded-xl hover:border-green-500 hover:shadow-md transition">
                            <div className="flex items-center mb-2">
                                <svg className="w-6 h-6 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                <h3 className="font-semibold text-green-600">Reservations</h3>
                            </div>
                            <p className="text-sm text-gray-600">View and manage bookings</p>
                        </Link>
                        <div className="p-4 border-2 border-gray-200 rounded-xl opacity-50">
                            <div className="flex items-center mb-2">
                                <svg className="w-6 h-6 text-gray-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <h3 className="font-semibold text-gray-600">Services</h3>
                            </div>
                            <p className="text-sm text-gray-600">Coming soon</p>
                        </div>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
                    <div className="text-center py-8 text-gray-500">
                        <p>No recent activity</p>
                        <p className="text-sm mt-2">Start receiving consultation requests to see activity here</p>
                    </div>
                </div>
            </div>
        </ExpertLayout>
    );
};

export default ExpertDashboard;
