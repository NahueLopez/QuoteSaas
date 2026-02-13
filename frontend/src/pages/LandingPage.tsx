import { Link } from 'react-router-dom';
import {
    Zap, ArrowRight, FileText, Palette, Send,
    CheckCircle2, Shield, Globe, Clock,
    Star, ChevronRight,
} from 'lucide-react';

// ─── Feature Cards Data ─────────────────────────────────────────────────────

const features = [
    {
        icon: FileText,
        title: 'Editor en Tiempo Real',
        description: 'Configura ítems, impuestos y condiciones. Visualiza cambios al instante en la vista previa.',
        gradient: 'from-blue-500 to-cyan-500',
    },
    {
        icon: Palette,
        title: 'Plantillas Premium',
        description: 'Diseños modernos, clásicos y minimalistas. Personaliza color y logo de tu marca.',
        gradient: 'from-brand-500 to-purple-500',
    },
    {
        icon: Send,
        title: 'Compartir al Instante',
        description: 'Genera un link único o descarga en PDF. Tu cliente lo ve hermoso desde cualquier dispositivo.',
        gradient: 'from-emerald-500 to-teal-500',
    },
];

const proFeatures = [
    { icon: Globe, text: 'Links públicos con seguimiento de apertura' },
    { icon: Shield, text: 'Aceptación digital de presupuestos' },
    { icon: Clock, text: 'Historial completo y versionado' },
    { icon: Star, text: 'Base de datos de clientes y productos' },
];

// ─── Landing Page ───────────────────────────────────────────────────────────

