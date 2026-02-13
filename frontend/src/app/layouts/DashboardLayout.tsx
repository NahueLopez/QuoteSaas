import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, FileText, Users, Settings } from 'lucide-react';
import { cn } from '../../shared/lib/cn';

const sidebarLinks = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/dashboard/quotes', label: 'Presupuestos', icon: FileText },
    { to: '/dashboard/clients', label: 'Clientes', icon: Users },
    { to: '/dashboard/settings', label: 'Configuración', icon: Settings },
];

/**
 * Dashboard layout with a fixed sidebar + main content area.
 * Uses React Router's <NavLink> for active-state styling.
 */
export const DashboardLayout = () => {
    return (
        <div className="flex min-h-[calc(100vh-64px)]">
            {/* Sidebar */}
            <aside className="hidden md:flex w-64 flex-col border-r border-border bg-surface-card/30 backdrop-blur-sm">
                <nav className="flex flex-col gap-1 p-4">
                    {sidebarLinks.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            end={link.end}
                            className={({ isActive }) =>
                                cn(
                                    'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
                                    isActive
                                        ? 'bg-brand-600/15 text-brand-400 shadow-sm'
                                        : 'text-text-secondary hover:text-text-primary hover:bg-surface-hover'
                                )
                            }
                        >
                            <link.icon className="w-4 h-4" />
                            {link.label}
                        </NavLink>
                    ))}
                </nav>
            </aside>

            {/* Main content */}
            <main className="flex-1 p-6 md:p-8 overflow-auto">
                <Outlet />
            </main>
        </div>
    );
};
