import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Zap, Menu, X, LogOut, LayoutDashboard } from 'lucide-react';
import { cn } from '../../../shared/lib/cn';
import { useAuthStore } from '../../../entities/auth';

const navLinks = [
    { to: '/', label: 'Inicio' },
    { to: '/create', label: 'Crear Presupuesto' },
];

export const Navbar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const { pathname } = useLocation();
    const navigate = useNavigate();
    const user = useAuthStore((s) => s.user);
    const logout = useAuthStore((s) => s.logout);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header className="sticky top-0 z-50 border-b border-border/50 glass">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="h-16 flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2.5 group">
                        <div className="w-9 h-9 bg-gradient-to-br from-brand-500 to-brand-700 rounded-xl flex items-center justify-center text-white shadow-lg shadow-brand-900/30 group-hover:shadow-brand-500/40 transition-shadow">
                            <Zap className="w-5 h-5" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm font-bold tracking-tight leading-tight">QuoteSaaS</span>
                            <span className="text-[9px] text-text-secondary leading-tight hidden sm:block">Presupuestos Profesionales</span>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.to}
                                to={link.to}
                                className={cn(
                                    'px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                                    pathname === link.to
                                        ? 'text-brand-400 bg-brand-500/10'
                                        : 'text-text-secondary hover:text-text-primary hover:bg-surface-hover'
                                )}
                            >
                                {link.label}
                            </Link>
                        ))}
                        {user && (
                            <Link
                                to="/dashboard"
                                className={cn(
                                    'px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                                    pathname.startsWith('/dashboard')
                                        ? 'text-brand-400 bg-brand-500/10'
                                        : 'text-text-secondary hover:text-text-primary hover:bg-surface-hover'
                                )}
                            >
                                Dashboard
                            </Link>
                        )}
                    </nav>

                    {/* CTA Buttons / User Menu */}
                    <div className="hidden md:flex items-center gap-3">
                        {user ? (
                            <>
                                <Link
                                    to="/dashboard"
                                    className="flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
                                >
                                    <LayoutDashboard className="w-4 h-4" />
                                    <span className="max-w-[120px] truncate">{user.fullName}</span>
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-text-secondary hover:text-danger hover:bg-danger/10 transition-colors"
                                >
                                    <LogOut className="w-4 h-4" />
                                    Salir
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
                                >
                                    Iniciar Sesión
                                </Link>
                                <Link
                                    to="/create"
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-brand-600 text-white hover:bg-brand-500 shadow-md shadow-brand-900/20 transition-all hover:shadow-brand-500/30"
                                >
                                    Crear Gratis
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-colors"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Toggle menu"
                    >
                        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileOpen && (
                    <div className="md:hidden pb-4 border-t border-border/30 mt-2 pt-4 animate-fade-in-up space-y-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.to}
                                to={link.to}
                                onClick={() => setMobileOpen(false)}
                                className={cn(
                                    'block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                                    pathname === link.to
                                        ? 'text-brand-400 bg-brand-500/10'
                                        : 'text-text-secondary hover:text-text-primary hover:bg-surface-hover'
                                )}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <div className="pt-3 border-t border-border/30 mt-3 space-y-2">
                            {user ? (
                                <>
                                    <Link
                                        to="/dashboard"
                                        onClick={() => setMobileOpen(false)}
                                        className="block px-3 py-2.5 rounded-lg text-sm font-medium text-text-secondary hover:text-text-primary"
                                    >
                                        Dashboard — {user.fullName}
                                    </Link>
                                    <button
                                        onClick={() => { handleLogout(); setMobileOpen(false); }}
                                        className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-danger hover:bg-danger/10"
                                    >
                                        Cerrar Sesión
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link
                                        to="/login"
                                        onClick={() => setMobileOpen(false)}
                                        className="block px-3 py-2.5 rounded-lg text-sm font-medium text-text-secondary hover:text-text-primary"
                                    >
                                        Iniciar Sesión
                                    </Link>
                                    <Link
                                        to="/create"
                                        onClick={() => setMobileOpen(false)}
                                        className="block text-center px-4 py-2.5 rounded-lg text-sm font-semibold bg-brand-600 text-white hover:bg-brand-500"
                                    >
                                        Crear Presupuesto Gratis
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
};
