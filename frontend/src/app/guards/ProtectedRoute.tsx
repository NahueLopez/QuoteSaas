import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../../entities/auth';

/**
 * Route guard: redirects to /login if not authenticated.
 */
export const ProtectedRoute = () => {
    const user = useAuthStore((s) => s.user);

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
};