export const LandingPage = () => {
    return (
        <div className="overflow-hidden">
            {/* ════════════════════ HERO ════════════════════ */}
            <section className="relative py-20 md:py-32 px-4">
                {/* Background effects */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-brand-600/8 rounded-full blur-[120px]" />
                    <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-600/6 rounded-full blur-[100px]" />
                    {/* Grid pattern */}
                    <div
                        className="absolute inset-0 opacity-[0.03]"
                        style={{
                            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                            backgroundSize: '60px 60px',
                        }}
                    />
                </div>

                <div className="relative max-w-5xl mx-auto text-center">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold mb-8 animate-fade-in-up">
                        <Zap className="w-3.5 h-3.5" />
                        Generador de Presupuestos Nº1 en Argentina
                    </div>

                    {/* Headline */}
                    <h1
                        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6 animate-fade-in-up"
                        style={{ animationDelay: '100ms' }}
                    >
                        Presupuestos que{' '}
                        <span className="bg-gradient-to-r from-brand-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                            cierran ventas
                        </span>
                    </h1>

                    {/* Subheadline */}
                    <p
                        className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up"
                        style={{ animationDelay: '200ms' }}
                    >
                        Creá presupuestos profesionales en segundos. Elegí tu plantilla,
                        personalizá tu marca y enviálos con un link — sin descargar nada.
                    </p>

                    {/* CTA Buttons */}
                    <div
                        className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up"
                        style={{ animationDelay: '300ms' }}
                    >
                        <Link
                            to="/create"
                            className="group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl text-base font-bold bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-xl shadow-brand-900/30 hover:shadow-brand-500/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
                        >
                            Crear Presupuesto Gratis
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                        <Link
                            to="/login"
                            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-medium text-text-secondary border border-border hover:border-border hover:bg-surface-hover transition-all"
                        >
                            Ya tengo cuenta
                            <ChevronRight className="w-4 h-4" />
                        </Link>
                    </div>

                    {/* Social proof */}
                    <div
                        className="flex items-center justify-center gap-6 mt-12 text-xs text-text-secondary/60 animate-fade-in-up"
                        style={{ animationDelay: '400ms' }}
                    >
                        <div className="flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                            100% Gratis — Sin tarjeta
                        </div>
                        <div className="flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                            PDF profesional
                        </div>
                        <div className="flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                            3 plantillas premium
                        </div>
                    </div>
                </div>
            </section>

            {/* ════════════════════ FEATURES ════════════════════ */}
            <section className="py-20 md:py-28 px-4 relative">
                <div className="max-w-6xl mx-auto">
                    {/* Section header */}
                    <div className="text-center mb-16">
                        <p className="text-xs font-semibold text-brand-400 uppercase tracking-widest mb-3">
                            Potente y Simple
                        </p>
                        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
                            Todo lo que necesitás, nada más
                        </h2>
                        <p className="text-text-secondary max-w-lg mx-auto">
                            Diseñado para freelancers, agencias y pymes que quieren presupuestar en minutos — no en horas.
                        </p>
                    </div>

                    {/* Feature cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {features.map((feature, i) => (
                            <div
                                key={feature.title}
                                className="group relative p-6 rounded-2xl border border-border/50 bg-surface-card/30 backdrop-blur-sm hover:border-brand-500/30 hover:bg-surface-card/60 transition-all duration-300 animate-fade-in-up"
                                style={{ animationDelay: `${i * 100}ms` }}
                            >
                                {/* Icon */}
                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                    <feature.icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                                <p className="text-sm text-text-secondary leading-relaxed">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ════════════════════ HOW IT WORKS ════════════════════ */}
            <section className="py-20 md:py-28 px-4 border-t border-border/30">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-16">
                        <p className="text-xs font-semibold text-brand-400 uppercase tracking-widest mb-3">
                            Así de fácil
                        </p>
                        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
                            3 pasos. 2 minutos.
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                        {[
                            {
                                step: '01',
                                title: 'Completá los datos',
                                desc: 'Ingresá tu empresa, los datos del cliente y los ítems del presupuesto.',
                            },
                            {
                                step: '02',
                                title: 'Elegí tu estilo',
                                desc: 'Seleccioná una plantilla y personalizá con los colores de tu marca.',
                            },
                            {
                                step: '03',
                                title: 'Enviá y cobrá',
                                desc: 'Descargá el PDF o compartí con un link. Tu cliente lo aprueba al instante.',
                            },
                        ].map((item, i) => (
                            <div
                                key={item.step}
                                className="text-center animate-fade-in-up"
                                style={{ animationDelay: `${i * 150}ms` }}
                            >
                                <div className="text-5xl font-black text-brand-600/20 mb-4 tabular-nums">
                                    {item.step}
                                </div>
                                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                                <p className="text-sm text-text-secondary leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ════════════════════ PRICING TEASER ════════════════════ */}
            <section className="py-20 md:py-28 px-4 border-t border-border/30">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-16">
                        <p className="text-xs font-semibold text-brand-400 uppercase tracking-widest mb-3">
                            Planes
                        </p>
                        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
                            Empezá gratis. Escalá cuando <span className="text-brand-400">crezcas</span>.
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                        {/* Free Plan */}
                        <div className="relative p-8 rounded-2xl border border-border/50 bg-surface-card/30 backdrop-blur-sm">
                            <h3 className="text-lg font-bold mb-1">Gratis</h3>
                            <p className="text-text-secondary text-sm mb-6">Para siempre — sin tarjeta</p>
                            <div className="text-4xl font-extrabold mb-6">
                                $0 <span className="text-base font-normal text-text-secondary">/ mes</span>
                            </div>
                            <ul className="space-y-3 mb-8">
                                {[
                                    'Editor con vista previa en tiempo real',
                                    '3 plantillas profesionales',
                                    'Descarga PDF ilimitada',
                                    'Personalización de marca y colores',
                                ].map((item) => (
                                    <li key={item} className="flex items-start gap-2.5 text-sm text-text-secondary">
                                        <CheckCircle2 className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <Link
                                to="/create"
                                className="block text-center w-full px-4 py-2.5 rounded-lg text-sm font-semibold border border-border text-text-primary hover:bg-surface-hover transition-colors"
                            >
                                Empezar Gratis
                            </Link>
                        </div>

                        {/* Pro Plan */}
                        <div className="relative p-8 rounded-2xl border-2 border-brand-500/50 bg-brand-500/5 backdrop-blur-sm shadow-xl shadow-brand-900/10">
                            {/* Popular badge */}
                            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-brand-600 text-white text-[11px] font-bold uppercase tracking-wider shadow-lg">
                                Popular
                            </div>
                            <h3 className="text-lg font-bold mb-1">Pro</h3>
                            <p className="text-text-secondary text-sm mb-6">Todo lo que un profesional necesita</p>
                            <div className="text-4xl font-extrabold mb-6">
                                $9 <span className="text-base font-normal text-text-secondary">/ mes</span>
                            </div>
                            <ul className="space-y-3 mb-8">
                                {proFeatures.map((item) => (
                                    <li key={item.text} className="flex items-start gap-2.5 text-sm text-text-secondary">
                                        <item.icon className="w-4 h-4 text-brand-400 mt-0.5 flex-shrink-0" />
                                        {item.text}
                                    </li>
                                ))}
                            </ul>
                            <Link
                                to="/register"
                                className="block text-center w-full px-4 py-2.5 rounded-lg text-sm font-bold bg-brand-600 text-white hover:bg-brand-500 shadow-md shadow-brand-900/20 transition-all"
                            >
                                Probar Pro — 14 Días Gratis
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ════════════════════ FINAL CTA ════════════════════ */}
            <section className="py-20 md:py-28 px-4 border-t border-border/30">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
                        ¿Listo para presupuestar <span className="text-brand-400">como un pro</span>?
                    </h2>
                    <p className="text-text-secondary mb-8 max-w-lg mx-auto">
                        Unite a miles de profesionales que ya usan QuoteSaaS para cerrar más ventas con presupuestos que impresionan.
                    </p>
                    <Link
                        to="/create"
                        className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-xl text-base font-bold bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-xl shadow-brand-900/30 hover:shadow-brand-500/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                        Crear Mi Primer Presupuesto
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                </div>
            </section>

            {/* ════════════════════ FOOTER ════════════════════ */}
            <footer className="border-t border-border/30 py-10 px-4">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-7 h-7 bg-gradient-to-br from-brand-500 to-brand-700 rounded-lg flex items-center justify-center text-white">
                            <Zap className="w-4 h-4" />
                        </div>
                        <span className="text-sm font-bold">QuoteSaaS</span>
                    </div>
                    <p className="text-xs text-text-secondary/50">
                        © {new Date().getFullYear()} QuoteSaaS. Hecho con ☕ en Argentina.
                    </p>
                </div>
            </footer>
        </div>
    );
};
