import React from 'react';
import AdminSidebar from './AdminSidebar';

const Skeleton: React.FC = () => {
    return (
        <div className="flex min-h-screen bg-gray-50 pt-16">
            <AdminSidebar />
            <div className="flex-1 ml-20">
                {/* Hero Skeleton */}
                <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 text-white py-12 animate-pulse">
                    <div className="container mx-auto px-4">
                        <div className="h-10 bg-gray-700 rounded w-64 mb-2"></div>
                        <div className="h-6 bg-gray-700 rounded w-96"></div>
                    </div>
                </div>

                <main className="container mx-auto px-4 py-8">
                    {/* Statistics Skeleton */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="bg-white rounded-2xl shadow-md p-6 animate-pulse">
                                <div className="flex items-center justify-between">
                                    <div className="flex-1">
                                        <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                                        <div className="h-8 bg-gray-200 rounded w-16"></div>
                                    </div>
                                    <div className="w-12 h-12 bg-red-100 rounded-full"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                    {/* Table Skeleton */}
                    <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                        <div className="p-6 border-b border-gray-200 animate-pulse">
                            <div className="h-6 bg-gray-200 rounded w-32"></div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        {[1, 2, 3, 4, 5].map((i) => (
                                            <th key={i} className="px-6 py-3">
                                                <div className="h-4 bg-gray-200 rounded w-20 animate-pulse"></div>
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {[1, 2, 3, 4, 5].map((i) => (
                                        <tr key={i} className="animate-pulse">
                                            <td className="px-6 py-4">
                                                <div className="h-4 bg-gray-200 rounded w-32"></div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="h-4 bg-gray-200 rounded w-24"></div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="h-6 bg-gray-200 rounded-full w-16"></div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="h-4 bg-gray-200 rounded w-20"></div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="h-4 bg-gray-200 rounded w-16"></div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Skeleton;
