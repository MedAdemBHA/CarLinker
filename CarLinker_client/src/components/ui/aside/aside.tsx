import { Link, useLocation } from 'react-router-dom';
import { FiUsers, FiAward, FiCreditCard, FiUserCheck, FiGrid, FiTruck } from 'react-icons/fi';

const MyAsideComponent: React.FC = () => {
    const location = useLocation();

    const menuItems = [
        { path: '/dashbord', icon: FiUsers, label: 'All Users', exact: true },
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
        <aside className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-20 bg-white border-r border-gray-200 flex flex-col items-center py-8 space-y-8 z-30">
            {/* Logo */}
            <Link to="/dashbord" className="mb-4">
                <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow">
                    <FiGrid className="text-white text-2xl" />
                </div>
            </Link>

            {/* Menu Items */}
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
                                    ? 'bg-red-50 text-red-500'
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
        </aside>
    );
};

export default MyAsideComponent;
