import { Navigate } from 'react-router-dom';

interface ExpertRouterProps {
    user: {
        isConnected: boolean;
        userRole: string;
    };
    children: JSX.Element;
}

const ExpertRouter = ({ user, children }: ExpertRouterProps) => {
    if (!user.isConnected) {
        return <Navigate to="/auth/signin" replace />;
    }

    if (user.userRole !== 'EXPERT') {
        return <Navigate to="/noaccess" replace />;
    }

    return children;
};

export default ExpertRouter;
