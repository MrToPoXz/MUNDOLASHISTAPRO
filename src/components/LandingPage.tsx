/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, ArrowRight, ShieldCheck, Heart, User, Calendar, Megaphone, HelpCircle, LogOut, Chrome, ChevronDown, Check, Lock, Eye, EyeOff } from 'lucide-react';
import { motion } from 'motion/react';

// Import image assets through ESM so Vite resolves and bundles them properly in production
import heroBgImg from '../assets/images/hero_background_1779642924043.png';
import agendaModImg from '../assets/images/agenda_module_1779642732335.png';
import fidelidadModImg from '../assets/images/fidelidad_module_1779642748426.png';
import viralModImg from '../assets/images/viral_module_1779642766425.png';

export const LandingPage: React.FC = () => {
  const { 
    lashistas, 
    currentRole,
    currentLashista,
    setCurrentRole, 
    setCurrentLashista, 
    activeMainView, 
    setActiveMainView,
    addLashista,
    userEmail,
    userName,
    loginWithEmail,
    logout
  } = useApp();

  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  
  // Custom states for credentials login form
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [promoCode, setPromoCode] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  const [registerForm, setRegisterForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    plan: 'Básico' as 'Pro' | 'Básico' | 'Trial',
    salonName: ''
  });

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!registerForm.name || !registerForm.email) {
      alert('Por favor completa los campos principales.');
      return;
    }

    const code = promoCode.trim().toUpperCase();
    let isFullAccess = false;
    let isBasicAccess = false;
    let finalPlan: 'Trial' | 'Básico' = 'Básico';
    let promoCodeUsed: string | undefined = undefined;

    if (code) {
      if (code !== 'MUNDOLASHISTAPRO2026' && code !== 'DEMOGRATIS' && code !== 'LASHISTAPRO2026') {
        alert('Código promocional inválido. Por favor, usa MUNDOLASHISTAPRO2026 para la prueba del sistema completo, o DEMOGRATIS para la prueba del módulo de agenda únicamente, o deja el campo vacío para registrarte sin código de acceso.');
        return;
      }
      isFullAccess = code === 'MUNDOLASHISTAPRO2026' || code === 'LASHISTAPRO2026';
      isBasicAccess = code === 'DEMOGRATIS';
      finalPlan = isFullAccess ? 'Trial' : 'Básico';
      promoCodeUsed = code;
    }

    const newLash = addLashista({
      name: registerForm.name,
      email: registerForm.email,
      phone: registerForm.phone || '+56 9 9999 9999',
      plan: finalPlan,
      password: registerForm.password || 'demo',
      activeModules: {
        agendaPro: isFullAccess || isBasicAccess,
        retencion: isFullAccess,
        viral: isFullAccess
      },
      promoCodeUsed,
      trialDaysLeft: code ? 7 : 0,
      remainingDays: code ? 7 : 0,
    });

    // Login immediately with their new email & password
    const result = loginWithEmail(registerForm.email, registerForm.password || 'demo');
    if (result.success) {
      setShowRegisterModal(false);
    } else {
      alert(result.error || 'Registro exitoso pero falló el inicio de sesión automático.');
    }
  };

  const handleDemoLogin = () => {
    const result = loginWithEmail('giovannamcortes@gmail.com', '12345678');
    if (result.success) {
      setShowLoginModal(false);
    } else {
      alert(result.error || 'Error al iniciar sesión con cuenta demo.');
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    if (!loginEmail) {
      setLoginError('Por favor ingresa tu correo electrónico.');
      return;
    }
    const result = loginWithEmail(loginEmail, loginPassword);
    if (result.success) {
      setShowLoginModal(false);
      setLoginEmail('');
      setLoginPassword('');
    } else {
      setLoginError(result.error || 'Credenciales inválidas.');
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfaf7] text-[#2b1f1f]">
      {/* Session Security Indicator */}
      {userEmail && (
        <div className="bg-[#fcf8f2] text-[#8e6220] text-xs px-6 py-2.5 flex flex-wrap justify-between items-center border-b border-[#ebd4aa]/40">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Sesión activa: <strong className="font-semibold">{userEmail}</strong></span>
            <span className="bg-[#a1762d]/10 text-[#a1762d] text-[10px] px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider">
              {currentRole === 'admin' ? 'Administradora General 👑' : `Lashista ${currentLashista?.plan || 'Pro'} ✨`}
            </span>
          </div>
          <button 
            onClick={() => logout()}
            className="flex items-center gap-1.5 text-xs text-[#a1762d] hover:text-black font-semibold transition-all"
          >
            <LogOut className="w-3.5 h-3.5" /> Cerrar sesión
          </button>
        </div>
      )}

      {/* Main Header */}
      <header className="max-w-7xl mx-auto px-4 py-4 sm:py-6 flex justify-between items-center" id="main-header">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveMainView('inicio')}>
          <div className="w-10 h-10 rounded-full bg-rose-brand flex items-center justify-center shadow-sm">
            <Sparkles className="text-[#a1762d] w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold tracking-tight text-[#1e1313]">Mundo Lashista Pro</h1>
            <p className="text-[10px] uppercase tracking-widest text-[#a1762d] font-semibold">CRM & Marketing</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {userEmail ? (
            <>
              {currentRole === 'admin' ? (
                <button 
                  onClick={() => {
                    setCurrentRole('admin');
                    setActiveMainView('inicio');
                  }}
                  className="flex items-center gap-1.5 bg-[#1e1313] hover:bg-black text-white font-medium text-xs sm:text-sm px-4 py-2.5 rounded-lg transition-all shadow-sm"
                  id="header-admin-btn"
                >
                  <ShieldCheck className="w-4 h-4 text-gold-400" />
                  Ir a Panel Admin
                </button>
              ) : (
                <button 
                  onClick={() => {
                    setCurrentRole('lashista');
                    setActiveMainView('inicio');
                  }}
                  className="flex items-center gap-1.5 bg-gold-500 hover:bg-gold-600 text-[#1e1313] font-medium text-xs sm:text-sm px-4 py-2.5 rounded-lg transition-all shadow-sm"
                  id="header-my-panel-btn"
                >
                  Ir a Mi Panel <ArrowRight className="w-4 h-4" />
                </button>
              )}
              
              <button 
                onClick={() => setShowLoginModal(true)}
                className="flex items-center gap-1.5 text-xs text-zinc-700 hover:text-black border border-zinc-200 hover:border-zinc-300 px-3 py-2.5 rounded-lg transition-all bg-white"
                title="Cambiar de cuenta"
              >
                <div className="w-4 h-4 rounded-full bg-[#a1762d]/10 text-[#a1762d] flex items-center justify-center font-bold text-[9px]">U</div>
                <span className="max-w-[120px] truncate font-semibold">{userName}</span>
                <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
              </button>
            </>
          ) : (
            <>
              <button 
                onClick={() => setShowLoginModal(true)}
                className="flex items-center gap-2 bg-white hover:bg-zinc-50 text-zinc-700 font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-lg border border-zinc-200 transition-all shadow-sm"
                id="header-google-login-btn"
              >
                <User className="w-4 h-4 text-[#a1762d]" />
                Ingresar
              </button>
              <button 
                onClick={() => setShowRegisterModal(true)}
                className="bg-[#1e1313] hover:bg-black text-white font-medium text-xs sm:text-sm px-4 py-2.5 rounded-lg transition-all shadow-sm"
              >
                Regístrate gratis
              </button>
            </>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto my-6 rounded-3xl border border-zinc-200/40 shadow-sm bg-white" id="hero-section">
        {/* Background photo of premium lash studio with beautiful gradient overlays */}
        <div className="absolute inset-0 -z-10 bg-rose-50/20">
          <img 
            src={heroBgImg} 
            alt="Lash Studio Premium Loft" 
            className="w-full h-full object-cover select-none"
            referrerPolicy="no-referrer"
          />
          {/* Advanced overlay masking structure to blend the picture smoothly with the light canvas */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/60 sm:from-white/98 sm:via-white/90 sm:to-white/70" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#fdfaf7]/10 via-[#fdfaf7]/50 to-[#fdfaf7]" />
        </div>

        <div className="text-center max-w-4xl mx-auto relative">
          {/* Aesthetic Tag */}
          <span className="inline-flex items-center gap-1 bg-[#f5cfcf]/40 backdrop-blur-md text-[#a1762d] text-xs font-semibold px-3 py-1.5 rounded-full mb-6 border border-[#f5cfcf]">
            <Sparkles className="w-3.5 h-3.5" /> Todo para lograr el éxito de tu profesión
          </span>

          <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-zinc-900 leading-tight mb-6">
            Lleva tu salón lashista al <span className="text-[#a1762d] italic">siguiente nivel</span>
          </h2>
          
          <p className="text-base sm:text-xl text-zinc-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            CRM inteligente, Agenda automatizada y Ofertas guiadas. Todo unificado para optimizar tu tiempo, multiplicar tus clientas y potenciar tu marca.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button 
              onClick={() => setShowRegisterModal(true)}
              className="w-full sm:w-auto bg-[#1e1313] text-white hover:bg-black font-semibold text-base px-8 py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 group"
              id="hero-cta-register"
            >
              Regístrate ahora! 
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Social Proof Badges */}
          <div className="mt-12 flex flex-wrap justify-center items-center gap-6 text-zinc-500 text-xs sm:text-sm">
            <span className="flex items-center gap-2">🟢 +240 lashistas activas</span>
            <span className="text-zinc-300">•</span>
            <span className="flex items-center gap-2">⭐ Calificación 4.9/5 en CRM</span>
            <span className="text-zinc-300">•</span>
            <span className="flex items-center gap-2">⚡ Próximamente Automatización por WhatsApp</span>
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section className="bg-white/60 py-16 sm:py-24 border-t border-zinc-100" id="modules-intro-section">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h3 className="text-3xl font-bold tracking-tight text-zinc-900">Nuestros módulos</h3>
            <p className="text-zinc-500 mt-2 text-sm sm:text-base">
              Diseñados específicamente para que tu salón estético lashista crezca de forma rentable y sin complicaciones telemáticas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Module 1 */}
            <div className="bg-[#fdfaf7] rounded-2xl overflow-hidden border border-[#f5cfcf]/40 shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative">
              {/* Highlight Price Banner */}
              <div className="absolute top-3 left-3 z-20 bg-emerald-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                U$20/mes • Soporte 24/7 ⭐
              </div>
              <div>
                {/* Visual Header with generated image background and overlay */}
                <div className="h-48 relative overflow-hidden flex items-center justify-center border-b border-[#f5cfcf]/20">
                  <img 
                    src={agendaModImg} 
                    alt="Asistente Agenda" 
                    className="w-full h-full object-cover select-none absolute inset-0" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="w-12 h-12 rounded-xl bg-[#1e1313]/90 backdrop-blur-md flex items-center justify-center text-white shadow-lg relative z-10 border border-white/10">
                    <Calendar className="w-6 h-6 text-rose-brand" />
                  </div>
                </div>

                <div className="p-6">
                  <h4 className="text-lg font-bold text-zinc-900">Asistente Agenda Lashista Pro</h4>
                  <p className="text-zinc-500 text-xs sm:text-sm mt-2 leading-relaxed">
                    CRM inteligente de clientas, calendario interactivo de reservas de belleza y planificador inteligente de ofertas.
                  </p>
                </div>
              </div>
              <div className="p-6 pt-0">
                <button 
                  onClick={() => {
                    const result = loginWithEmail('giovannamcortes@gmail.com', '12345678');
                    if (result.success) {
                      setActiveMainView('agenda-pro');
                    }
                  }}
                  className="w-full bg-[#1e1313] hover:bg-black text-white text-xs sm:text-sm font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-all"
                  id="module-acc-agenda"
                >
                  Acceder al módulo <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Module 2 */}
            <div className="bg-[#fdfaf7] rounded-2xl overflow-hidden border border-[#f6ecda] shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative">
              {/* Highlight Price Banner */}
              <div className="absolute top-3 left-3 z-20 bg-amber-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                U$24.99 Pago Único • Acceso de por vida
              </div>
              <div>
                {/* Visual Header with generated image background and overlay */}
                <div className="h-48 relative overflow-hidden flex items-center justify-center border-b border-[#f6ecda]/50">
                  <img 
                    src={fidelidadModImg} 
                    alt="Sistema de Retención" 
                    className="w-full h-full object-cover select-none absolute inset-0" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="w-12 h-12 rounded-xl bg-[#a1762d]/90 backdrop-blur-md flex items-center justify-center text-white shadow-lg relative z-10 border border-white/10">
                    <Heart className="w-6 h-6 text-gold-50" />
                  </div>
                </div>

                <div className="p-6">
                  <h4 className="text-lg font-bold text-zinc-900">Sistema de Retención de Clientas</h4>
                  <p className="text-zinc-500 text-xs sm:text-sm mt-2 leading-relaxed">
                    Fidelizador estético estructurado. Este módulo te permite redirigir u operar programas de puntos, tarjetas de regalo Lash-Card virtuales y encuestas post-servicio.
                  </p>
                </div>
              </div>
              <div className="p-6 pt-0">
                <button 
                  onClick={() => {
                    const result = loginWithEmail('giovannamcortes@gmail.com', '12345678');
                    if (result.success) {
                      setActiveMainView('retencion');
                    }
                  }}
                  className="w-full bg-gold-500 hover:bg-gold-600 text-[#1e1313] text-xs sm:text-sm font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-all"
                  id="module-acc-retention"
                >
                  Acceder al módulo <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Module 3 */}
            <div className="bg-[#fdfaf7] rounded-2xl overflow-hidden border border-[#f5cfcf]/40 shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative">
              {/* Highlight Price Banner */}
              <div className="absolute top-3 left-3 z-20 bg-rose-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                U$14.99 Pago Único • Acceso de por vida
              </div>
              <div>
                {/* Visual Header with generated image background and overlay */}
                <div className="h-48 relative overflow-hidden flex items-center justify-center border-b border-[#f5cfcf]/20">
                  <img 
                    src={viralModImg} 
                    alt="Sistema Viral" 
                    className="w-full h-full object-cover select-none absolute inset-0" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="w-12 h-12 rounded-xl bg-rose-400/90 backdrop-blur-md flex items-center justify-center text-white shadow-lg relative z-10 border border-white/10">
                    <Megaphone className="w-6 h-6 text-white" />
                  </div>
                </div>

                <div className="p-6">
                  <h4 className="text-lg font-bold text-zinc-900">Sistema Viral Lashista Pro</h4>
                  <p className="text-zinc-500 text-xs sm:text-sm mt-2 leading-relaxed">
                    Creación automática de enlaces virtuales de referidos e incentivos. Tus clientas recomiendan tu salón y ganan descuentos automáticos en su próxima sesión.
                  </p>
                </div>
              </div>
              <div className="p-6 pt-0">
                <button 
                  onClick={() => {
                    const result = loginWithEmail('giovannamcortes@gmail.com', '12345678');
                    if (result.success) {
                      setActiveMainView('sistema-viral');
                    }
                  }}
                  className="w-full bg-gold-500 hover:bg-gold-600 text-[#1e1313] text-xs sm:text-sm font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-all"
                  id="module-acc-viral"
                >
                  Acceder al módulo <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subscription Features Intro */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4">
        <div className="bg-gradient-to-br from-[#1e1313] via-[#2d1b1b] to-[#1e1313] text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-xl border border-gold-700/20">
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-rose-brand/10 rounded-full filter blur-[80px] pointer-events-none"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-gold-200 text-xs font-semibold uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full border border-white/5">
                Planes Premium Estacionamiento
              </span>
              <h3 className="text-3xl sm:text-4xl font-bold tracking-tight mt-4 mb-6 leading-tight">
                Mismo diseño que ya amas, pero mejorado y totalmente operativo
              </h3>
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-8">
                Registra a tus clientas en la agenda, configura tus propios bloques de horario de atencion, lleva la ficha clinica de tus clientas, historial de atenciones, y crea campañas y ofertas.
              </p>
              
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="bg-gold-500/20 text-gold-200 p-1 rounded">✓</span>
                  <div>
                    <strong className="text-white block text-sm">Gestión de Reservas & Horarios</strong>
                    <span className="text-zinc-400 text-xs font-mono">Controla turnos (10:00 - 12:30), copia tus enlaces de reserva y agenda citas.</span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-white/5 rounded-2xl p-6 border border-white/10 backdrop-blur-md">
              <h4 className="text-lg font-bold text-gold-200 mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-gold-500" /> Beneficios Pro de la Plataforma
              </h4>
              
              <div className="space-y-4 text-xs text-zinc-300">
                <div className="bg-[#1e1313] p-4 rounded-xl border border-white/5">
                  <span className="text-white font-semibold">Integración de Clientes CRM</span>
                  <p className="mt-1 text-zinc-400">Base de datos de clientas clasificada por etiquetas (VIP, Frecuente, Nueva) garantizando acceso segmentado.</p>
                </div>
                <div className="bg-[#1e1313] p-4 rounded-xl border border-white/5">
                  <span className="text-white font-semibold">Campañas Automatizadas de Ofertas</span>
                  <p className="mt-1 text-zinc-400">Ofrece descuentos exclusivos por temporadas y actívalos de manera automática en el portal con un solo selector.</p>
                </div>
                <div className="bg-[#1e1313] p-4 rounded-xl border border-white/5">
                  <span className="text-white font-semibold">Acceso Multiplataforma Integrado</span>
                  <p className="mt-1 text-zinc-400 font-serif italic text-center">"Potencia hoy mismo tu negocio de lashes de la mano de la tecnología número uno de Latam."</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 max-w-7xl mx-auto px-4 animate-in fade-in duration-300" id="contact-info-section">
        <div className="bg-[#fbf7ee] border border-[#f0e2cc] rounded-3xl p-6 sm:p-8 md:p-10 shadow-xs">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#1a1112]">
              💬 Canales de Contacto Oficiales
            </h3>
            <p className="text-zinc-600 text-xs sm:text-sm leading-relaxed">
              ¿Tienes dudas comerciales, necesitas renovar tu plan o requieres asistencia con la plataforma? Estamos listos para ayudarte.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 text-left">
              <div className="bg-white rounded-2xl p-5 border border-[#e2d5c3] shadow-xs">
                <span className="text-xs bg-[#f4ebd0] text-[#a1762d] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider block w-max mb-3">
                  Planes, Consultas y Dudas
                </span>
                <p className="text-xs text-zinc-500 mb-3">Para dudas sobre suscripciones, renovación, planes especiales y consultas generales, escríbenos a:</p>
                <a href="mailto:contacto@mundolashistapro.com" className="font-mono text-xs sm:text-sm font-bold text-[#e05a76] hover:underline flex items-center gap-1.5 break-all">
                  ✉️ contacto@mundolashistapro.com
                </a>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-[#e2d5c3] shadow-xs">
                <span className="text-xs bg-rose-50 text-[#e05a76] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider block w-max mb-3">
                  Soporte Técnico y Postventa
                </span>
                <p className="text-xs text-zinc-500 mb-3">Si necesitas ayuda con tu cuenta, tienes problemas técnicos o requieres soporte postventa:</p>
                <a href="mailto:soporte@mundolashistapro.com" className="font-mono text-xs sm:text-sm font-bold text-zinc-800 hover:underline flex items-center gap-1.5 break-all">
                  ✉️ soporte@mundolashistapro.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-12 text-zinc-400 border-t border-zinc-200 max-w-7xl mx-auto text-xs sm:text-sm">
        <p>© 2026 Mundo Lashista Pro. Todos los derechos reservados.</p>
      </footer>

      {/* Subscription/Registration Modal */}
      {showRegisterModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 backdrop-blur-sm" id="register-modal">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 relative shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <button 
              onClick={() => setShowRegisterModal(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-black hover:bg-zinc-100 w-8 h-8 rounded-full flex items-center justify-center transition-all text-lg"
              id="close-modal-btn"
            >
              ✕
            </button>

            <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-2">Comienza Hoy Mismo</h3>
            <p className="text-zinc-500 text-xs sm:text-sm mb-6">Completa tus datos para crear tu cuenta y activar tu membresía de inmediato.</p>

            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">Nombre Completo</label>
                <div className="relative">
                  <User className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400" />
                  <input 
                    type="text" 
                    required
                    placeholder="Ej. Margarita López"
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2 px-10 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#a1762d]/50"
                    value={registerForm.name}
                    onChange={(e) => setRegisterForm({ ...registerForm, name: e.target.value })}
                    id="reg-input-name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">Correo Electrónico</label>
                <input 
                  type="email" 
                  required
                  placeholder="Ej. margalash@gmail.com"
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2 px-3 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#a1762d]/50"
                  value={registerForm.email}
                  onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
                  id="reg-input-email"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">Celular / WhatsApp</label>
                <input 
                  type="text" 
                  placeholder="Ej. +56 9 1234 5678"
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2 px-3 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#a1762d]/50"
                  value={registerForm.phone}
                  onChange={(e) => setRegisterForm({ ...registerForm, phone: e.target.value })}
                  id="reg-input-phone"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">Clave de Acceso (Contraseña)</label>
                <div className="relative">
                  <input 
                    type={showRegPassword ? "text" : "password"} 
                    required
                    placeholder="Crea una contraseña de acceso"
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2 pl-3 pr-10 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#a1762d]/50 font-mono"
                    value={registerForm.password}
                    onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
                    id="reg-input-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowRegPassword(!showRegPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-650 transition-colors focus:outline-none"
                    id="toggle-reg-password-btn"
                    title={showRegPassword ? "Ocultar Contraseña" : "Mostrar Contraseña"}
                  >
                    {showRegPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">Código de Registro (Opcional)</label>
                <input 
                  type="text" 
                  placeholder="Ingresa tu código (Opcional)"
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2 px-3 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#a1762d]/50 font-mono uppercase text-[#ebdcd5] font-bold text-zinc-700"
                  value={promoCode}
                  onChange={(e) => {
                    const val = e.target.value;
                    setPromoCode(val);
                    const cleanCode = val.trim().toUpperCase();
                    if (cleanCode === 'MUNDOLASHISTAPRO2026' || cleanCode === 'LASHISTAPRO2026') {
                      setRegisterForm(prev => ({ ...prev, plan: 'Trial' }));
                    } else {
                      setRegisterForm(prev => ({ ...prev, plan: 'Básico' }));
                    }
                  }}
                  id="reg-input-promo"
                />
              </div>

              {promoCode.trim().toUpperCase() ? (
                <div className="p-3 bg-zinc-50 rounded-xl text-[10px] text-zinc-600 leading-relaxed border border-zinc-150 animate-in fade-in duration-200">
                  {['MUNDOLASHISTAPRO2026', 'LASHISTAPRO2026'].includes(promoCode.trim().toUpperCase()) ? (
                    <span className="text-emerald-700 font-semibold">✅ Código Activado: Acceso de Prueba de 7 días al SISTEMA COMPLETO (Agenda + Retención + Viral). ¡Disfruta de todas las herramientas!</span>
                  ) : promoCode.trim().toUpperCase() === 'DEMOGRATIS' ? (
                    <span className="text-emerald-700 font-semibold">✅ Código Activado: Acceso Gratis de 7 días al módulo de AGENDA (Versión Basic). Módulos de Retención y Viral estarán deshabilitados.</span>
                  ) : (
                    <span className="text-rose-500 font-semibold">⚠️ Código promocional no reconocido. Por favor usa "MUNDOLASHISTAPRO2026" o "DEMOGRATIS", o déjalo vacío para registro sin código.</span>
                  )}
                </div>
              ) : (
                <div className="p-3 bg-zinc-50 rounded-xl text-[10px] text-zinc-500 leading-relaxed border border-zinc-150 animate-in fade-in duration-200">
                  💡 <strong>Registro sin código:</strong> Te registrarás con una cuenta sin módulos activos. Podrás explorar el Dashboard pero los módulos de Agenda, Retención y Viral permanecerán bloqueados hasta que un administrador te asigne un plan o simules una actualización a Pro dentro del panel.
                </div>
              )}

              <button 
                type="submit"
                className="w-full bg-[#1e1313] hover:bg-black text-white font-semibold text-xs sm:text-sm py-3 px-4 rounded-xl transition-all shadow-md mt-2"
                id="submit-register-form"
              >
                Registrar y Acceder al Sistema
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modern Credentials Login Popup Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 relative shadow-2xl overflow-hidden border border-zinc-100">
            
            {/* Brand Header */}
            <div className="text-center pb-4 border-b border-zinc-100">
              <div className="flex justify-center mb-1.5">
                <div className="w-10 h-10 rounded-full bg-rose-brand flex items-center justify-center">
                  <span className="text-[#a1762d] font-bold text-lg">✨</span>
                </div>
              </div>
              <h4 className="text-sm font-bold text-zinc-800">Usa tus credenciales</h4>
              <p className="text-[11px] text-zinc-400 mt-0.5">para ingresar a Mundo Lashista Pro</p>
            </div>

            <button 
              onClick={() => setShowLoginModal(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-black hover:bg-zinc-100 w-8 h-8 rounded-full flex items-center justify-center transition-all text-sm"
            >
              ✕
            </button>

            {/* Email/Password Fields Form */}
            <form onSubmit={handleLoginSubmit} className="space-y-3.5 mt-4">
              {loginError && (
                <div className="p-2.5 bg-rose-50 border border-rose-100 rounded-xl text-center text-[11px] text-rose-600 font-medium">
                  ⚠️ {loginError}
                </div>
              )}

              <div>
                <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Correo Electrónico</label>
                <div className="relative">
                  <User className="absolute left-3 top-2.5 w-3.5 h-3.5 text-zinc-400" />
                  <input 
                    type="email" 
                    required
                    placeholder="ejemplo@lashstudio.cl"
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2 px-9 text-xs focus:outline-none focus:ring-1 focus:ring-[#a1762d]"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Contraseña de Acceso</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-2.5 w-3.5 h-3.5 text-zinc-400" />
                  <input 
                    type={showLoginPassword ? "text" : "password"} 
                    placeholder="Ingresa tu clave"
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2 pl-9 pr-10 text-xs focus:outline-none focus:ring-1 focus:ring-[#a1762d] font-mono"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword(!showLoginPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-650 transition-colors focus:outline-none"
                    id="toggle-login-password-btn"
                    title={showLoginPassword ? "Ocultar Contraseña" : "Mostrar Contraseña"}
                  >
                    {showLoginPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#1e1313] hover:bg-black text-white text-xs font-bold py-2.5 rounded-xl transition-all shadow-sm flex items-center justify-center gap-1.5 cursor-pointer mt-1"
              >
                🔐 Iniciar Sesión ✓
              </button>
            </form>

            {/* Directives list */}

            <div className="mt-3 text-[9px] text-zinc-400 text-center leading-normal">
              Mundo Lashista Pro almacena credenciales locales seguras en el navegador para evitar interrupciones en tu plan contratado.
            </div>

          </div>
        </div>
      )}
    </div>
  );
};
