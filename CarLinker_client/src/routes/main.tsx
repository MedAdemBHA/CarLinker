import { Suspense, useEffect, useState } from 'react';

import { Outlet, Route, Routes } from 'react-router-dom';

import { useQuery } from '@tanstack/react-query';

import { getMyProfile } from '@/api/services/userController';
import MyAsideComponent from '@/components/ui/aside/aside';
import { useAuth } from '@/context/authContext/authContext';
import AdminRouter from '@/context/ProtectionRouter/AdminRouter';
import UserRouter from '@/context/ProtectionRouter/UserRouter';
import ExpertRouter from '@/context/ProtectionRouter/ExpertRouter';
import { queryClient } from '@/main';
import AccountSettings from '@/pages/main/AddCar/addFormCard';
import CarForm from '@/pages/main/AddCar/addFormCard';
import AdminDashboardCar from '@/pages/main/AdminDashbord/adminDashbordCar';
import AdminDashboardUsers from '@/pages/main/AdminDashbord/adminDashbordUsers';
import AdminDashboardExperts from '@/pages/main/AdminDashbord/adminDashbordExperts';
import AdminDashboardSubscriptions from '@/pages/main/AdminDashbord/adminDashboardSubscriptions';
import AdminDashboardOnboarding from '@/pages/main/AdminDashbord/adminDashboardOnboarding';
import EditUser from '@/pages/main/AdminDashbord/editUser';
import Contact from '@/pages/main/Contact/contact';
import Explorecars from '@/pages/main/Expore Cars/explore';
import CarDetail from '@/pages/main/Expore Cars/carDetailNew';
import ExpertsList from '@/pages/main/Experts/expertsList';
import ExpertDetail from '@/pages/main/Experts/expertDetail';
import ExpertProfile from '@/pages/main/ExpertDashboard/expertProfile';
import ShopList from '@/pages/main/Shop/ShopList';
import ProductDetail from '@/pages/main/Shop/ProductDetail';
import OnboardingLayout from '@/pages/expert/Onboarding/OnboardingLayout';
import ExpertDashboard from '@/pages/expert/Dashboard/ExpertDashboard';
import ExpertReservations from '@/pages/expert/Reservations/ExpertReservations';
import Home from '@/pages/main/Home';
import MainLayout from '@/pages/main/mainLayout';
import NotAccess from '@/pages/main/noacces/notAccess';
import NotFoundPage from '@/pages/main/notFound/notFound';
import Profile from '@/pages/main/User/Profile/profile';

import { TESelect } from 'tw-elements-react';

const MainRoutes = () => {
    const auth = useAuth();
    const MyProfile = useQuery(
        ['MyProfile'],
        () => getMyProfile(auth.token || ''),
        {
            enabled: auth.isConnected && auth.user?.userRole === 'USER',
            onSuccess: (data) => {
                auth.status({
                    isActive: data.isActive,
                });
            },
        },
    );

    const [user, setUser] = useState({
        isConnected: false,
        userRole: '',
    });

    useEffect(() => {
        setUser((prevUser) => ({
            ...prevUser,
            isConnected: auth.isConnected,
            userRole: auth.user?.userRole || '',
        }));
    }, [auth.isConnected, auth.user?.userRole]);

    return (
        <Routes>
            <Route path="/" element={<MainLayout />}>
                <Route index element={<Home />} />

                <Route path="/Explore" element={<Explorecars />} />
                <Route path="/cars/:id" element={<CarDetail />} />
                <Route
                    path="/myprofile"
                    element={
                        <UserRouter user={user}>
                            <Profile />
                        </UserRouter>
                    }
                />
                <Route
                    path="/dashbord"
                    element={
                        <AdminRouter user={user}>
                            <AdminDashboardUsers />
                        </AdminRouter>
                    }
                />
                <Route
                    path="/dashbord/car"
                    element={
                        <AdminRouter user={user}>
                            <AdminDashboardCar />
                        </AdminRouter>
                    }
                />
                <Route
                    path="/dashbord/experts"
                    element={
                        <AdminRouter user={user}>
                            <AdminDashboardExperts />
                        </AdminRouter>
                    }
                />
                <Route
                    path="/dashbord/subscriptions"
                    element={
                        <AdminRouter user={user}>
                            <AdminDashboardSubscriptions />
                        </AdminRouter>
                    }
                />
                <Route
                    path="/dashbord/onboarding"
                    element={
                        <AdminRouter user={user}>
                            <AdminDashboardOnboarding />
                        </AdminRouter>
                    }
                />
                <Route
                    path="/dashbord/:id"
                    element={
                        <AdminRouter user={user}>
                            <EditUser />
                        </AdminRouter>
                    }
                />

                <Route path="/experts" element={<ExpertsList />} />
                <Route path="/experts/:id" element={<ExpertDetail />} />
                <Route path="/shop" element={<ShopList />} />
                <Route path="/shop/:id" element={<ProductDetail />} />
                <Route
                    path="/expert/profile"
                    element={
                        <ExpertRouter user={user}>
                            <ExpertProfile />
                        </ExpertRouter>
                    }
                />
                <Route
                    path="/expert/onboarding"
                    element={
                        <ExpertRouter user={user}>
                            <OnboardingLayout />
                        </ExpertRouter>
                    }
                />
                <Route
                    path="/expert/dashboard"
                    element={
                        <ExpertRouter user={user}>
                            <ExpertDashboard />
                        </ExpertRouter>
                    }
                />
                <Route
                    path="/expert/reservations"
                    element={
                        <ExpertRouter user={user}>
                            <ExpertReservations />
                        </ExpertRouter>
                    }
                />
                <Route path="/contact" element={<Contact />} />
                <Route
                    path="/addcar"
                    element={
                        <UserRouter user={user}>
                            <Outlet />
                        </UserRouter>
                    }
                />

                <Route
                    path="/addcar/update/:id"
                    element={
                        <Suspense>
                            <CarForm />
                        </Suspense>
                    }
                />
                <Route
                    path="/addcar/new"
                    element={
                        <Suspense>
                            <CarForm />
                        </Suspense>
                    }
                />

                <Route path="*" element={<NotFoundPage />} />
                <Route path="/noaccess" element={<NotAccess />} />
            </Route>
        </Routes>
    );
};

export default MainRoutes;
