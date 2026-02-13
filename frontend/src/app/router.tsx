import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from './layouts/RootLayout';
import { LandingPage } from '../pages/LandingPage';
import { QuotePage } from '../pages/QuotePage';
import { LoginPage } from '../pages/auth/LoginPage';
import { RegisterPage } from '../pages/auth/RegisterPage';
import { PublicQuotePage } from '../pages/PublicQuotePage';
import { ProtectedRoute } from './guards/ProtectedRoute';
import { DashboardLayout } from './layouts/DashboardLayout';
import { DashboardPage } from '../pages/dashboard/DashboardPage';
import { QuotesListPage } from '../pages/dashboard/QuotesListPage';
import { QuoteDetailPage } from '../pages/dashboard/QuoteDetailPage';
import { CreateQuoteDashboardPage } from '../pages/dashboard/CreateQuoteDashboardPage';
import { ClientsPage } from '../pages/dashboard/ClientsPage';
import { SettingsPage } from '../pages/dashboard/SettingsPage';

export const router = createBrowserRouter([
    {
        element: <RootLayout />,
        children: [
            // ─── Public Routes ─────────────────────────────────────────
            { path: '/', element: <LandingPage /> },
            { path: '/create', element: <QuotePage /> },
            { path: '/login', element: <LoginPage /> },
            { path: '/register', element: <RegisterPage /> },
            { path: '/quote/:token', element: <PublicQuotePage /> },

            // ─── Protected Routes (Dashboard) ─────────────────────────
            {
                element: <ProtectedRoute />,
                children: [
                    {
                        path: '/dashboard',
                        element: <DashboardLayout />,
                        children: [
                            { index: true, element: <DashboardPage /> },
                            { path: 'quotes', element: <QuotesListPage /> },
                            { path: 'quotes/:id', element: <QuoteDetailPage /> },
                            { path: 'create', element: <CreateQuoteDashboardPage /> },
                            { path: 'clients', element: <ClientsPage /> },
                            { path: 'settings', element: <SettingsPage /> },
                        ],
                    },
                ],
            },
        ],
    },
]);
