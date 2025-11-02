import { useState } from 'react';
import { FC } from 'react';
import { Link, NavLink } from 'react-router-dom';
import logo from '@/assets/logo.png';
import { useAuth } from '@/context/authContext/authContext';
import { FaBars, FaTimes } from 'react-icons/fa';
import { FiShoppingCart, FiUser } from 'react-icons/fi';

const AppBar: FC = () => {
    const { signOut, user, isActive, isConnected } = useAuth();
    const [open, setOpen] = useState(false);
    const [showAlert, setShowAlert] = useState(!isActive);

    const navs = [
        { name: 'Home', path: '/' },
        { name: 'Shop', path: '/shop' },
        { name: 'Experts', path: '/Experts' },
        { name: 'Contact', path: '/Contact' },
    ];

    const handleCloseAlert = () => {
        setShowAlert(false);
    };
    const isUserActive = () => {
        return user && isActive;
    };
    return (
        <>
            <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md text-blue-600 shadow-lg border-b border-blue-100">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <Link to="/" className="flex items-center space-x-2">
                            <img
                                src={logo}
                                className="h-10"
                                alt="CarLinker Logo"
                            />
                          
                        </Link>
                        {/* Desktop Navigation */}
                        <div className="hidden lg:flex items-center space-x-8 flex-1 justify-center">
                            {navs.map((nav) => (
                                <NavLink
                                    key={nav.name}
                                    to={nav.path}
                                    className={({ isActive }) =>
                                        `text-sm font-medium transition-colors hover:text-blue-500 ${
                                            isActive ? 'text-blue-600 font-semibold' : 'text-blue-400'
                                        }`
                                    }
                                >
                                    {nav.name}
                                </NavLink>
                            ))}
                        </div>

                        {/* Right Side Icons */}
                        <div className="hidden lg:flex items-center space-x-6">
                            {user ? (
                                <>
                                    {user.userRole === 'USER' && (
                                        <>
                                            <Link
                                                to="/addcar/new"
                                                className="text-blue-400 hover:text-blue-600 transition-colors"
                                                title="Add Car"
                                            >
                                                <FiShoppingCart className="text-xl" />
                                            </Link>
                                            <Link
                                                to="/myprofile"
                                                className="flex items-center space-x-2 text-blue-400 hover:text-blue-600 transition-colors"
                                            >
                                                <FiUser className="text-xl" />
                                                <span className="text-sm">{user.name}</span>
                                            </Link>
                                        </>
                                    )}
                                    {user.userRole === 'ADMIN' && (
                                        <Link
                                            to="/dashbord"
                                            className="flex items-center space-x-2 text-blue-400 hover:text-blue-600 transition-colors"
                                        >
                                            <FiUser className="text-xl" />
                                            <span className="text-sm">Admin</span>
                                        </Link>
                                    )}
                                    {user.userRole === 'EXPERT' && (
                                        <Link
                                            to="/expert/dashboard"
                                            className="flex items-center space-x-2 text-blue-400 hover:text-blue-600 transition-colors"
                                        >
                                            <FiUser className="text-xl" />
                                            <span className="text-sm">Expert</span>
                                        </Link>
                                    )}
                                    <button
                                        onClick={signOut}
                                        className="text-sm text-blue-400 hover:text-blue-600 transition-colors"
                                    >
                                        Sign Out
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link
                                        to="/auth/signin"
                                        className="text-sm text-blue-400 hover:text-blue-600 transition-colors"
                                    >
                                        Sign In
                                    </Link>
                                    <Link
                                        to="/auth/signUp"
                                        className="bg-gradient-to-r from-blue-500 to-blue-600 hover:shadow-lg hover:shadow-blue-500/30 text-white px-4 py-2 rounded-md text-sm font-medium transition-all duration-200"
                                    >
                                        Register
                                    </Link>
                                </>
                            )}
                            <button className="text-blue-400 hover:text-blue-600 transition-colors">
                                <FiShoppingCart className="text-xl" />
                            </button>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setOpen(!open)}
                            className="lg:hidden text-blue-600 text-2xl"
                        >
                            {open ? <FaTimes /> : <FaBars />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {open && (
                    <div className="lg:hidden bg-white/95 backdrop-blur-md border-t border-blue-100">
                        <div className="px-4 py-4 space-y-3">
                            {navs.map((nav) => (
                                <NavLink
                                    key={nav.name}
                                    to={nav.path}
                                    onClick={() => setOpen(false)}
                                    className={({ isActive }) =>
                                        `block py-2 text-sm font-medium transition-colors ${
                                            isActive ? 'text-blue-600 font-semibold' : 'text-blue-400 hover:text-blue-600'
                                        }`
                                    }
                                >
                                    {nav.name}
                                </NavLink>
                            ))}
                            <div className="pt-4 border-t border-blue-100 space-y-3">
                                {user ? (
                                    <>
                                        <Link
                                            to={user.userRole === 'ADMIN' ? '/dashbord' : user.userRole === 'EXPERT' ? '/expert/dashboard' : '/myprofile'}
                                            onClick={() => setOpen(false)}
                                            className="block py-2 text-sm text-blue-400 hover:text-blue-600"
                                        >
                                            {user.userRole === 'USER' ? `Welcome, ${user.name}` : user.userRole}
                                        </Link>
                                        {user.userRole === 'USER' && (
                                            <Link
                                                to="/addcar/new"
                                                onClick={() => setOpen(false)}
                                                className="block py-2 text-sm text-blue-400 hover:text-blue-600"
                                            >
                                                Add Car
                                            </Link>
                                        )}
                                        <button
                                            onClick={() => {
                                                signOut();
                                                setOpen(false);
                                            }}
                                            className="block w-full text-left py-2 text-sm text-blue-400 hover:text-blue-600"
                                        >
                                            Sign Out
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            to="/auth/signin"
                                            onClick={() => setOpen(false)}
                                            className="block py-2 text-sm text-blue-400 hover:text-blue-600"
                                        >
                                            Sign In
                                        </Link>
                                        <Link
                                            to="/auth/signUp"
                                            onClick={() => setOpen(false)}
                                            className="block py-2 text-sm bg-gradient-to-r from-blue-500 to-blue-600 hover:shadow-lg hover:shadow-blue-500/30 text-white rounded-md text-center transition-all duration-200"
                                        >
                                            Register
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </nav>
            {showAlert &&
                !isUserActive() &&
                isConnected &&
                user?.userRole === 'USER' && (
                    <div className="bg-blue-50 border border-blue-400 text-blue-700 m-2 px-4 py-3 rounded-xl relative flex items-center justify-between shadow-sm">
                        <p className="mr-4">
                            Your account is not active. Please contact the admin
                            to verify your status.
                        </p>
                        <button
                            onClick={handleCloseAlert}
                            className="px-2 py-1 rounded-full bg-blue-200 hover:bg-blue-300 focus:outline-none focus:bg-blue-300 transition-colors"
                        >
                            <svg
                                className="fill-current h-4 w-4 text-blue-500"
                                role="button"
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 20 20"
                            >
                                <title>Close</title>
                                <path d="M14.348 14.849a1 1 0 0 1-1.414 1.414l-2.829-2.828-2.829 2.828a1 1 0 0 1-1.414-1.414l2.828-2.829-2.828-2.829a1 1 0 1 1 1.414-1.414l2.829 2.828 2.829-2.828a1 1 0 1 1 1.414 1.414l-2.828 2.829 2.828 2.829z" />
                            </svg>
                        </button>
                    </div>
                )}
        </>
    );
};

export default AppBar;
