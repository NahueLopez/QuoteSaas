import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from '../../widgets/navbar/ui/Navbar';

/**
 * Root layout that wraps ALL routes.
 * Conditionally hides the Navbar on pages that have their own header (e.g. /create editor).
 */
export const RootLayout = () => {
    const { pathname } = useLocation();

    // Pages that handle their own header/navigation
    const hideNavbar = pathname === '/create';

    return (
        <div className="min-h-screen bg-surface font-sans text-text-primary">
            {!hideNavbar && <Navbar />}
            <Outlet />
        </div>
    );
};
