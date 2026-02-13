import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Zap, Mail, Lock, User, ArrowRight, Eye, EyeOff, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAuthStore } from '../../entities/auth';

export const RegisterPage = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();
    const { register, isLoading, error, clearError } = useAuthStore();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await register(name, email, password);
            navigate('/dashboard');
        } catch {
            // error is already set in the store
        }
    };

    return (
        <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-12">
            {/* Background effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/3 right-1/3 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[120px]" />
            </div>

            <div className="relative w-full max-w-md">
                {/* Logo */}
                <div className="text-center mb-8">
                    <Link to="/" className="inline-flex items-center gap-2.5 mb-6">
                        <div className="w-10 h-10 bg-gradient-to-br from-brand-500 to-brand-700 rounded-xl flex items-center justify-center text-white shadow-lg shadow-brand-900/30">
                            <Zap className="w-6 h-6" />
                        </div>
                    </Link>
                    <h1 className="text-2xl font-extrabold tracking-tight">Creá tu cuenta</h1>
                    <p className="text-sm text-text-secondary mt-1">14 días de prueba gratis — sin tarjeta de crédito</p>
                </div>

                {/* Form Card */}
                <div className="p-8 rounded-2xl border border-border/50 bg-surface-card/50 backdrop-blur-sm shadow-xl">
                    {/* Error Alert */}
                    {error && (
                        <div className="mb-5 flex items-center gap-2 px-4 py-3 rounded-lg bg-danger/10 border border-danger/20 text-danger text-sm">
                            <AlertCircle className="w-4 h-4 flex-shrink-0" />
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Name */}
                        <div>
                            <label htmlFor="register-name" className="block text-sm font-medium text-text-secondary mb-1.5">
                                Nombre completo
                            </label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary/40" />
                                <input
                                    id="register-name"
                                    type="text"
                                    required
                                    autoComplete="name"
                                    value={name}
                                    onChange={(e) => { setName(e.target.value); clearError(); }}
                                    placeholder="Juan Pérez"
                                    className="w-full h-11 pl-10 pr-4 rounded-lg border border-border bg-surface text-sm text-text-primary placeholder:text-text-secondary/40 focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all"
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div>
                            <label htmlFor="register-email" className="block text-sm font-medium text-text-secondary mb-1.5">
                                Email
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary/40" />
                                <input
                                    id="register-email"
                                    type="email"
                                    required
                                    autoComplete="email"
                                    value={email}
                                    onChange={(e) => { setEmail(e.target.value); clearError(); }}
                                    placeholder="tu@email.com"
                                    className="w-full h-11 pl-10 pr-4 rounded-lg border border-border bg-surface text-sm text-text-primary placeholder:text-text-secondary/40 focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label htmlFor="register-password" className="block text-sm font-medium text-text-secondary mb-1.5">
                                Contraseña
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary/40" />
                                <input
                                    id="register-password"
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    minLength={8}
                                    autoComplete="new-password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Mínimo 8 caracteres"
                                    className="w-full h-11 pl-10 pr-11 rounded-lg border border-border bg-surface text-sm text-text-primary placeholder:text-text-secondary/40 focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary/40 hover:text-text-secondary transition-colors"
                                    tabIndex={-1}
                                >
                                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full flex items-center justify-center gap-2 h-11 rounded-lg text-sm font-bold bg-brand-600 text-white hover:bg-brand-500 shadow-md shadow-brand-900/20 transition-all disabled:opacity-50 disabled:pointer-events-none"
                        >
                            {isLoading ? (
                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    Crear Cuenta
                                    <ArrowRight className="w-4 h-4" />
                                </>
                            )}
                        </button>
                    </form>

                    {/* Benefits */}
                    <div className="mt-6 pt-5 border-t border-border/30 space-y-2">
                        {[
                            'Presupuestos ilimitados',
                            'Sin tarjeta — cancelá cuando quieras',
                        ].map((item) => (
                            <div key={item} className="flex items-center gap-2 text-xs text-text-secondary/60">
                                <CheckCircle2 className="w-3.5 h-3.5 text-success flex-shrink-0" />
                                {item}
                            </div>
                        ))}
                    </div>

                    {/* Divider */}
                    <div className="flex items-center gap-3 my-6">
                        <div className="flex-1 h-px bg-border" />
                        <span className="text-xs text-text-secondary/50">o</span>
                        <div className="flex-1 h-px bg-border" />
                    </div>

                    {/* Login link */}
                    <p className="text-center text-sm text-text-secondary">
                        ¿Ya tenés cuenta?{' '}
                        <Link to="/login" className="text-brand-400 hover:text-brand-300 font-semibold transition-colors">
                            Iniciá sesión
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};
