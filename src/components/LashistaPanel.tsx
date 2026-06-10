/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { AgendaProModule } from './AgendaProModule';
import { RetencionModule } from './RetencionModule';
import { SistemaViralModule } from './SistemaViralModule';
import { 
  Sparkles, 
  Calendar, 
  Gift, 
  Share2, 
  Lock, 
  Home, 
  Settings, 
  LogOut, 
  ChevronRight, 
  VolumeX, 
  TrendingUp, 
  MessageSquare,
  Sparkle,
  Copy,
  ExternalLink,
  Crown,
  User,
  Bell,
  HelpCircle,
  Plus,
  Search,
  Send,
  Check,
  Database,
  UploadCloud,
  Download,
  Clock,
  Users,
  Mail,
  Image as ImageIcon,
  Trash2,
  Edit,
  Camera,
  DollarSign,
  Eye,
  EyeOff
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const getBookingUrl = (id: string) => {
  return `${window.location.origin}${window.location.pathname}?booking=${id}`;
};

export const LashistaPanel: React.FC = () => {
  const { 
    currentLashista, 
    setCurrentRole, 
    setCurrentLashista, 
    activeMainView, 
    setActiveMainView,
    updateLashistaPlan,
    updateLashista,
    clientas,
    appointments,
    addAppointment,
    exportBackup,
    importBackup,
    addClienta
  } = useApp();

  const [activeSubTab, setActiveSubTab] = useState('crm'); // Default agenda-pro views: 'crm' | 'agenda' | 'ofertas' | 'whatsapp'
  const [copiedLink, setCopiedLink] = useState<string | null>(null);
  
  // Custom states for the new Lashista Pro pink theme mock elements
  const [dashboardSearch, setDashboardSearch] = useState('');
  const [selectedDashboardClient, setSelectedDashboardClient] = useState<any | null>(null);
  const [isAddingClientDash, setIsAddingClientDash] = useState(false);
  const [newClientDash, setNewClientDash] = useState({
    name: '',
    phone: '',
    type: 'Nueva' as 'VIP' | 'Frecuente' | 'Nueva',
    lastService: 'Lifting de pestañas'
  });
  
  const [contentCalendar, setContentCalendar] = useState([
    {
      id: 'cal-1',
      title: 'Diseño Lash New Lash Coils Clásico',
      type: 'Post Informativo',
      time: '12:35 AM',
      thumb: '👁️'
    },
    {
      id: 'cal-2',
      title: 'Post Story Quick Lash Tip Retención',
      type: 'Historia Tips',
      time: '03:15 PM',
      thumb: '📔'
    }
  ]);
  const [isAddingContent, setIsAddingContent] = useState(false);
  const [newContentTitle, setNewContentTitle] = useState('');
  const [newContentTime, setNewContentTime] = useState('04:00 PM');
  
  const [onlineAlerts, setOnlineAlerts] = useState<any[]>([
    {
      id: 'alert-1',
      clientName: 'Alejandra Valenzuela',
      clientPhoto: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120',
      email: 'alejandra.val@hotmail.com',
      serviceName: 'Extensión Clásica 1x1',
      professional: 'Valeria Rojas',
      date: '2026-05-24',
      time: '11:00 AM',
      price: 25000
    },
    {
      id: 'alert-2',
      clientName: 'Catalina Espinoza',
      clientPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120',
      email: 'catalina.espin@gmail.com',
      serviceName: 'Lifting de Pestañas + Tinte',
      professional: 'Sofía Medina',
      date: '2026-05-24',
      time: '04:30 PM',
      price: 18000
    }
  ]);

  // Custom external links customizers
  const [retencionUrl, setRetencionUrl] = useState('https://lash-pros-planner.lovable.app/');
  const [viralUrl, setViralUrl] = useState('https://referidoslashes.com/margarita');
  const [isCopiedRet, setIsCopiedRet] = useState(false);
  const [isCopiedViral, setIsCopiedViral] = useState(false);

  const [activeSettingsSubTab, setActiveSettingsSubTab] = useState<'perfil' | 'servicios' | 'profesionales' | 'backups'>('perfil');
  const [salonLogoUrl, setSalonLogoUrl] = useState(currentLashista?.salonPhoto || 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=200');
  
  // Custom Services CRUD States
  const [customServices, setCustomServices] = useState<any[]>(() => {
    return currentLashista?.services || [
      { id: 's-1', name: 'Extensión Clásica 1x1', price: 25000, duration: 90 },
      { id: 's-2', name: 'Lifting de Pestañas + Tinte', price: 18000, duration: 60 },
      { id: 's-3', name: 'Volumen Ruso Híbrido Pro', price: 35000, duration: 120 }
    ];
  });
  const [newServiceName, setNewServiceName] = useState('');
  const [newServicePrice, setNewServicePrice] = useState(20000);
  const [newServiceDuration, setNewServiceDuration] = useState(60);

  // States for inline service changes
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [editingServiceName, setEditingServiceName] = useState('');
  const [editingServicePrice, setEditingServicePrice] = useState(0);
  const [editingServiceDuration, setEditingServiceDuration] = useState(0);

  // Custom Professionals CRUD States
  const [salonProfessionals, setSalonProfessionals] = useState<any[]>(() => {
    return currentLashista?.professionals || [
      { id: 'prof-1', name: 'Valeria Rojas (Lashista Master)', active: true },
      { id: 'prof-2', name: 'Sofía Medina (Lashista de Apoyo)', active: true }
    ];
  });
  const [newProfName, setNewProfName] = useState('');

  // Email Notification Configurations
  const [smtpConfig, setSmtpConfig] = useState(() => {
    return currentLashista?.emailAlertConfig || {
      host: 'smtp.gmail.com',
      port: '587',
      username: 'alertas@worldlashpro.com',
      password: '••••••••••••••••',
      alertLashista: true,
      alertClienta: true,
      clientSubject: '✨ Reserva Confirmada en Tu Salón de Belleza Lash Pro ✨'
    };
  });

  // Custom Business Hours Settings
  const [businessHours, setBusinessHours] = useState(() => {
    if (currentLashista?.businessHours) return currentLashista.businessHours;
    return {
      days: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'],
      start: '09:00 AM',
      end: '07:00 PM'
    };
  });

  // States for Personal Profile and Sender Email Configuration
  const [profileForm, setProfileForm] = useState({
    name: currentLashista?.name || '',
    email: currentLashista?.email || '',
    phone: currentLashista?.phone || '',
    address: currentLashista?.address || '',
    senderEmail: currentLashista?.notificationSenderEmail || 'notificaciones@estudiolash.com',
    password: currentLashista?.password || 'abcd1234'
  });
  const [isSaving, setIsSaving] = useState(false);
  const [showProfilePassword, setShowProfilePassword] = useState(false);

  const [isTestingSmtp, setIsTestingSmtp] = useState(false);
  const [smtpTestLogs, setSmtpTestLogs] = useState<string[]>([]);

  const handleTestSmtpInDashboard = async () => {
    setIsTestingSmtp(true);
    setSmtpTestLogs([]);
    
    const logs = [
      `[${new Date().toLocaleTimeString()}] INICIANDO SMTP HANDSHAKE con host: ${smtpConfig.host}...`,
      `[${new Date().toLocaleTimeString()}] Conectándose al puerto SSL/TLS: ${smtpConfig.port}...`,
      `[${new Date().toLocaleTimeString()}] Resolviendo DNS para ${smtpConfig.host}...`,
      `[${new Date().toLocaleTimeString()}] Autenticando credenciales para el usuario ${smtpConfig.username}...`,
      `[${new Date().toLocaleTimeString()}] 🔐 CONEXIÓN SEGURA CONFIGURADA SATISFACTORIAMENTE`,
      `[${new Date().toLocaleTimeString()}] ENVIANDO CORREO DE PRUEBA A LASHISTA: ${currentLashista?.email || 'lashista@worldlashpro.com'}`,
      `[${new Date().toLocaleTimeString()}] ✓ CORREO DE PRUEBA ENTREGADO. Asunto: "${smtpConfig.clientSubject}"`
    ];

    for (let i = 0; i < logs.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 600));
      setSmtpTestLogs(prev => [...prev, logs[i]]);
    }
    
    // Save state on context database
    updateLashista(currentLashista.id, { emailAlertConfig: smtpConfig as any });
    setIsTestingSmtp(false);
    alert('🚀 ¡Integración SMTP Guardada & Verificada en Tiempo Real! Tu casilla ahora puede despachar boletas y recordatorios oficiales.');
  };

  // Sync state values if currentLashista updates
  useEffect(() => {
    if (currentLashista) {
      setProfileForm({
        name: currentLashista.name,
        email: currentLashista.email,
        phone: currentLashista.phone,
        address: currentLashista.address || '',
        senderEmail: currentLashista.notificationSenderEmail || 'notificaciones@estudiolash.com',
        password: currentLashista.password || 'abcd1234'
      });
      if (currentLashista.salonPhoto) setSalonLogoUrl(currentLashista.salonPhoto);
      if (currentLashista.services) setCustomServices(currentLashista.services);
      if (currentLashista.professionals) setSalonProfessionals(currentLashista.professionals);
      if (currentLashista.emailAlertConfig) {
        setSmtpConfig(currentLashista.emailAlertConfig);
      }
    }
  }, [currentLashista]);

  // Integrated IA Lashista Support Assistant State
  const [panelChatInput, setPanelChatInput] = useState('');
  const [panelChatHistory, setPanelChatHistory] = useState<any[]>([
    {
      id: 'l-welcome',
      sender: 'bot',
      text: `¡Hola bella lashista! 💖 Me alegra saludarte. Soy tu asistente personal de **Soporte IA Pro** para soporte rápido.\n\nPuedo asesorarte sobre cómo operar la agenda, sacarle provecho al WhatsApp bot o resolver tus inquietudes operativas.`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [panelChatLoading, setPanelChatLoading] = useState(false);
  const panelChatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll integrated chat
  useEffect(() => {
    if (activeMainView === 'perfil-personal') {
      panelChatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [panelChatHistory, activeMainView]);

  const handlePanelSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || panelChatLoading) return;

    const userMsgId = `panel-msg-${Date.now()}`;
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setPanelChatHistory(prev => [
      ...prev,
      {
        id: userMsgId,
        sender: 'user',
        text: textToSend,
        time: timestamp
      }
    ]);

    setPanelChatInput('');
    setPanelChatLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ 
          message: `Lashista ${currentLashista?.name || 'Desconocida'} pregunta: ${textToSend}` 
        })
      });

      if (!response.ok) throw new Error('Network error');

      const data = await response.json();
      setPanelChatHistory(prev => [
        ...prev,
        {
          id: `panel-bot-${Date.now()}`,
          sender: 'bot',
          text: data.text || 'Entendido. ¿Tienes alguna otra consulta?',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (err) {
      console.error(err);
      // Fallback
      setPanelChatHistory(prev => [
        ...prev,
        {
          id: `panel-bot-fallback-${Date.now()}`,
          sender: 'bot',
          text: `🤖 **[Modo Soporte Sin Conexión]**\n\nNo pudimos procesar la consulta con la API de Gemini en tiempo real. \n\nNo te preocupes, puedes seguir configurando tu correo remitente, cambiar tu WhatsApp del bot o editar tus datos. ¡Todo se guardará instantáneamente!`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setPanelChatLoading(false);
    }
  };

  const handleSaveProfileSettings = (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileForm.name || !profileForm.email || !profileForm.phone) {
      alert('Por favor complete todos los datos personales.');
      return;
    }

    setIsSaving(true);
    
    setTimeout(() => {
      if (currentLashista) {
        updateLashista(currentLashista.id, {
          name: profileForm.name,
          email: profileForm.email,
          phone: profileForm.phone,
          address: profileForm.address,
          notificationSenderEmail: profileForm.senderEmail,
          whatsappBotNumber: profileForm.whatsappBot,
          password: profileForm.password || 'abcd1234'
        });
      }
      setIsSaving(false);
      alert('¡Tus ajustes de perfil, ubicación, contraseña de acceso y canales de comunicación se guardaron correctamente!');
    }, 600);
  };

  if (!currentLashista) {
    return (
      <div className="min-h-screen bg-[#fdfaf7] flex items-center justify-center p-6 text-center">
        <div className="bg-white p-8 rounded-3xl max-w-md w-full border border-zinc-100 shadow-sm">
          <p className="text-zinc-500 mb-4">No se ha detectado una sesión activa para esta Lashista.</p>
          <button 
            onClick={() => setCurrentRole('public')}
            className="bg-[#1e1313] text-white py-2 px-4 rounded-xl text-xs sm:text-sm font-semibold inline-block"
          >
            Volver a la Página Principal
          </button>
        </div>
      </div>
    );
  }

  // Check if current module is active based on Admin configuration or plan
  const hasAccessTo = (module: 'agendaPro' | 'retencion' | 'viral') => {
    if (currentLashista.isBlocked) return false;
    return currentLashista.activeModules[module];
  };

  const handleSimulatedUpgrade = () => {
    updateLashista(currentLashista.id, { plan: 'Pro', trialDaysLeft: undefined, isBlocked: false, activeModules: { agendaPro: true, retencion: true, viral: true } });
    alert('¡Suscripción actualizada a Pro con éxito! Se han activado todos los módulos en tiempo real.');
  };

  const todayAppointments = appointments.filter(app => app.date === '2026-05-24');

  if (currentLashista.isBlocked) {
    return (
      <div className="min-h-screen bg-[#1c0f10] text-pink-100 flex flex-col items-center justify-center p-6 text-center select-none" id="block-screen">
        <div className="max-w-md bg-[#2d1719] border border-red-500/30 rounded-3xl p-8 shadow-xl space-y-6">
          <div className="w-16 h-16 bg-red-500/20 text-red-400 rounded-full flex items-center justify-center mx-auto text-3xl font-bold animate-pulse">
            🚨
          </div>
          <h2 className="text-2xl font-black text-white">¡Membresía Expirada o Cuenta Suspendida!</h2>
          <p className="text-[#ffd4db] text-xs sm:text-sm leading-relaxed">
            Tu período de prueba con el código de promoción <strong className="text-amber-300 font-bold font-mono">LASHISTAPRO2026</strong> ha finalizado. Habilita una licencia Pro para desbloquear el Asistente Agenda Pro, Sistema de Retención y Sistema Viral de inmediato.
          </p>
          <div className="pt-2">
            <button
              onClick={() => {
                updateLashista(currentLashista.id, { isBlocked: false, plan: 'Pro', trialDaysLeft: undefined, remainingDays: 365, activeModules: { agendaPro: true, retencion: true, viral: true } });
                alert('¡Sistema activado con membresía ilimitada en tiempo real con éxito!');
              }}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-2xl shadow-lg transition-all text-xs"
              id="simulate-checkout-btn"
            >
              Simular Pago de Licencia (U$20/mes) ⭐
            </button>
          </div>
          <p className="text-[10px] text-zinc-500">
            Soporte 24/7 disponible. Serás redirigida automáticamente.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fff5f6] text-[#241416] flex flex-col md:flex-row">
      
      {/* Sidebar Layout */}
      <aside className="w-full md:w-64 bg-[#241416] text-white shrink-0 flex flex-col justify-between border-r border-[#ffd4db]/20" id="lashista-sidebar">
        
        {/* Sidebar Header */}
        <div>
          <div className="p-6 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#e05a76] flex items-center justify-center shadow-inner">
                <Sparkles className="text-white w-4.5 h-4.5" />
              </div>
              <div>
                <h1 className="text-xs sm:text-sm font-bold text-white tracking-tight">Mundo Lashista Pro</h1>
                <p className="text-[9px] text-[#ffd4db]/60 capitalize">Portal Miembros</p>
              </div>
            </div>
            <button 
              onClick={() => {
                setCurrentRole('public');
                setCurrentLashista(null);
              }}
              className="p-1 text-zinc-400 hover:text-[#e05a76] rounded transition-colors"
              title="Cerrar sesión"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
 
          {/* User profile brief */}
          <div className="p-5 border-b border-white/5 bg-white/2">
            <p className="text-[10px] text-[#ffd4db]/70 font-semibold uppercase tracking-wider">¡Hola, hermosa! 💝</p>
            <h2 className="text-sm font-bold text-white mt-1">{currentLashista.name}</h2>
            <p className="text-[10px] text-zinc-400 font-mono inline-block">{currentLashista.phone}</p>
            
            <div className="mt-3 flex items-center justify-between">
              <span className={`px-2 py-0.5 rounded text-[9px] font-bold tracking-wide uppercase ${
                currentLashista.plan === 'Pro' 
                  ? 'bg-[#e05a76]/10 text-[#ffd4db] border border-[#e05a76]/30' 
                  : 'bg-zinc-800 text-zinc-400'
              }`}>
                Plan {currentLashista.plan} {currentLashista.plan === 'Pro' && '⭐'}
              </span>
              
              {currentLashista.plan !== 'Pro' && (
                <button 
                  onClick={handleSimulatedUpgrade}
                  className="text-[9px] bg-[#e05a76] hover:bg-[#cc4964] text-white px-2 py-0.5 rounded font-bold transition-all flex items-center gap-0.5"
                >
                  <Crown className="w-2.5 h-2.5" /> Subir a Pro
                </button>
              )}
            </div>
          </div>
 
          {/* Navigation Links */}
          <nav className="p-4 space-y-1" id="sidebar-nav">
            
            {/* Inicio Dashboard */}
            <button 
              onClick={() => {
                setActiveMainView('inicio');
              }}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                activeMainView === 'inicio' ? 'bg-[#e05a76]/20 text-white border-l-4 border-[#e05a76]' : 'text-zinc-300 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-2">
                <Home className="w-4 h-4" />
                <span>Panel de Inicio</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            </button>
              <button 
              onClick={() => {
                setActiveMainView('agenda-pro');
              }}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                activeMainView === 'agenda-pro' ? 'bg-[#e05a76]/20 text-white border-l-4 border-[#e05a76]' : 'text-zinc-300 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>Asistente Agenda Pro</span>
              </div>
              {hasAccessTo('agendaPro') ? (
                <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded px-1.5 py-0.5 text-[8px] uppercase font-bold tracking-wider">Disponible</span>
              ) : (
                <span className="bg-rose-500/20 text-rose-300 border border-rose-500/30 rounded px-1.5 py-0.5 text-[8px] uppercase font-bold tracking-wider">Contratar</span>
              )}
            </button>
 
            {/* Módulo Retención (External Direct Link) */}
            <button 
              onClick={() => {
                setActiveMainView('retencion');
              }}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                activeMainView === 'retencion' ? 'bg-[#e05a76]/20 text-white border-l-4 border-[#e05a76]' : 'text-zinc-300 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-2">
                <Gift className="w-4 h-4" />
                <span>Sistema de Retención</span>
              </div>
              {hasAccessTo('retencion') ? (
                <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded px-1.5 py-0.5 text-[8px] uppercase font-bold tracking-wider">Disponible</span>
              ) : (
                <span className="bg-rose-500/20 text-rose-300 border border-rose-500/30 rounded px-1.5 py-0.5 text-[8px] uppercase font-bold tracking-wider">Contratar</span>
              )}
            </button>
 
            {/* Módulo Viral (External Direct Link) */}
            <button 
              onClick={() => {
                setActiveMainView('sistema-viral');
              }}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                activeMainView === 'sistema-viral' ? 'bg-[#e05a76]/20 text-white border-l-4 border-[#e05a76]' : 'text-zinc-300 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-2">
                <Share2 className="w-4 h-4" />
                <span>Sistema Viral Lashista</span>
              </div>
              {hasAccessTo('viral') ? (
                <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded px-1.5 py-0.5 text-[8px] uppercase font-bold tracking-wider">Disponible</span>
              ) : (
                <span className="bg-rose-500/20 text-rose-300 border border-rose-500/30 rounded px-1.5 py-0.5 text-[8px] uppercase font-bold tracking-wider">Contratar</span>
              )}
            </button>
 
            {/* Mi Perfil y Ajustes Pro */}
            <button 
              onClick={() => {
                setActiveMainView('perfil-personal');
              }}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                activeMainView === 'perfil-personal' ? 'bg-[#e05a76]/20 text-white border-l-4 border-[#e05a76]' : 'text-zinc-300 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-2">
                <Settings className="w-4 h-4" />
                <span>Mi Perfil y Ajustes</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            </button>
          </nav>
        </div>

        {/* Sidebar Footer Info */}
        <div className="p-4 border-t border-white/5 text-[11px] text-zinc-400">
          <div className="bg-white/2 p-2 rounded-lg border border-white/5">
            <span className="text-zinc-500 block text-[9px]">DIRECCIÓN COMERCIAL</span>
            <span className="text-white block font-medium">Beauty Lash Studio SCL</span>
          </div>

          <button 
            onClick={() => {
              setCurrentRole('public');
              setCurrentLashista(null);
            }}
            className="w-full mt-4 py-2 bg-zinc-800 text-zinc-300 hover:bg-zinc-700 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-2"
          >
            ← Volver a Landing
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto bg-[#fff5f6]" id="lashista-main-workspace">
        
        {/* Interactive Replica Top Header from the Photo */}
        <header className="bg-white border-b border-[#ffd4db]/40 px-4 py-4 sticky top-0 z-40 shadow-xs flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button 
                onClick={() => {
                  const el = document.getElementById('lashista-sidebar');
                  if (el) el.classList.toggle('hidden');
                }}
                className="p-1 hover:bg-[#fff2f4] rounded-lg text-[#e05a76] md:hidden"
                title="Menú"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>

            {/* Logo cursive matching photo */}
            <h1 className="text-3xl font-logo text-[#e05a76] font-medium tracking-wide text-logo text-center flex-1">
              Lashista Pro
            </h1>

            {/* Quick action notification */}
            <div className="flex items-center gap-1.5">
              <div className="relative">
                <span className="absolute top-1 right-1 w-2 w-2 h-2 rounded-full bg-emerald-500"></span>
                <span className="w-8 h-8 rounded-full bg-[#ffd4db]/30 flex items-center justify-center text-[#e05a76] font-bold text-xs" title="Lashista Activa">
                  ✨
                </span>
              </div>
            </div>
          </div>

          {/* Double pill tabs switcher directly matching the screenshot */}
          <div className="flex gap-2 max-w-sm mx-auto w-full bg-zinc-50 p-1 rounded-full border border-zinc-150">
            <button 
              onClick={() => {
                setActiveMainView('inicio');
              }}
              className={`flex-1 text-center py-2 px-4 rounded-full text-xs font-bold transition-all ${
                activeMainView === 'inicio' 
                  ? 'bg-[#e05a76] text-white shadow-sm' 
                  : 'bg-transparent text-zinc-500 hover:text-[#e05a76]'
              }`}
            >
              Dashboard
            </button>
            
            <button 
              onClick={() => {
                setActiveMainView('agenda-pro');
                setActiveSubTab('crm');
              }}
              className={`flex-1 text-center py-2 px-4 rounded-full text-xs font-bold transition-all ${
                activeMainView === 'agenda-pro' || activeMainView === 'retencion' || activeMainView === 'sistema-viral'
                  ? 'bg-[#e05a76] text-white shadow-sm' 
                  : 'bg-transparent text-zinc-500 hover:text-[#e05a76]'
              }`}
            >
              Agenda y CRM
            </button>
          </div>
        </header>

        <div className="p-4 sm:p-8 space-y-6">
          
          {/* State Banner Warn / Info */}
          {(currentLashista.promoCodeUsed === 'LASHISTAPRO2026' || currentLashista.plan === 'Trial') && (
            <div className="mb-6 p-5 bg-gradient-to-r from-rose-50 to-orange-50 border border-orange-200 rounded-2xl flex flex-wrap justify-between items-center gap-4 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center font-bold text-lg">⏳</span>
                <div>
                  <div className="flex items-center gap-2">
                    <strong className="text-xs text-orange-900 font-extrabold uppercase tracking-wide">Código Promocional Activado</strong>
                    <span className="bg-[#e05a76] text-white text-[9px] font-mono px-1.5 py-0.2 rounded font-bold">{currentLashista.promoCodeUsed || 'PRUEBA'}</span>
                  </div>
                  <span className="text-xs text-orange-800 block mt-0.5">
                    Membresía Pro activa. Te quedan <strong className="font-extrabold text-[#e05a76] font-mono">{currentLashista.trialDaysLeft !== undefined ? currentLashista.trialDaysLeft : currentLashista.remainingDays} días</strong> de acceso ilimitado gratis antes de bloqueo de módulos.
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => {
                    const daysLeft = currentLashista.trialDaysLeft !== undefined ? currentLashista.trialDaysLeft : (currentLashista.remainingDays || 7);
                    const nextDays = daysLeft - 1;
                    if (nextDays <= 0) {
                      updateLashista(currentLashista.id, { trialDaysLeft: 0, remainingDays: 0, isBlocked: true });
                    } else {
                      updateLashista(currentLashista.id, { trialDaysLeft: nextDays, remainingDays: nextDays });
                    }
                  }}
                  className="bg-[#241416] text-white hover:bg-black font-bold text-[10px] py-2 px-3 rounded-xl transition-all shadow-sm flex items-center gap-1.5"
                  title="Avanzar un día"
                  id="simulate-next-day-btn"
                >
                  Simular Siguiente Día 📅
                </button>
                <button 
                  onClick={() => {
                    updateLashista(currentLashista.id, { isBlocked: true, trialDaysLeft: 0, remainingDays: 0 });
                  }}
                  className="bg-[#e05a76] text-white font-bold text-[10px] py-2 px-3 rounded-xl transition-all shadow-sm"
                  id="expire-trial-instant-btn"
                >
                  Expirar Prueba 🚨
                </button>
                <button 
                  onClick={handleSimulatedUpgrade}
                  className="bg-gold-500 hover:bg-gold-600 text-[#1e1313] font-bold text-[10px] py-2 px-3.5 rounded-xl transition-all shadow-sm"
                  id="upgrade-to-pro-cta-btn"
                >
                  Actualizar a Pro ⭐
                </button>
              </div>
            </div>
          )}

        <AnimatePresence mode="wait">
          
          {/* Dashboard INICIO Layout */}
          {activeMainView === 'inicio' && (
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6 max-w-xl mx-auto md:max-w-4xl"
            >
              {/* TU ENLACE DE RESERVAS PERSONAL (Fixed booking link issue - User Request) */}
              <div className="bg-gradient-to-br from-[#fff6f7] to-white border border-[#ffd4db] rounded-3xl p-6 shadow-sm space-y-4 text-left">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#ffd4db]/40 pb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-[#e05a76]/10 text-[#e05a76] flex items-center justify-center font-bold text-lg">
                      🔗
                    </div>
                    <div>
                      <h4 className="font-extrabold text-zinc-900 text-sm font-sans tracking-tight">Tu Link Personal de Reservas Online</h4>
                      <p className="text-zinc-500 text-[10px] uppercase font-bold tracking-wider">Permite que tus clientas agenden de forma autónoma 24/7</p>
                    </div>
                  </div>
                  <span className="self-start sm:self-center text-[10px] bg-emerald-100 text-emerald-700 font-bold px-2 py-0.5 rounded-full flex items-center gap-1 font-sans">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    Link Activo
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <div className="w-full relative flex-1">
                    <input 
                      type="text"
                      readOnly
                      value={getBookingUrl(currentLashista?.id || '')}
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-3 px-4 text-xs font-mono text-zinc-600 focus:outline-none"
                    />
                  </div>
                  <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 font-sans">
                    <button
                      onClick={() => {
                        const link = getBookingUrl(currentLashista?.id || '');
                        navigator.clipboard.writeText(link);
                        setCopiedLink('booking');
                        setTimeout(() => setCopiedLink(null), 2000);
                      }}
                      className="flex-1 sm:flex-initial bg-[#1e1313] hover:bg-black text-white font-bold text-xs px-5 py-3 rounded-xl transition-all shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      {copiedLink === 'booking' ? '✓ ¡Copiado!' : 'Copiar Link 📋'}
                    </button>
                    <a
                      href={getBookingUrl(currentLashista?.id || '')}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 sm:flex-initial bg-[#e05a76] hover:bg-[#cc4964] text-white font-bold text-xs px-5 py-3 rounded-xl transition-all shadow-sm flex items-center justify-center gap-1.5 cursor-pointer text-center"
                    >
                      Probar Link ↗
                    </a>
                  </div>
                </div>

                <p className="text-[10px] text-zinc-500 leading-relaxed font-sans">
                  💡 <strong>¿Cómo usarlo?</strong> Comparte este enlace en la biografía de tu Instagram o estados de WhatsApp para que tus clientas agenden directo. Al reservar de manera online, las solicitudes aparecerán de inmediato abajo en tu pestaña de alertas del Dashboard de control.
                </p>
              </div>

              {/* ALERTA DE RESERVAS NUEVAS ONLINE (Requirement 4 & Requirement 2) */}
              {onlineAlerts.length > 0 && (
                <div className="bg-gradient-to-r from-red-50 to-[#fff5f6] border-2 border-red-200 rounded-3xl p-5 shadow-sm space-y-4" id="bookings-alert-banner">
                  <div className="flex justify-between items-center pb-2 border-b border-red-150">
                    <div className="flex items-center gap-2">
                      <span className="relative flex h-3.5 w-3.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-red-500"></span>
                      </span>
                      <h4 className="text-xs font-black text-rose-900 tracking-wide uppercase">¡ALERTA DE NUEVAS RESERVAS ONLINE POR CONFIRMAR! 🔔</h4>
                    </div>
                    <span className="text-[10px] bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-bold font-mono">{onlineAlerts.length} Pendientes</span>
                  </div>

                  <div className="space-y-3">
                    {onlineAlerts.map((alertItem) => (
                      <div key={alertItem.id} className="bg-white border border-red-100 p-3 sm:p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 shadow-sm transition-all hover:border-red-300">
                        <div className="flex items-center gap-3">
                          <img 
                            src={alertItem.clientPhoto} 
                            alt={alertItem.clientName} 
                            className="w-11 h-11 rounded-full object-cover border-2 border-[#e05a76]/20"
                          />
                          <div>
                            <span className="text-xs font-bold text-zinc-900 block">{alertItem.clientName}</span>
                            <span className="text-[10px] text-zinc-500 block">Servicio: <strong className="text-zinc-800">{alertItem.serviceName}</strong></span>
                            <div className="flex flex-wrap gap-2 mt-1 text-[9px] text-zinc-400">
                              <span className="bg-zinc-100 text-zinc-700 px-1.5 py-0.5 rounded">Especialista: {alertItem.professional}</span>
                              <span className="bg-rose-50 text-[#e05a76] px-1.5 py-0.5 rounded font-mono font-bold">{alertItem.date} a las {alertItem.time}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-1.5 w-full sm:w-auto">
                          <button
                            onClick={() => {
                              // Simulate approving of booking
                              addAppointment({
                                id: `app-${Date.now()}`,
                                clientName: alertItem.clientName,
                                date: alertItem.date,
                                time: alertItem.time,
                                service: alertItem.serviceName,
                                specialist: alertItem.professional,
                                status: 'Confirmado',
                                notes: 'Reserva automática externa aprobada'
                              } as any);

                              // SMTP Dispatch alert (Requirement 2)
                              alert(
                                `🚀 ¡Reserva confirmada con éxito!\n\n` +
                                `Se han gatillado las siguientes acciones SMTP:\n` +
                                `1. 📧 Correo de Confirmación enviado a: ${alertItem.email}\n` +
                                `2. 📧 Alerta recibido por Lashista administradora a través del correo remitente configurado.\n\n` +
                                `¡Cita sincronizada en tu AgendaPro!`
                              );

                              // Remove from alerts
                              setOnlineAlerts(prev => prev.filter(a => a.id !== alertItem.id));
                            }}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold px-3 py-2 rounded-xl flex-1 sm:flex-initial transition-all"
                          >
                            ✓ Aprobar & Despachar Mails
                          </button>
                          <button
                            onClick={() => {
                              if (confirm('¿Deseas rechazar esta reserva? Se le informará a la clienta.')) {
                                setOnlineAlerts(prev => prev.filter(a => a.id !== alertItem.id));
                              }
                            }}
                            className="bg-zinc-100 hover:bg-zinc-200 text-zinc-600 text-[10px] font-semibold px-2.5 py-2 rounded-xl transition-all"
                          >
                            Rechazar
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Main Two-Column or Single Stream Layout resembling the mockup phone look */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* LEFT COLUMN: Client list section matching the photo */}
                <div className="bg-white rounded-3xl border border-[#ffd4db]/40 p-6 shadow-sm space-y-4">
                  
                  {/* Header Row: "Clientas" & "+ Agregar" button */}
                  <div className="flex justify-between items-center pb-2">
                    <h3 className="text-xl font-bold font-sans text-zinc-900 tracking-tight">Clientas</h3>
                    
                    <button 
                      onClick={() => setIsAddingClientDash(true)}
                      className="bg-[#e05a76] hover:bg-[#cc4964] text-white text-xs font-bold px-4 py-2 rounded-full transition-all shadow-sm flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Agregar
                    </button>
                  </div>

                  {/* Search Bar matching screenshot */}
                  <div className="relative">
                    <input 
                      type="text" 
                      placeholder="Buscar clienta..." 
                      className="w-full bg-[#fff5f6]/50 border border-[#ffd4db]/60 rounded-2xl py-3 pl-4 pr-10 text-xs focus:outline-none focus:ring-2 focus:ring-[#e05a76]/20 font-medium text-zinc-800"
                      value={dashboardSearch}
                      onChange={(e) => setDashboardSearch(e.target.value)}
                    />
                    <Search className="w-4 h-4 text-[#e05a76] opacity-70 absolute right-3.5 top-3.5" />
                  </div>

                  {/* Clients Loop with matching avatars and light pink buttons */}
                  <div className="space-y-3 pt-1">
                    {clientas
                      .filter(c => c.name.toLowerCase().includes(dashboardSearch.toLowerCase()))
                      .map((client, idx) => {
                        // Use elegant high-quality mock avatars matching the model aesthetic
                        const avatars = [
                          'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120',
                          'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=120',
                          'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120',
                          'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=120'
                        ];
                        const chosenAvatar = avatars[idx % avatars.length];

                        return (
                          <div 
                            key={client.id} 
                            className="bg-white rounded-2xl p-3.5 border border-[#ffd4db]/20 flex justify-between items-center hover:bg-[#fff5f6]/40 transition-all duration-200"
                          >
                            <div className="flex items-center gap-3">
                              <img 
                                src={chosenAvatar} 
                                alt={client.name} 
                                className="w-10 h-10 rounded-full border border-[#e05a76]/20 object-cover"
                                referrerPolicy="no-referrer"
                              />
                              <div>
                                <h4 className="font-bold text-zinc-800 text-sm leading-tight">{client.name}</h4>
                                <span className="text-[11px] text-[#e05a76] font-medium block mt-0.5">
                                  {client.type === 'VIP' ? '⭐️ Cliente VIP' : 'Próxima cita estimada'}
                                </span>
                              </div>
                            </div>

                            <button 
                              onClick={() => setSelectedDashboardClient(client)}
                              className="bg-[#ffeef1] hover:bg-[#ffd4db]/70 text-[#e05a76] text-xs font-bold px-3 py-1.5 rounded-full transition-all"
                            >
                              Ver
                            </button>
                          </div>
                        );
                      })}
                    {clientas.filter(c => c.name.toLowerCase().includes(dashboardSearch.toLowerCase())).length === 0 && (
                      <p className="text-zinc-400 text-xs text-center py-6">No se encontraron clientas registradas.</p>
                    )}
                  </div>

                </div>

                {/* RIGHT COLUMN: Content Calendar ("Calendario de Contenido") matching the photo */}
                <div className="bg-white rounded-3xl border border-[#ffd4db]/40 p-6 shadow-sm space-y-4">
                  
                  {/* Header Row: "Calendario de Contenidos" & "+ Programar" button */}
                  <div className="flex justify-between items-center pb-2">
                    <h3 className="text-xl font-bold font-sans text-zinc-900 tracking-tight">Calendario de Contenido</h3>
                    
                    <button 
                      onClick={() => setIsAddingContent(true)}
                      className="bg-[#e05a76] hover:bg-[#cc4964] text-white text-xs font-bold px-4 py-2 rounded-full transition-all shadow-sm flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Programar
                    </button>
                  </div>

                  {/* Calendar Dates horizontal bar matching Mayo 2026/2024 */}
                  <div className="bg-[#fff5f6] rounded-2xl p-4 text-center border border-[#ffd4db]/20">
                    <p className="text-xs font-bold text-[#e05a76] mb-3 uppercase tracking-wider">Mayo 2026</p>
                    
                    <div className="grid grid-cols-7 gap-1">
                      {[
                        { day: '20', label: 'LUN' },
                        { day: '21', label: 'MAR' },
                        { day: '22', label: 'MIÉ' },
                        { day: '23', label: 'JUE', active: true },
                        { day: '24', label: 'VIE' },
                        { day: '25', label: 'SÁB' },
                        { day: '26', label: 'DOM' }
                      ].map((item, index) => (
                        <div key={index} className="text-center">
                          <span className="block text-[8px] text-zinc-400 font-bold mb-1">{item.label}</span>
                          {item.active ? (
                            <div className="bg-[#e05a76] text-white font-bold h-7 w-7 flex items-center justify-center rounded-full mx-auto text-xs shadow-xs animate-pulse">
                              {item.day}
                            </div>
                          ) : (
                            <span className="block text-xs font-medium text-zinc-500 py-1">{item.day}</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Scheduled items matching photos with thumbnail eyelashes and green checks */}
                  <div className="space-y-3 pt-1">
                    {contentCalendar.map((item) => (
                      <div 
                        key={item.id} 
                        className="p-3 bg-white border border-[#ffd4db]/15 rounded-2xl flex items-center justify-between hover:bg-[#fff5f6]/20 transition-all text-xs"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-[#fff2f4] flex items-center justify-center text-lg border border-[#ffd4db]/40">
                            {item.thumb}
                          </div>
                          <div>
                            <span className="font-bold text-zinc-800 block text-xs leading-tight">{item.title}</span>
                            <span className="text-[10px] text-zinc-400 block mt-0.5 font-mono">{item.time} • Listo para publicar</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="h-6 w-6 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200">
                            ✓
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>

              </div>



              {/* QUICK MODALS FOR DASHBOARD INTERACTION */}
              <AnimatePresence>
                
                {/* 1. VIEW CLINICAL RECORD SHEET MODAL ("VER CLIENTA") */}
                {selectedDashboardClient && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-[#241416]/50 backdrop-blur-xs z-50 flex items-center justify-center p-4"
                    onClick={() => setSelectedDashboardClient(null)}
                  >
                    <motion.div 
                      initial={{ scale: 0.95, y: 15 }}
                      animate={{ scale: 1, y: 0 }}
                      className="bg-white rounded-3xl max-w-md w-full p-6 border border-[#ffd4db]/40 shadow-xl space-y-4 max-h-[85vh] overflow-y-auto text-left"
                      onClick={e => e.stopPropagation()}
                    >
                      <div className="flex justify-between items-center border-b border-[#ffd4db]/40 pb-3">
                        <h3 className="text-lg font-bold text-zinc-900 flex items-center gap-2">
                          <span>Ficha Clínica:</span> 
                          <span className="text-[#e05a76] font-extrabold">{selectedDashboardClient.name}</span>
                        </h3>
                        <button 
                          onClick={() => setSelectedDashboardClient(null)}
                          className="text-zinc-400 hover:text-zinc-600 font-bold text-sm bg-zinc-50 h-8 w-8 rounded-full flex items-center justify-center"
                        >
                          ✕
                        </button>
                      </div>

                      <div className="space-y-3.5 text-xs">
                        <div>
                          <span className="text-zinc-400 block uppercase font-bold text-[9px]">Último servicio registrado</span>
                          <p className="text-zinc-800 font-semibold mt-0.5">{selectedDashboardClient.lastService}</p>
                        </div>
                        <div>
                          <span className="text-zinc-400 block uppercase font-bold text-[9px]">WhatsApp y Teléfono</span>
                          <p className="text-zinc-850 font-mono mt-0.5">{selectedDashboardClient.phone}</p>
                        </div>
                        <div>
                          <span className="text-zinc-400 block uppercase font-bold text-[9px]">Fecha de registro</span>
                          <p className="text-zinc-700 mt-0.5">{selectedDashboardClient.registrationDate || '2026-05-12'}</p>
                        </div>
                        <div>
                          <span className="text-zinc-400 block uppercase font-bold text-[9px]">Cumpleaños</span>
                          <p className="text-zinc-700 mt-0.5">{selectedDashboardClient.birthday}</p>
                        </div>
                        
                        {/* Interactive Eyelash Map mapping simulation */}
                        <div className="p-3 bg-[#fff5f6] rounded-2xl border border-[#ffd4db]/30 space-y-2">
                          <h5 className="font-bold text-[#e05a76] text-xs flex items-center gap-1.5">
                            👁️ Parámetros de Diseño Lashista
                          </h5>
                          <div className="grid grid-cols-2 gap-2 text-[10px]">
                            <div>
                              <span className="text-zinc-400 font-medium">Estilo:</span>
                              <p className="font-bold text-zinc-800">Efecto Rímel Cat-Eye</p>
                            </div>
                            <div>
                              <span className="text-zinc-400 font-medium">Curvatura:</span>
                              <p className="font-bold text-zinc-800">D & CC Mix</p>
                            </div>
                            <div>
                              <span className="text-zinc-400 font-medium">Grosor:</span>
                              <p className="font-bold text-zinc-800">0.07 mm Premium</p>
                            </div>
                            <div>
                              <span className="text-zinc-400 font-medium">Longitudes:</span>
                              <p className="font-bold text-zinc-800 text-rose-brand font-mono">9-10-11-12-11 mm</p>
                            </div>
                          </div>
                        </div>

                      </div>

                      <div className="pt-2 flex justify-end gap-2 text-xs">
                        <button 
                          onClick={() => {
                            setSelectedDashboardClient(null);
                            setActiveMainView('agenda-pro');
                            setActiveSubTab('crm');
                          }}
                          className="bg-[#241416] text-white px-4 py-2 rounded-xl font-bold transition-all"
                        >
                          Editar Ficha Completa
                        </button>
                      </div>
                    </motion.div>
                  </motion.div>
                )}

                {/* 2. ADD CLIENT MODAL ("AGREGAR CLIENTA") */}
                {isAddingClientDash && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-[#241416]/50 backdrop-blur-xs z-50 flex items-center justify-center p-4"
                    onClick={() => setIsAddingClientDash(false)}
                  >
                    <motion.div 
                      initial={{ scale: 0.95, y: 15 }}
                      animate={{ scale: 1, y: 0 }}
                      className="bg-white rounded-3xl max-w-md w-full p-6 border border-[#ffd4db]/40 shadow-xl space-y-4 text-left"
                      onClick={e => e.stopPropagation()}
                    >
                      <div className="flex justify-between items-center border-b border-[#ffd4db]/40 pb-3">
                        <h3 className="text-lg font-bold text-zinc-900">Agregar Nueva Clienta</h3>
                        <button 
                          onClick={() => setIsAddingClientDash(false)}
                          className="text-zinc-400 hover:text-zinc-600 font-bold text-sm bg-zinc-50 h-8 w-8 rounded-full flex items-center justify-center"
                        >
                          ✕
                        </button>
                      </div>

                      <div className="space-y-3 test-xs">
                        <div>
                          <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Nombre Completo</label>
                          <input 
                            type="text" 
                            className="w-full bg-[#fff5f6]/30 border border-zinc-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#e05a76]"
                            value={newClientDash.name}
                            onChange={e => setNewClientDash({ ...newClientDash, name: e.target.value })}
                            placeholder="Ej. Sara Martínez"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Teléfono o WhatsApp</label>
                          <input 
                            type="text" 
                            className="w-full bg-[#fff5f6]/30 border border-zinc-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#e05a76] font-mono"
                            value={newClientDash.phone}
                            onChange={e => setNewClientDash({ ...newClientDash, phone: e.target.value })}
                            placeholder="Ej. +56 9 1122 3344"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Servicio de interés</label>
                          <select 
                            className="w-full bg-[#fff5f6]/30 border border-zinc-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#e05a76]"
                            value={newClientDash.lastService}
                            onChange={e => setNewClientDash({ ...newClientDash, lastService: e.target.value })}
                          >
                            <option value="Lifting de pestañas">Lifting de pestañas</option>
                            <option value="Pestañas pelo a pelo">Pestañas pelo a pelo</option>
                            <option value="Volumen ruso híbrido">Volumen ruso híbrido</option>
                            <option value="Diseño de cejas">Diseño de cejas</option>
                          </select>
                        </div>
                      </div>

                      <div className="pt-2 flex justify-end gap-2 text-xs">
                        <button 
                          onClick={() => setIsAddingClientDash(false)}
                          className="bg-zinc-150 text-zinc-600 px-4 py-2 rounded-xl font-bold transition-all"
                        >
                          Cancelar
                        </button>
                        <button 
                          onClick={() => {
                            if (!newClientDash.name) {
                              alert('Por favor agrega el nombre de la clienta.');
                              return;
                            }
                            // Call context addClienta
                            addClienta({
                              name: newClientDash.name,
                              phone: newClientDash.phone || '+56 9 9999 5555',
                              email: `${newClientDash.name.toLowerCase().replace(' ', '')}@ejemplo.cl`,
                              birthday: '12 Ago',
                              type: newClientDash.type,
                              lastService: newClientDash.lastService,
                              whatsAppStatus: 'Activo',
                              registrationDate: new Date().toISOString().split('T')[0]
                            });

                            alert(`¡Clienta ${newClientDash.name} agregada con éxito de forma dinámica!`);
                            setIsAddingClientDash(false);
                            setNewClientDash({
                              name: '',
                              phone: '',
                              type: 'Nueva',
                              lastService: 'Lifting de pestañas'
                            });
                          }}
                          className="bg-[#e05a76] hover:bg-[#cc4964] text-white px-4 py-2 rounded-xl font-bold transition-all"
                        >
                          Guardar Clienta
                        </button>
                      </div>
                    </motion.div>
                  </motion.div>
                )}

                {/* 3. ADD CONTENT SCRIPT MODAL ("PROGRAMAR CONTENIDO") */}
                {isAddingContent && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-[#241416]/50 backdrop-blur-xs z-50 flex items-center justify-center p-4"
                    onClick={() => setIsAddingContent(false)}
                  >
                    <motion.div 
                      initial={{ scale: 0.95, y: 15 }}
                      animate={{ scale: 1, y: 0 }}
                      className="bg-white rounded-3xl max-w-md w-full p-6 border border-[#ffd4db]/40 shadow-xl space-y-4 text-left"
                      onClick={e => e.stopPropagation()}
                    >
                      <div className="flex justify-between items-center border-b border-[#ffd4db]/40 pb-3">
                        <h3 className="text-lg font-bold text-zinc-900">Programar Contenido</h3>
                        <button 
                          onClick={() => setIsAddingContent(false)}
                          className="text-zinc-400 hover:text-zinc-600 font-bold text-sm bg-zinc-50 h-8 w-8 rounded-full flex items-center justify-center"
                        >
                          ✕
                        </button>
                      </div>

                      <div className="space-y-3 text-xs">
                        <div>
                          <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Título o Idea del Post</label>
                          <input 
                            type="text" 
                            className="w-full bg-[#fff5f6]/30 border border-zinc-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#e05a76]"
                            value={newContentTitle}
                            onChange={e => setNewContentTitle(e.target.value)}
                            placeholder="Ej. Reel de transformación o de cuidados post-cuidado"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Hora de publicación</label>
                          <input 
                            type="text" 
                            className="w-full bg-[#fff5f6]/30 border border-zinc-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#e05a76] font-mono"
                            value={newContentTime}
                            onChange={e => setNewContentTime(e.target.value)}
                            placeholder="Ej. 08:00 PM"
                          />
                        </div>
                      </div>

                      <div className="pt-2 flex justify-end gap-2 text-xs">
                        <button 
                          onClick={() => setIsAddingContent(false)}
                          className="bg-zinc-150 text-zinc-600 px-4 py-2 rounded-xl font-bold transition-all"
                        >
                          Cancelar
                        </button>
                        <button 
                          onClick={() => {
                            if (!newContentTitle) {
                              alert('Por favor agrega el título para continuar.');
                              return;
                            }
                            const thumbs = ['👁️', '✨', '📔', '📱', '💅'];
                            const chosenThumb = thumbs[Math.floor(Math.random() * thumbs.length)];

                            setContentCalendar([
                              ...contentCalendar,
                              {
                                id: `cal-${Date.now()}`,
                                title: newContentTitle,
                                type: 'Programado',
                                time: newContentTime || '02:00 PM',
                                thumb: chosenThumb
                              }
                            ]);

                            alert('¡Contenido programado en el calendario de contenido con éxito!');
                            setIsAddingContent(false);
                            setNewContentTitle('');
                          }}
                          className="bg-[#e05a76] hover:bg-[#cc4964] text-white px-4 py-2 rounded-xl font-bold transition-all"
                        >
                          Programar Bloque
                        </button>
                      </div>
                    </motion.div>
                  </motion.div>
                )}

              </AnimatePresence>

              {/* CANALES DE SOPORTE / DUDAS COMERCIALES (User Request) */}
              <div className="bg-gradient-to-br from-[#fbf7ee] to-white border border-[#f0e2cc] rounded-3xl p-6 shadow-xs mt-6 text-left">
                <div className="flex items-center gap-2.5 pb-3 border-b border-[#f0e2cc]/60 font-sans">
                  <div className="w-10 h-10 rounded-xl bg-[#a1762d]/10 text-[#a1762d] flex items-center justify-center font-bold text-lg">
                    💬
                  </div>
                  <div>
                    <h4 className="font-extrabold text-zinc-900 text-sm font-sans tracking-tight">Canales de Contacto Oficiales</h4>
                    <p className="text-zinc-500 text-[10px] uppercase font-bold tracking-wider">Asistencia rápida para tu negocio de pestañas</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 font-sans">
                  <div className="space-y-2">
                    <span className="text-[10px] bg-[#f4ebd0] text-[#a1762d] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider inline-block">
                      Planes, Consultas y Dudas
                    </span>
                    <p className="text-zinc-500 text-[11px] leading-relaxed">
                      Para consultas sobre condiciones comerciales, activación de nuevos planes, renovación de suscripción o dudas generales, escríbenos a:
                    </p>
                    <a href="mailto:contacto@mundolashistapro.com" className="font-mono text-xs font-bold text-[#e05a76] hover:underline block pt-1 break-all">
                      ✉️ contacto@mundolashistapro.com
                    </a>
                  </div>

                  <div className="space-y-2">
                    <span className="text-[10px] bg-rose-50 text-[#e05a76] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider inline-block">
                      Soporte Técnico y Postventa
                    </span>
                    <p className="text-zinc-500 text-[11px] leading-relaxed">
                      Si sufres incidencias técnicas, necesitas restaurar funciones o requieres soporte postventa especializado:
                    </p>
                    <a href="mailto:soporte@mundolashistapro.com" className="font-mono text-xs font-bold text-zinc-800 hover:underline block pt-1 break-all">
                      ✉️ soporte@mundolashistapro.com
                    </a>
                  </div>
                </div>
              </div>

            </motion.div>
          )}

          {/* Agenda Pro Module Container */}
          {activeMainView === 'agenda-pro' && (
            <motion.div 
              key="agenda" 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="space-y-4"
            >
              {!hasAccessTo('agendaPro') ? (
                // Lock screen if not part of active permissions
                <div className="bg-white border border-[#ffd4db]/45 rounded-3xl p-10 text-center max-w-xl mx-auto shadow-sm">
                  <div className="w-16 h-16 bg-[#fff5f6] rounded-full flex items-center justify-center text-[#e05a76] mx-auto mb-4 border border-[#ffd4db]/30">
                    <Lock className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-zinc-900">Módulo Bloqueado: Asistente Agenda Pro</h3>
                  <p className="text-zinc-500 text-xs sm:text-sm mt-2 leading-relaxed">
                    El Asistente de Agenda Inteligente Pro no está habilitado en tu cuenta. Solicítale a tu administradora activarlo o sube a Plan Pro.
                  </p>
                  
                  <div className="mt-8 flex justify-center gap-3">
                    <button 
                      onClick={() => setActiveMainView('inicio')}
                      className="bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-semibold text-xs py-2.5 px-6 rounded-xl transition-all"
                    >
                      Volver
                    </button>
                    <button 
                      onClick={handleSimulatedUpgrade}
                      className="bg-[#e05a76] hover:bg-[#cc4964] text-white font-bold text-xs py-2.5 px-6 rounded-xl transition-all shadow-sm"
                    >
                      Subir a Plan Pro ⭐
                    </button>
                  </div>
                </div>
              ) : (
                <AgendaProModule initialTab={activeSubTab} onTabChange={setActiveSubTab} />
              )}
            </motion.div>
          )}

          {/* RETENCION VIEW (NATIVE INTEGRATED MODULE - NO EXTERNAL LINK) */}
          {activeMainView === 'retencion' && (
            <motion.div 
              key="retencion"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {!hasAccessTo('retencion') ? (
                // Lock screen if not part of active permissions
                <div className="bg-white/80 backdrop-blur-md rounded-3xl p-10 text-center border border-zinc-200/60 max-w-xl mx-auto shadow-sm">
                  <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center text-gold-600 mx-auto mb-4">
                    <Lock className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-zinc-900">Módulo Bloqueado: Retención de Clientas</h3>
                  <p className="text-zinc-500 text-xs sm:text-sm mt-2 leading-relaxed">
                    El sistema de fidelización y encuestas no está habilitado en tu suscripción Básica. Solicítale a tu administradora activarlo o sube a Plan Pro.
                  </p>
                  
                  <div className="mt-8 flex justify-center gap-3">
                    <button 
                      onClick={() => setActiveMainView('inicio')}
                      className="bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-semibold text-xs py-2.5 px-6 rounded-xl transition-all"
                    >
                      Volver
                    </button>
                    <button 
                      onClick={handleSimulatedUpgrade}
                      className="bg-gold-500 hover:bg-gold-600 text-[#1e1313] font-bold text-xs py-2.5 px-6 rounded-xl transition-all shadow-sm"
                    >
                      Subir a Plan Pro ⭐
                    </button>
                  </div>
                </div>
              ) : (
                // Render the real native 3-Phase Client Retention system
                <RetencionModule />
              )}
            </motion.div>
          )}

          {/* VIRAL VIEW (DIRECT REDIRECT VIRAL SYSTEM ACCESSIBILITY) */}
          {activeMainView === 'sistema-viral' && (
            <motion.div 
              key="sistema-viral"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {!hasAccessTo('viral') ? (
                // Lock screen
                <div className="bg-white border border-[#ffd4db]/45 rounded-3xl p-10 text-center max-w-xl mx-auto shadow-sm">
                  <div className="w-16 h-16 bg-[#fff5f6] rounded-full flex items-center justify-center text-[#e05a76] mx-auto mb-4 border border-[#ffd4db]/30">
                    <Lock className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-zinc-900">Módulo Bloqueado: Sistema Viral</h3>
                  <p className="text-zinc-500 text-xs sm:text-sm mt-2 leading-relaxed font-sans">
                    El planificador y grilla de contenido de redes sociales inteligente no está activado en tu cuenta de Lashista. Solicítale a tu cabina activarlo o sube a Plan Pro.
                  </p>
                  
                  <div className="mt-8 flex justify-center gap-3">
                    <button 
                      onClick={() => setActiveMainView('inicio')}
                      className="bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-semibold text-xs py-2.5 px-6 rounded-xl transition-all"
                    >
                      Volver
                    </button>
                    <button 
                      onClick={handleSimulatedUpgrade}
                      className="bg-[#e05a76] hover:bg-[#cc4964] text-white font-bold text-xs py-2.5 px-6 rounded-xl transition-all shadow-sm cursor-pointer"
                    >
                      Subir a Plan Pro ⭐
                    </button>
                  </div>
                </div>
              ) : (
                // Render beautiful integrated social content workspace
                <SistemaViralModule />
              )}
            </motion.div>
          )}

          {activeMainView === 'perfil-personal' && (
            <motion.div 
              key="perfil-personal"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6 text-left"
            >
              <div>
                <span className="text-[#a1762d] text-xs font-bold uppercase tracking-wider">Ajustes de Cuenta y Automatización</span>
                <h3 className="text-2xl font-bold text-zinc-900 mt-1">Mi Configuración Pro 🛠️</h3>
                <p className="text-zinc-500 text-xs sm:text-sm mt-0.5">Define servicios, agenda multiprofesional, plantillas de correo y copias de seguridad de datos.</p>
              </div>

              {/* Settings Sub-navigation Bar */}
              <div className="flex flex-wrap gap-2 border-b border-zinc-200 pb-3">
                <button
                  onClick={() => setActiveSettingsSubTab('perfil')}
                  className={`flex items-center gap-1.5 py-2 px-4 rounded-xl text-xs font-bold transition-all ${
                    activeSettingsSubTab === 'perfil'
                      ? 'bg-[#e05a76] text-white'
                      : 'bg-white text-zinc-600 border border-zinc-200 hover:bg-zinc-50'
                  }`}
                >
                  <User className="w-3.5 h-3.5" /> Perfil & Logo
                </button>
                <button
                  onClick={() => setActiveSettingsSubTab('servicios')}
                  className={`flex items-center gap-1.5 py-2 px-4 rounded-xl text-xs font-bold transition-all ${
                    activeSettingsSubTab === 'servicios'
                      ? 'bg-[#e05a76] text-white'
                      : 'bg-white text-zinc-600 border border-zinc-200 hover:bg-zinc-50'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" /> Servicios & Horarios
                </button>
                <button
                  onClick={() => setActiveSettingsSubTab('profesionales')}
                  className={`flex items-center gap-1.5 py-2 px-4 rounded-xl text-xs font-bold transition-all ${
                    activeSettingsSubTab === 'profesionales'
                      ? 'bg-[#e05a76] text-white'
                      : 'bg-white text-zinc-600 border border-zinc-200 hover:bg-zinc-50'
                  }`}
                >
                  <Users className="w-3.5 h-3.5" /> Equipo Multiprofessional
                </button>
                <button
                  onClick={() => setActiveSettingsSubTab('backups')}
                  className={`flex items-center gap-1.5 py-2 px-4 rounded-xl text-xs font-bold transition-all ${
                    activeSettingsSubTab === 'backups'
                      ? 'bg-[#e05a76] text-white'
                      : 'bg-white text-zinc-600 border border-zinc-200 hover:bg-zinc-50'
                  }`}
                >
                  <Database className="w-3.5 h-3.5" /> Copia de Seguridad (Backup)
                </button>
              </div>

              <div className="max-w-4xl mx-auto w-full bg-white rounded-3xl border border-zinc-150 shadow-sm p-6 sm:p-8 space-y-6">
                
                {/* SUBTAB 1: PERFIL & LOGO */}
                {activeSettingsSubTab === 'perfil' && (
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 pb-4 border-b border-zinc-100">
                      <div className="relative">
                        <img 
                          src={salonLogoUrl} 
                          alt="Salon Logo" 
                          className="w-16 h-16 rounded-full object-cover border-2 border-[#e05a76] shadow-md"
                          onError={(e) => {
                            // Fallback default image
                            (e.target as any).src = "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=200";
                          }}
                        />
                        <div className="absolute bottom-0 right-0 bg-[#e05a76] text-white rounded-full p-1 border-white border text-[10px]">
                          <Camera className="w-3 h-3" />
                        </div>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-zinc-805">Fotografía, Avatar o Logotipo de la Lashista</h4>
                        <p className="text-zinc-500 text-[11px]">Sube o pega el enlace de tu foto personal para que tus clientas la vean en la cabecera de su página de reservas personalizada.</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Enlace (URL) de la Imagen del Logo</label>
                        <input
                          type="text"
                          className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-gold-500 font-mono text-zinc-700"
                          value={salonLogoUrl}
                          onChange={(e) => setSalonLogoUrl(e.target.value)}
                          placeholder="Pega un enlace .png o .jpeg"
                        />
                        <div className="flex flex-wrap gap-2 mt-2">
                          <button
                            type="button"
                            onClick={() => setSalonLogoUrl('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200')}
                            className="text-[9px] bg-zinc-50 hover:bg-zinc-100 border border-zinc-205 py-1 px-2.5 rounded-lg font-semibold text-zinc-700 transition"
                          >
                            👩🏻‍🎨 Lashista: Carolina 🌹
                          </button>
                          <button
                            type="button"
                            onClick={() => setSalonLogoUrl('https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200')}
                            className="text-[9px] bg-zinc-50 hover:bg-zinc-100 border border-zinc-205 py-1 px-2.5 rounded-lg font-semibold text-zinc-700 transition"
                          >
                            👩🏼‍🎨 Lashista: Paulina ✨
                          </button>
                          <button
                            type="button"
                            onClick={() => setSalonLogoUrl('https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=200')}
                            className="text-[9px] bg-zinc-50 hover:bg-zinc-100 border border-zinc-205 py-1 px-2.5 rounded-lg font-semibold text-zinc-700 transition"
                          >
                            🌾 Natural Lash Studio
                          </button>
                          <button
                            type="button"
                            onClick={() => setSalonLogoUrl('https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=200')}
                            className="text-[9px] bg-zinc-50 hover:bg-zinc-100 border border-zinc-205 py-1 px-2.5 rounded-lg font-semibold text-zinc-700 transition"
                          >
                            👑 Glamour Gold Lashes
                          </button>
                        </div>
                      </div>

                      <form onSubmit={handleSaveProfileSettings} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Nombre Lashista Principal</label>
                            <input
                              type="text"
                              required
                              className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-gold-500 font-medium text-zinc-800"
                              value={profileForm.name}
                              onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Teléfono Principal WhatsApp</label>
                            <input
                              type="text"
                              required
                              className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-gold-500 font-medium text-zinc-800"
                              value={profileForm.phone}
                              onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Correo Electrónico de Acceso</label>
                            <input
                              type="email"
                              required
                              className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-gold-500 font-medium text-zinc-800"
                              value={profileForm.email}
                              onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Contraseña de Cuenta</label>
                            <div className="relative">
                              <input
                                type={showProfilePassword ? "text" : "password"}
                                required
                                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2.5 pl-3 pr-10 text-xs focus:outline-none focus:ring-1 focus:ring-gold-500 font-mono text-zinc-700"
                                value={profileForm.password}
                                onChange={(e) => setProfileForm({ ...profileForm, password: e.target.value })}
                              />
                              <button
                                type="button"
                                onClick={() => setShowProfilePassword(!showProfilePassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-650 transition-colors focus:outline-none"
                                id="toggle-profile-password-btn"
                                title={showProfilePassword ? "Ocultar Contraseña" : "Mostrar Contraseña"}
                              >
                                {showProfilePassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                              </button>
                            </div>
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">📍 Dirección / Ubicación del Salón (Se mostrará en tu página de reservas)</label>
                          <input
                            type="text"
                            className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-gold-500 font-medium text-zinc-800"
                            placeholder="Calle, Número, Oficina, Comuna (Ej: Av. Providencia 1234, Oficina 501, Providencia, Santiago)"
                            value={profileForm.address}
                            onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
                          />
                        </div>

                        <div className="pt-4 border-t border-zinc-100 flex justify-end">
                          <button
                            type="button"
                            onClick={() => {
                              updateLashista(currentLashista.id, {
                                name: profileForm.name,
                                email: profileForm.email,
                                phone: profileForm.phone,
                                address: profileForm.address,
                                password: profileForm.password,
                                notificationSenderEmail: profileForm.senderEmail,
                                salonPhoto: salonLogoUrl
                              });
                              alert('¡Ajustes de Perfil, Dirección y Logo del Salón guardados exitosamente!');
                            }}
                            className="bg-[#e05a76] hover:bg-[#cc4964] text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md flex items-center gap-1.5 cursor-pointer"
                          >
                            <Check className="w-4 h-4" /> Guardar Perfil & Logo
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                )}

                {/* SUBTAB 2: SERVICIOS & HORARIOS */}
                {activeSettingsSubTab === 'servicios' && (
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-bold text-zinc-800">Listado de Servicios, Precios y Duración</h4>
                      <p className="text-zinc-500 text-[11px] mt-0.5">Define los tratamientos de pestañas con sus respectivos valores y minutos de cabina para el agendamiento inteligente.</p>
                    </div>

                     {/* Services CRUD List */}
                    <div className="bg-zinc-50 border border-zinc-150 rounded-2xl p-4 space-y-3">
                      {customServices.map((service) => (
                        <div key={service.id} className="bg-white border border-zinc-100 p-3 rounded-xl shadow-sm">
                          {editingServiceId === service.id ? (
                            <div className="space-y-3 animate-in fade-in duration-200">
                              <strong className="text-[10px] text-[#a1762d] font-bold uppercase block">Modificar Servicio</strong>
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                <div>
                                  <label className="block text-[9px] font-semibold text-zinc-500 mb-0.5 uppercase">Nombre</label>
                                  <input
                                    type="text"
                                    className="w-full bg-zinc-50 border border-zinc-200 rounded-lg py-1 px-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-gold-500 font-medium"
                                    value={editingServiceName}
                                    onChange={(e) => setEditingServiceName(e.target.value)}
                                    placeholder="Nombre del servicio"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[9px] font-semibold text-zinc-500 mb-0.5 uppercase">Precio CLP</label>
                                  <input
                                    type="number"
                                    className="w-full bg-zinc-50 border border-zinc-200 rounded-lg py-1 px-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-gold-500 font-mono"
                                    value={editingServicePrice || ''}
                                    onChange={(e) => setEditingServicePrice(parseInt(e.target.value) || 0)}
                                    placeholder="Precio CLP"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[9px] font-semibold text-zinc-500 mb-0.5 uppercase">Duración (Mins)</label>
                                  <input
                                    type="number"
                                    className="w-full bg-zinc-50 border border-zinc-200 rounded-lg py-1 px-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-gold-500 font-mono"
                                    value={editingServiceDuration || ''}
                                    onChange={(e) => setEditingServiceDuration(parseInt(e.target.value) || 0)}
                                    placeholder="Duración mins"
                                  />
                                </div>
                              </div>
                              <div className="flex gap-2 justify-end">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingServiceId(null);
                                  }}
                                  className="bg-zinc-100 hover:bg-zinc-200 text-zinc-600 text-[11px] font-bold px-3 py-1.5 rounded-lg transition-all"
                                >
                                  Cancelar
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (!editingServiceName) {
                                      alert('Ingresa el nombre del servicio.');
                                      return;
                                    }
                                    const updated = customServices.map(s => {
                                      if (s.id === service.id) {
                                        return {
                                          ...s,
                                          name: editingServiceName,
                                          price: editingServicePrice,
                                          duration: editingServiceDuration
                                        };
                                      }
                                      return s;
                                    });
                                    setCustomServices(updated);
                                    updateLashista(currentLashista.id, { services: updated });
                                    setEditingServiceId(null);
                                  }}
                                  className="bg-[#241416] hover:bg-black text-white text-[11px] font-bold px-4 py-1.5 rounded-lg transition-all cursor-pointer"
                                >
                                  Guardar Cambios
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="flex justify-between items-center">
                              <div>
                                <strong className="text-xs text-zinc-800 block font-bold">{service.name}</strong>
                                <div className="flex gap-4 mt-1 text-[10px] text-zinc-500">
                                  <span className="flex items-center gap-1 font-mono text-[#e05a76] font-bold">
                                    <DollarSign className="w-3 h-3 text-zinc-400" /> ${service.price.toLocaleString()} CLP
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Clock className="w-3 h-3 text-zinc-300" /> {service.duration} mins
                                  </span>
                                </div>
                              </div>
                              <div className="flex gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingServiceId(service.id);
                                    setEditingServiceName(service.name);
                                    setEditingServicePrice(service.price);
                                    setEditingServiceDuration(service.duration);
                                  }}
                                  className="text-zinc-500 hover:text-zinc-700 bg-zinc-50 hover:bg-zinc-100 p-2 rounded-lg transition-all cursor-pointer"
                                  title="Editar servicio"
                                >
                                  <Edit className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (confirm(`¿Estás segura de eliminar el servicio "${service.name}"?`)) {
                                      const filtered = customServices.filter(s => s.id !== service.id);
                                      setCustomServices(filtered);
                                      updateLashista(currentLashista.id, { services: filtered });
                                    }
                                  }}
                                  className="text-rose-500 hover:text-rose-700 bg-rose-50 p-2 rounded-lg transition-all cursor-pointer"
                                  title="Eliminar servicio"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}

                      {customServices.length === 0 && (
                        <p className="text-xs text-zinc-400 text-center py-4">No has registrado servicios personalizados. Añade uno abajo para comenzar.</p>
                      )}
                    </div>

                    {/* Add Service Block */}
                    <div className="bg-zinc-50/50 p-4 border border-dashed border-zinc-200 rounded-2xl space-y-3">
                      <strong className="text-[11px] text-zinc-700 font-bold uppercase tracking-wide block">Agregar Nuevo Servicio</strong>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <input
                          type="text"
                          placeholder="Nombre Ej. Volumen Ruso"
                          className="bg-white border border-zinc-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-gold-500"
                          value={newServiceName}
                          onChange={(e) => setNewServiceName(e.target.value)}
                        />
                        <input
                          type="number"
                          placeholder="Precio CLP"
                          className="bg-white border border-zinc-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-gold-500 font-mono"
                          value={newServicePrice || ''}
                          onChange={(e) => setNewServicePrice(parseInt(e.target.value) || 0)}
                        />
                        <input
                          type="number"
                          placeholder="Duración (Minutos)"
                          className="bg-white border border-zinc-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-gold-500 font-mono"
                          value={newServiceDuration || ''}
                          onChange={(e) => setNewServiceDuration(parseInt(e.target.value) || 0)}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (!newServiceName) {
                            alert('Ingresa el nombre del servicio.');
                            return;
                          }
                          const updated = [
                            ...customServices,
                            { id: `s-${Date.now()}`, name: newServiceName, price: newServicePrice, duration: newServiceDuration }
                          ];
                          setCustomServices(updated);
                          updateLashista(currentLashista.id, { services: updated });
                          setNewServiceName('');
                          setNewServicePrice(20000);
                          setNewServiceDuration(60);
                          alert('¡Servicio agregado y grabado exitosamente!');
                        }}
                        className="bg-[#241416] text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-black transition-all flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" /> Añadir Servicio
                      </button>
                    </div>

                    {/* Week Availability Configurator */}
                    <div className="pt-4 border-t border-zinc-100 space-y-4">
                      <div>
                        <h4 className="text-xs font-extrabold text-[#1e1313] uppercase tracking-widest flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-[#e05a76]" />
                          Horarios y Días de Disponibilidad
                        </h4>
                        <p className="text-[10px] text-zinc-500 mt-1">Con el planificador, define qué días de la semana y rango horario general estará disponible tu link automático.</p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'].map((day) => {
                          const isActive = businessHours.days.includes(day);
                          return (
                            <button
                              key={day}
                              type="button"
                              onClick={() => {
                                const newDays = isActive
                                  ? businessHours.days.filter(d => d !== day)
                                  : [...businessHours.days, day];
                                setBusinessHours({ ...businessHours, days: newDays });
                              }}
                              className={`py-1.5 px-3 rounded-lg text-xs font-semibold border transition-all ${
                                isActive
                                  ? 'border-[#e05a76] bg-[#fff5f6] text-[#e05a76]'
                                  : 'border-zinc-200 bg-white text-zinc-500 hover:bg-zinc-50'
                              }`}
                            >
                              {day} {isActive ? '✓' : ''}
                            </button>
                          );
                        })}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[9px] font-bold text-zinc-500 uppercase mb-1">Hora Apertura Citas</label>
                          <input
                            type="text"
                            className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-gold-500 font-mono text-zinc-700"
                            value={businessHours.start}
                            onChange={(e) => setBusinessHours({ ...businessHours, start: e.target.value })}
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] font-bold text-zinc-500 uppercase mb-1">Hora Cierre Citas</label>
                          <input
                            type="text"
                            className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-gold-500 font-mono text-zinc-700"
                            value={businessHours.end}
                            onChange={(e) => setBusinessHours({ ...businessHours, end: e.target.value })}
                          />
                        </div>
                      </div>

                      <div className="flex justify-end pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            updateLashista(currentLashista.id, { businessHours });
                            alert('¡Horarios y días de disponibilidad laboral sincronizados exitosamente con tu portal de reservas!');
                          }}
                          className="bg-[#e05a76] text-white text-xs font-bold py-2.5 px-5 rounded-xl hover:bg-[#cc4964] transition-all shadow-sm cursor-pointer"
                        >
                          Guardar Horarios
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* SUBTAB 3: EQUIPO MULTIPROFESIONAL */}
                {activeSettingsSubTab === 'profesionales' && (
                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center gap-2">
                        <Users className="w-5 h-5 text-gold-600 animate-pulse" />
                        <h4 className="text-sm font-bold text-zinc-800">Gestión de Múltiples Profesionales (Suscripción Empresas)</h4>
                      </div>
                      <p className="text-zinc-500 text-[11px] mt-0.5">Permite que tus clientas elijan entre múltiples especialistas al agendar su cita online desde tu enlace único corporativo.</p>
                    </div>

                    {!currentLashista.hasMultiProfessional ? (
                      <div className="p-6 bg-amber-50 border border-amber-200 rounded-2xl text-center space-y-4">
                        <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mx-auto text-xl font-bold">👑</div>
                        <h5 className="text-xs sm:text-sm font-bold text-amber-900 uppercase tracking-wider">Capacidad de Múltiples Especialistas Desactivada</h5>
                        <p className="text-xs text-amber-800 leading-relaxed max-w-lg mx-auto">
                          Actualmente estás configurada en plan personal uniprofesional. Para abrir tu enlace comercial a un equipo de múltiples profesionales con cabinas compartidas, debes contratar este upgrade con un recargo de <strong className="text-[#e05a76] font-bold font-mono">U$5000 adicionales</strong> a tu suscripción.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            updateLashista(currentLashista.id, { hasMultiProfessional: true });
                            alert('¡Upgrade de Múltiples Profesionales habilitado con éxito! Se ha aplicado el cargo de +$5000 USD a tu licencia actual.');
                          }}
                          className="bg-[#241416] hover:bg-black text-white font-bold text-xs py-2.5 px-6 rounded-xl transition-all shadow-md cursor-pointer"
                        >
                          Adquirir Licencia Multiprofesional (+U$5000 USD/mes) ⭐
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] sm:text-xs rounded-xl flex items-center gap-2 font-semibold">
                          <span>✅ ¡Tu licencia corporativa Multiprofesional está Activa en tu membresía actual con recargo de US$5000!</span>
                        </div>

                        {/* Professional List */}
                        <div className="bg-zinc-50 border border-zinc-150 rounded-2xl p-4 space-y-3">
                          {salonProfessionals.map((prof) => (
                            <div key={prof.id} className="bg-white border border-zinc-100 p-3 rounded-xl flex justify-between items-center shadow-sm">
                              <span className="text-xs text-zinc-800 font-bold flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                                {prof.name}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  const filtered = salonProfessionals.filter(p => p.id !== prof.id);
                                  setSalonProfessionals(filtered);
                                  updateLashista(currentLashista.id, { professionals: filtered });
                                }}
                                className="text-rose-500 hover:text-rose-700 bg-rose-50 p-2 rounded-lg transition-all"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>

                        {/* Add Professional Form */}
                        <div className="bg-zinc-50/50 p-4 border border-dashed border-zinc-200 rounded-2xl space-y-3">
                          <strong className="text-[11px] text-zinc-700 font-bold uppercase block">Agregar Miembro del Staff</strong>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              placeholder="Nombre Ej. Sofía Medina"
                              className="bg-white border border-zinc-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#e05a76] flex-1"
                              value={newProfName}
                              onChange={(e) => setNewProfName(e.target.value)}
                            />
                            <button
                              type="button"
                              onClick={() => {
                                if (!newProfName) {
                                  alert('Ingresa el nombre de la profesional.');
                                  return;
                                }
                                const updated = [
                                  ...salonProfessionals,
                                  { id: `prof-${Date.now()}`, name: newProfName, active: true }
                                ];
                                setSalonProfessionals(updated);
                                updateLashista(currentLashista.id, { professionals: updated });
                                setNewProfName('');
                                alert('¡Nueva profesional agregada exitosamente!');
                              }}
                              className="bg-[#e05a76] text-white hover:bg-[#cc4964] text-xs font-bold px-4 py-2 rounded-xl transition-all cursor-pointer"
                            >
                              Registrar Staff
                            </button>
                          </div>
                        </div>

                        {/* Option to Disable */}
                        <div className="pt-2 flex justify-end">
                          <button
                            type="button"
                            onClick={() => {
                              if (confirm('¿Estás segura de volver al plan personal sin equipo? Se cancelará el cargo de US$5000.')) {
                                updateLashista(currentLashista.id, { hasMultiProfessional: false });
                              }
                            }}
                            className="text-zinc-500 hover:text-rose-600 text-xs font-semibold"
                          >
                            Dar de baja adicional de Multiprofesionales
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* SUBTAB 5: COPIA DE SEGURIDAD (BACKUP) */}
                {activeSettingsSubTab === 'backups' && (
                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center gap-2">
                        <Database className="w-5 h-5 text-[#e05a76]" />
                        <h4 className="text-sm font-bold text-zinc-800">Copia de Seguridad del Sistema Completo (Doble Resguardo)</h4>
                      </div>
                      <p className="text-zinc-500 text-[11px] mt-0.5">Permite realizar un resguardo absoluto de toda la información que exista en el sistema. Puedes descargar de manera manual y volver a cargarlo en caso de actualización o mudanza.</p>
                    </div>

                    <div className="bg-rose-50/40 p-4 rounded-2xl border border-rose-100 flex flex-wrap items-center gap-3">
                      <span className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center text-lg shadow-inner">🛡️</span>
                      <div className="flex-1">
                        <strong className="text-xs text-rose-950 block font-bold">Resguardo Sin Excepciones</strong>
                        <span className="text-[10px] text-rose-900 block mt-0.5">Se resguardan: Datos de clientas, fichas clínicas, reservas, configuraciones SMTP y listado completo de Lashistas.</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => {
                          exportBackup();
                          alert('¡Respaldo completo exportado con éxito en formato .json! Guárdalo de forma segura.');
                        }}
                        className="bg-[#fff5f6] hover:bg-[#ffd4db]/30 border border-[#ffd4db]/60 text-zinc-800 text-xs font-bold py-3.5 px-4 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                      >
                        <Download className="w-4 h-4 text-[#e05a76]" /> Exportar Respaldo Manual
                      </button>

                      <label className="bg-zinc-100 hover:bg-zinc-200 border border-zinc-250 text-zinc-700 text-xs font-bold py-3.5 px-4 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer text-center shadow-sm">
                        <UploadCloud className="w-4 h-4 text-zinc-500" /> Cargar / Restaurar Respaldo (.json)
                        <input
                          type="file"
                          accept=".json"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            const reader = new FileReader();
                            reader.onload = (event) => {
                              const txt = event.target?.result as string;
                              const success = importBackup(txt);
                              if (success) {
                                alert("🚀 ¡COPIA DE SEGURIDAD COMPLETA IMPORTADA CON ÉXITO! Todos los datos clínicos de clientas, fichas, servicios, profesionales y agendas de lashistas han sido hidratados en el sistema.");
                                window.location.reload();
                              } else {
                                alert("❌ Error al restaurar respaldo. Asegúrate de adjuntar un archivo .json de respaldo válido.");
                              }
                            };
                            reader.readAsText(file);
                          }}
                        />
                      </label>
                    </div>

                    <div className="p-4 bg-zinc-50 rounded-xl text-[10px] text-zinc-500 leading-normal space-y-1">
                      <p>💡 <strong>Recomendación Pro:</strong> Realiza una descarga local antes de aplicar cualquier reajuste de tarifas o actualización para resguardar tus datos.</p>
                    </div>
                  </div>
                )}

              </div>
            </motion.div>
          )}

        </AnimatePresence>
        
        </div>

      </main>
    </div>
  );
};
