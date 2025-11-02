import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiUsers, FiAward, FiCreditCard, FiUserCheck, FiTruck, FiSettings, FiLogOut } from 'react-icons/fi';
import { useAuth } from '@/context/authContext/authContext';

interface DashboardLayoutProps {
    children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
    const location = useLocation();
    const auth = useAuth();

    const menuItems = [
        { path: '/dashbord', icon: FiUsers, label: 'Dashboard', exact: true },
        { path: '/dashbord/car', icon: FiTruck, label: 'Cars' },
        { path: '/dashbord/experts', icon: FiAward, label: 'Experts' },
        { path: '/dashbord/subscriptions', icon: FiCreditCard, label: 'Subscriptions' },
        { path: '/dashbord/onboarding', icon: FiUserCheck, label: 'Onboarding' },
    ];

    const isActive = (path: string, exact?: boolean) => {
        if (exact) {
            return location.pathname === path;
        }
        return location.pathname.startsWith(path);
    };

    return (
        <div className="flex h-screen bg-[#F8FAFC] overflow-hidden">
            {/* Compact Icon Sidebar */}
            <aside className="w-20 bg-white flex flex-col items-center py-6 shadow-sm">
                {/* Logo */}
                <Link to="/dashbord" className="mb-8">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow">
                        <span className="text-white font-bold text-lg">CL</span>
                    </div>
                </Link>

                {/* Navigation */}
                <nav className="flex-1 flex flex-col space-y-4">
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const active = isActive(item.path, item.exact);
                        
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`relative w-12 h-12 flex items-center justify-center rounded-xl transition-all duration-200 group ${
                                    active
                                        ? 'bg-blue-50 text-blue-600'
                                        : 'text-gray-400 hover:bg-gray-50 hover:text-gray-700'
                                }`}
                                title={item.label}
                            >
                                <Icon className="text-xl" />
                                
                                {/* Tooltip */}
                                <div className="absolute left-full ml-4 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50">
                                    {item.label}
                                    <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-gray-900"></div>
                                </div>
                            </Link>
                        );
                    })}
                </nav>

                {/* Bottom Section */}
                <div className="flex flex-col items-center space-y-4 mt-4">
                    {/* Settings */}
                    <button className="w-12 h-12 flex items-center justify-center rounded-xl text-gray-400 hover:bg-gray-50 hover:text-gray-700 transition-all duration-200 group relative" title="Settings">
                        <FiSettings className="text-xl" />
                        <div className="absolute left-full ml-4 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50">
                            Settings
                            <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-gray-900"></div>
                        </div>
                    </button>

                    {/* User Profile */}
                    <div className="relative group">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center cursor-pointer">
                            <span className="text-white font-semibold text-sm">
                                {auth.user?.name?.charAt(0) || 'A'}
                            </span>
                        </div>
                        
                        {/* Logout button on hover */}
                        <Link
                            to="/auth/signin"
                            onClick={() => auth.signOut()}
                            className="absolute left-full ml-4 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 flex items-center gap-2"
                        >
                            <FiLogOut className="text-lg" />
                            Sign out
                            <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-gray-900"></div>
                        </Link>
                    </div>
                </div>
            </aside>

            {/* Main Content - No Header */}
            <div className="flex-1 flex flex-col overflow-hidden">
                <main className="flex-1 overflow-y-auto bg-[#F8FAFC]">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
