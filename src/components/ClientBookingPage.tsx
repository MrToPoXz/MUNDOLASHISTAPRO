/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Appointment, Clienta } from '../types';
import { 
  Calendar, 
  Clock, 
  Sparkles, 
  User, 
  Phone, 
  Mail,
  Gift, 
  CheckCircle, 
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  Sparkle
} from 'lucide-react';

interface ClientBookingPageProps {
  lashistaId: string;
  onClose?: () => void;
}

const getTodayStr = () => {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
};

const getMaxDateStr = () => {
  const today = new Date();
  const maxDate = new Date(today);
  maxDate.setDate(today.getDate() + 365);
  const yyyy = maxDate.getFullYear();
  const mm = String(maxDate.getMonth() + 1).padStart(2, '0');
  const dd = String(maxDate.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
};

const getNearDates = () => {
  const dates = [];
  const today = new Date();
  const daysOfWeek = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    dates.push({
      date: `${yyyy}-${mm}-${dd}`,
      dayName: daysOfWeek[d.getDay()],
      label: `${d.getDate()} ${months[d.getMonth()]}`,
      closed: false
    });
  }
  return dates;
};

export const ClientBookingPage: React.FC<ClientBookingPageProps> = ({ lashistaId, onClose }) => {
  const { 
    lashistas, 
    appointments, 
    addAppointment, 
    addClienta, 
    clientas,
    workHours,
    sendRealSMTPNotification
  } = useApp();

  // Find the lashista this link belongs to
  const lashista = lashistas.find(l => l.id === lashistaId) || lashistas[0];

  const [step, setStep] = useState<1 | 2>(1);
  const [selectedDate, setSelectedDate] = useState(getTodayStr()); // Default dynamic date starting today
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedProfessional, setSelectedProfessional] = useState<string>('Cualquiera');
  const [bookedProfessionalName, setBookedProfessionalName] = useState<string>('');
  
  // Form fields
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientBirthday, setClientBirthday] = useState('')  // List of professional services, synchronized immediately with the lashista's actual services
  const services = (lashista && lashista.services && lashista.services.length > 0)
    ? lashista.services.map(s => ({
        name: s.name,
        duration: s.duration,
        price: s.price.toString().startsWith('$') ? s.price.toString() : `$${Number(s.price).toLocaleString()} CLP`,
        desc: `Servicio personalizado de pestañas de alta precisión y calidad profesional.`
      }))
    : [
        { name: 'Extensión Clásica 1x1', duration: 90, price: '$25.000 CLP', desc: 'Arqueado natural y postura uno a uno de pestañas de alta precisión.' },
        { name: 'Lifting de Pestañas + Tinte', duration: 60, price: '$18.000 CLP', desc: 'Nutrición extrema, arqueado natural y pigmentación intensa.' },
        { name: 'Volumen Ruso Híbrido Pro', duration: 120, price: '$35.000 CLP', desc: 'Máxima densidad y volumen glamuroso hecho con fibras premium.' }
      ];

  const [selectedServices, setSelectedServices] = useState<string[]>([services[0]?.name || 'Lifting de pestañas']);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Retrieve the team of professionals
  const lashistaProfessionals = (lashista?.professionals && lashista.professionals.length > 0)
    ? lashista.professionals
    : [
        { id: 'default-1', name: 'Sofía Medina', specialties: 'Lifting & Cejas' },
        { id: 'default-2', name: 'Valentina Lagos', specialties: 'Volumen Ruso' }
      ];

  // Sync selectedServices state when available active services change
  React.useEffect(() => {
    if (services && services.length > 0) {
      const valid = selectedServices.filter(s => services.some(serv => serv.name === s));
      if (valid.length === 0) {
        setSelectedServices([services[0].name]);
      } else if (valid.length !== selectedServices.length) {
        setSelectedServices(valid);
      }
    }
  }, [lashistaId, services]);

  // Derived multiple services attributes
  const selectedServicesDetails = services.filter(s => selectedServices.includes(s.name));
  const totalDuration = selectedServicesDetails.reduce((sum, s) => sum + s.duration, 0);
  const totalPriceNumber = selectedServicesDetails.reduce((sum, s) => {
    const numeric = parseInt(s.price.replace(/[^0-9]/g, '')) || 0;
    return sum + numeric;
  }, 0);
  const totalPriceStr = `$${totalPriceNumber.toLocaleString()} CLP`;
  const combinedServicesNames = selectedServices.join(' + ');

  // Get business hours settings from lashista
  const businessDays = lashista?.businessHours?.days || ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const businessStart = lashista?.businessHours?.start || '09:00 AM';
  const businessEnd = lashista?.businessHours?.end || '07:00 PM';

  const isDayClosed = (dayName: string) => {
    return !businessDays.includes(dayName);
  };

  // Generating a realistic array of days for the picker (Next 7 days from today)
  const availableDates = getNearDates();

  // Dynamic slot generation based on hours
  const parseHour = (timeStr: string) => {
    if (!timeStr) return 9;
    let clean = timeStr.trim().toUpperCase();
    const isPM = clean.includes('PM');
    clean = clean.replace('AM', '').replace('PM', '').trim();
    const parts = clean.split(':');
    let hour = parseInt(parts[0]) || 9;
    if (isPM && hour < 12) hour += 12;
    if (!isPM && hour === 12 && timeStr.toLowerCase().includes('am')) hour = 0;
    return hour;
  };

  const startHour = parseHour(businessStart);
  const endHour = parseHour(businessEnd);

  const dynamicTimeSlots: string[] = [];
  for (let h = startHour; h < endHour; h++) {
    const hourStr = String(h).padStart(2, '0');
    dynamicTimeSlots.push(`${hourStr}:00`);
    dynamicTimeSlots.push(`${hourStr}:30`);
  }
  const timeSlots = dynamicTimeSlots.length > 0 ? dynamicTimeSlots : [
    '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'
  ];

  // Helper check if a slot is already taken on that date (takes into account total service duration)
  const isSlotOccupied = (time: string, date: string) => {
    const toMins = (tStr: string) => {
      const [h, m] = tStr.split(':').map(Number);
      return h * 60 + m;
    };

    const slotStart = toMins(time);
    const slotEnd = slotStart + (totalDuration || 60);

    const anyOverlap = (app: Appointment) => {
      if (app.date !== date) return false;
      const appStart = toMins(app.time);
      const appEnd = appStart + app.duration;
      // Overlap checks if intervals intersect: max(start) < min(end)
      return (Math.max(slotStart, appStart) < Math.min(slotEnd, appEnd));
    };

    if (!lashista?.hasMultiProfessional) {
      return appointments.some(app => anyOverlap(app));
    }

    if (selectedProfessional !== 'Cualquiera') {
      return appointments.some(app => anyOverlap(app) && app.professionalName === selectedProfessional);
    } else {
      // If "Cualquiera" is selected, the slot is only occupied if all professionals are busy at this hour.
      return lashistaProfessionals.every(pro => 
        appointments.some(app => anyOverlap(app) && app.professionalName === pro.name)
      );
    }
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientPhone || !selectedTime) {
      alert('Por favor, completa todos los campos del formulario.');
      return;
    }

    // Resolve assigned professional name
    let assignedPro = selectedProfessional;
    if (lashista?.hasMultiProfessional) {
      if (assignedPro === 'Cualquiera') {
        const toMins = (tStr: string) => {
          const [h, m] = tStr.split(':').map(Number);
          return h * 60 + m;
        };
        const slotStart = toMins(selectedTime);
        const slotEnd = slotStart + totalDuration;

        // Find the first professional that is free for this whole duration slot
        const freePro = lashistaProfessionals.find(pro => 
          !appointments.some(app => {
            if (app.date !== selectedDate || app.professionalName !== pro.name) return false;
            const appStart = toMins(app.time);
            const appEnd = appStart + app.duration;
            return (Math.max(slotStart, appStart) < Math.min(slotEnd, appEnd));
          })
        );
        assignedPro = freePro ? freePro.name : lashistaProfessionals[0].name;
      }
    } else {
      assignedPro = lashista?.name || 'Sofía Medina';
    }

    setBookedProfessionalName(assignedPro);

    // 1. Add appointment to database
    addAppointment({
      clientaName: clientName,
      time: selectedTime,
      duration: totalDuration,
      service: combinedServicesNames,
      date: selectedDate,
      status: 'Pendiente', // Self booking starts as Pending for confirmation
      professionalName: assignedPro
    });

    // Enviar alerta real SMTP de nueva reserva al salón
    if (lashista) {
      sendRealSMTPNotification({
        lashista,
        appointment: {
          id: `temp-${Date.now()}`,
          clientaName: clientName,
          time: selectedTime || '12:00',
          duration: totalDuration,
          service: combinedServicesNames,
          date: selectedDate,
          status: 'Pendiente',
          professionalName: assignedPro
        },
        type: 'booking'
      });
    }

    // 2. Add client to CRM if they don't already exist
    const clientExists = clientas.some(cli => cli.phone === clientPhone);
    if (!clientExists) {
      addClienta({
        name: clientName,
        phone: clientPhone,
        email: clientEmail || undefined,
        birthday: clientBirthday || 'No especifica',
        type: 'Nueva',
        lastService: combinedServicesNames,
        whatsAppStatus: 'Pendiente'
      });
    }

    setIsSubmitted(true);
  };

  if (!lashista) {
    return <div className="p-12 text-center text-zinc-500">Sesión de reservas inválida.</div>;
  }

  return (
    <div className="min-h-screen bg-[#fdfaf7] text-[#2b1f1f] flex flex-col justify-between">
      
      {/* Client Header bar */}
      <header className="bg-white border-b border-zinc-100 shadow-sm sticky top-0 z-50 py-4 px-6">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-rose-brand flex items-center justify-center">
              <Sparkles className="text-[#a1762d] w-4.5 h-4.5" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-zinc-900 tracking-tight">Portal de Reservas Autónomas</h1>
              <p className="text-[10px] text-[#a1762d] uppercase tracking-wider font-semibold">Desarrollado por Mundo Lashista Pro</p>
            </div>
          </div>
          
          {onClose && (
            <button 
              onClick={onClose}
              className="text-xs font-semibold text-zinc-500 hover:text-black hover:bg-zinc-100 py-1.5 px-3 rounded-lg transition-all flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Volver al Portal
            </button>
          )}
        </div>
      </header>

      {/* Main Reservation Canvas */}
      <main className="max-w-4xl w-full mx-auto p-4 sm:p-8 flex-1">
        
        {/* Banner Card displaying Lashista details */}
        <div className="bg-[#1e1313] text-white rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-lg border border-gold-700/20 mb-8">
          <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-rose-brand/10 rounded-full filter blur-[60px] pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row justify-between md:items-center gap-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 flex-1">
              {/* Lashista Photo or Avatar */}
              <div className="relative shrink-0">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-[#ebd4aa]/65 bg-zinc-800 shadow-md">
                  {lashista?.salonPhoto ? (
                    <img 
                      src={lashista.salonPhoto} 
                      alt={lashista.name} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-tr from-pink-500 to-rose-400 flex items-center justify-center text-white text-3xl font-serif font-black">
                      {lashista?.name ? lashista.name.charAt(0) : 'L'}
                    </div>
                  )}
                </div>
                <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#1e1313] text-[9px] font-black" title="Sincronizado">
                  ✓
                </div>
              </div>

              <div className="flex-1 text-center sm:text-left">
                <span className="text-gold-200 text-[10px] font-bold uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full border border-white/5 inline-block">
                  👑 Estilista Certificada Pro
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-3 text-white">Haz tu Reserva con {lashista?.name}</h2>
                <p className="text-zinc-300 text-xs sm:text-sm mt-1 max-w-xl">
                  Selecciona tu servicio de pestañas o cejas premium, escoge el día y hora ideal, y el sistema agendará tu bloque de forma instantánea.
                </p>
                
                {lashista?.address && (
                  <div className="mt-4 flex items-center justify-center sm:justify-start gap-2 text-gold-200 bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 max-w-md text-xs">
                    <span className="text-sm shrink-0">📍</span>
                    <span className="font-semibold select-all">Dirección del Salón: {lashista.address}</span>
                  </div>
                )}
              </div>
            </div>
            
            <div className="bg-white/5 border border-[#ffffff]/10 rounded-2xl p-4 shrink-0 font-mono text-center w-full md:w-auto">
              <span className="text-[9px] text-zinc-400 block uppercase">Canal de WhatsApp</span>
              <span className="text-gold-200 text-xs font-semibold block mt-0.5">{lashista?.phone}</span>
              <span className="text-[9px] text-emerald-400 block mt-1">🟢 Enlace Activo Autónomo</span>
            </div>
          </div>
        </div>

        {/* Dynamic Success Mode */}
        {isSubmitted ? (
          <div className="bg-white rounded-3xl border border-zinc-100 shadow-xl p-8 max-w-lg mx-auto text-center animate-in fade-in zoom-in duration-300">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-5 shadow-sm">
              <CheckCircle className="w-10 h-10" />
            </div>
            
            <h3 className="text-xl font-bold text-zinc-900 mb-1">¡Cita Solicitada con Éxito! 🎉</h3>
            <p className="text-zinc-500 text-xs sm:text-xs mb-6 max-w-md mx-auto leading-relaxed">
              Hola, <span className="font-semibold text-zinc-950">{clientName}</span>. Hemos agendado tu turno de manera autónoma en el sistema de <span className="font-semibold text-[#a1762d]">{lashista.name}</span>.
            </p>

            {/* Simulated Email Voucher / Comprobante de Reserva */}
            <div className="border-2 border-dashed border-[#ebd4aa] bg-[#fbf7ee]/40 rounded-2xl p-5 text-left mb-6 relative">
              <div className="absolute top-0 right-4 -translate-y-1/2 bg-[#a1762d] text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                Comprobante de Reserva #LASH-{Math.floor(1000 + Math.random() * 9000)}
              </div>

              <div className="flex justify-between items-start border-b border-[#ebd4aa]/30 pb-3 mb-3">
                <div>
                  <h4 className="font-bold text-xs text-zinc-800">Servicios de Belleza</h4>
                  <span className="text-[#a1762d] text-xs font-bold block mt-0.5 leading-relaxed">{combinedServicesNames}</span>
                  <span className="text-[10px] text-zinc-400 block mt-1">⏱ Total Duración: {totalDuration} min | Valor: {totalPriceStr}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-zinc-400 block font-normal">Estado de Alerta</span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Sistema Activo
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3.5 text-xs mb-3">
                <div>
                  <span className="text-zinc-400 text-[10px] block uppercase">Fecha Elegida</span>
                  <span className="font-bold text-zinc-800">{selectedDate}</span>
                </div>
                <div>
                  <span className="text-zinc-400 text-[10px] block uppercase">Bloque Horario</span>
                  <span className="font-bold text-[#a1762d] font-mono">{selectedTime} hrs</span>
                </div>
                <div>
                  <span className="text-zinc-400 text-[10px] block uppercase">Celular Cliente</span>
                  <span className="font-bold text-zinc-800 font-mono">{clientPhone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full overflow-hidden border border-[#ebd4aa] shrink-0 bg-zinc-100">
                    {lashista?.salonPhoto ? (
                      <img 
                        src={lashista.salonPhoto} 
                        alt="Especialista" 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-tr from-pink-400 to-rose-350 flex items-center justify-center text-white text-[10px] font-black">
                        {lashista?.name ? lashista.name.charAt(0) : 'L'}
                      </div>
                    )}
                  </div>
                  <div>
                    <span className="text-zinc-400 text-[10px] block uppercase">Especialista Asignada</span>
                    <span className="font-semibold text-zinc-900">{bookedProfessionalName || lashista.name}</span>
                  </div>
                </div>
                {lashista?.address && (
                  <div className="col-span-2 border-t border-dashed border-[#ebd4aa]/30 pt-2 mt-1">
                    <span className="text-zinc-400 text-[10px] block uppercase">Lugar de Atención 📍</span>
                    <span className="font-semibold text-zinc-800 text-xs">{lashista.address}</span>
                  </div>
                )}
              </div>

              <div className="border-t border-[#ebd4aa]/20 pt-3 bg-white/65 -mx-5 -mb-5 p-4 rounded-b-2xl flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#a1762d]" />
                </div>
                <div className="leading-tight">
                  <span className="text-[10px] text-zinc-500 font-semibold uppercase block tracking-wider">Comprobante enviado a:</span>
                  <span className="text-xs font-bold text-zinc-900 font-mono break-all">{clientEmail || 'francisca@correo.cl'}</span>
                </div>
              </div>
            </div>

            <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-4 text-left text-xs text-emerald-800 leading-relaxed mb-6 space-y-2">
              <div className="flex gap-2">
                <span className="shrink-0 bg-emerald-500/10 text-emerald-700 w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px]">1</span>
                <span><strong>Comprobante Digital:</strong> Un correo informativo con tu ticket PDF se ha generado automáticamente y se encuentra de camino a tu inbox.</span>
              </div>
              <div className="flex gap-2 pt-1 border-t border-emerald-100">
                <span className="shrink-0 bg-emerald-500/10 text-emerald-700 w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px]">2</span>
                <span><strong>Recordatorio de Cita (Mañana):</strong> El motor del sistema te enviará una notificación por WhatsApp el día de mañana para reconfirmar tu bloque antes de la atención.</span>
              </div>
            </div>

            <div className="space-y-2">
              <button 
                onClick={() => {
                  setIsSubmitted(false);
                  setClientName('');
                  setClientPhone('');
                  setClientEmail('');
                  setSelectedTime(null);
                  setStep(1);
                }}
                className="w-full bg-[#1e1313] hover:bg-black text-white font-semibold text-xs py-3 px-4 rounded-xl transition-all"
              >
                Reservar otra hora
              </button>
              
              {onClose && (
                <button 
                  onClick={onClose}
                  className="w-full bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-semibold text-xs py-2.5 px-4 rounded-xl transition-all"
                >
                  Volver al Panel Administrativo
                </button>
              )}
            </div>
          </div>
        ) : (
          <div id="booking-workflow-box">
            
            {/* Steps Indicator */}
            <div className="flex justify-center items-center gap-4 mb-6">
              <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${step === 1 ? 'bg-[#1e1313] text-white shadow-sm' : 'bg-zinc-200/60 text-zinc-500'}`}>
                1. Agenda & Tratamiento
              </span>
              <ChevronRight className="w-4 h-4 text-zinc-400" />
              <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${step === 2 ? 'bg-[#1e1313] text-white shadow-sm' : 'bg-zinc-200/60 text-zinc-500'}`}>
                2. Datos de Contacto
              </span>
            </div>

            {/* Step 1: Services, Calendar & Availability */}
            {step === 1 && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* 1. Services selection */}
                <div className="lg:col-span-2 space-y-6">
                  <div className="bg-white rounded-3xl border border-zinc-100 shadow-sm p-6">
                    <h3 className="font-bold text-zinc-900 text-sm mb-1 flex items-center gap-1.5">
                      <Sparkle className="w-4 h-4 text-[#a1762d]" /> Selecciona uno o más Tratamientos
                    </h3>
                    <p className="text-[10px] text-zinc-400 mb-4 font-semibold">¡Puedes agendar múltiples servicios en el mismo día!</p>
                    
                    <div className="grid grid-cols-1 gap-3">
                      {services.map((serv) => {
                        const isChosen = selectedServices.includes(serv.name);
                        return (
                          <div 
                            key={serv.name}
                            onClick={() => {
                              setSelectedServices(prev => {
                                if (prev.includes(serv.name)) {
                                  if (prev.length === 1) return prev; // Keep at least one
                                  return prev.filter(s => s !== serv.name);
                                } else {
                                  return [...prev, serv.name];
                                }
                              });
                              setSelectedTime(null); // Reset slots safely
                            }}
                            className={`p-4 border rounded-2xl cursor-pointer transition-all flex justify-between items-center ${
                              isChosen 
                                ? 'bg-amber-50/40 border-[#ebd4aa] shadow-sm' 
                                : 'bg-white border-zinc-200/60 hover:bg-zinc-50/40'
                            }`}
                          >
                            <div className="text-left">
                              <span className="font-bold text-xs sm:text-sm text-zinc-900 block">{serv.name}</span>
                              <span className="text-[10px] text-zinc-400 block mt-0.5 leading-relaxed">{serv.desc}</span>
                              <span className="text-[10px] text-zinc-500 font-medium font-mono mt-1 inline-block">⏱ Duración: {serv.duration} min</span>
                            </div>
                            
                            <div className="text-right shrink-0">
                              <span className="text-xs sm:text-sm font-bold text-[#a1762d]">{serv.price}</span>
                              <div className={`w-4 h-4 rounded-md border mt-1.5 flex items-center justify-center mx-auto ${
                                isChosen ? 'border-[#a1762d] bg-[#a1762d] text-white' : 'border-zinc-300 bg-white'
                              }`}>
                                {isChosen && <span className="text-[10px] font-bold">✓</span>}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {selectedServices.length > 0 && (
                      <div className="mt-5 p-4 bg-[#fdfaf7] border border-[#ebd4aa]/50 rounded-2xl flex flex-col sm:flex-row justify-between sm:items-center gap-3 text-xs animate-in fade-in duration-200">
                        <div>
                          <span className="font-extrabold text-zinc-850 block">Servicios seleccionados:</span>
                          <span className="text-[#a1762d] font-bold mt-1 block leading-relaxed">{combinedServicesNames}</span>
                        </div>
                        <div className="sm:text-right shrink-0 bg-white border border-[#ebd4aa]/30 p-2.5 rounded-xl">
                          <span className="text-zinc-400 text-[10px] block uppercase font-bold">Resumen Total</span>
                          <span className="text-[#a1762d] text-sm font-extrabold block mt-0.5">{totalPriceStr}</span>
                          <span className="text-[10px] text-zinc-500 font-medium font-mono block mt-0.5">⏱ Duración: {totalDuration} min</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* 2. Calendar Dates & Hour slots choosing template */}
                <div className="space-y-6">
                  {/* Select Professional (Only if hasMultiProfessional is enabled or team exists) */}
                  {(lashista?.hasMultiProfessional) && (
                    <div className="bg-white rounded-3xl border border-zinc-100 shadow-sm p-6 text-center animate-in fade-in duration-200">
                      <h3 className="font-bold text-zinc-900 text-sm mb-1 flex items-center justify-center gap-1.5">
                        <span className="text-base">👩🏻‍🎨</span> Selecciona Especialista
                      </h3>
                      <p className="text-[10px] text-zinc-400 mb-3">Atención personalizada y simultánea</p>

                      <div className="space-y-2 text-left">
                        {/* Option: Cualquiera */}
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedProfessional('Cualquiera');
                            setSelectedTime(null);
                          }}
                          className={`w-full p-2.5 rounded-xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                            selectedProfessional === 'Cualquiera'
                              ? 'bg-amber-50/50 border-[#ebd4aa] ring-1 ring-[#ebd4aa]'
                              : 'bg-zinc-50 border-zinc-200 hover:bg-zinc-100'
                          }`}
                        >
                          <div>
                            <span className="font-extrabold text-[#a1762d] text-xs">Cualquiera disponible ✨</span>
                            <span className="block text-[9px] text-zinc-400 mt-0.5">Asignación automática a la que tenga hora libre</span>
                          </div>
                          {selectedProfessional === 'Cualquiera' && (
                            <span className="text-xs bg-[#a1762d] text-white p-0.5 px-2 rounded-full font-bold">✓</span>
                          )}
                        </button>

                        {/* List of professionals */}
                        {lashistaProfessionals.map((pro) => (
                          <button
                            key={pro.id}
                            type="button"
                            onClick={() => {
                              setSelectedProfessional(pro.name);
                              setSelectedTime(null);
                            }}
                            className={`w-full p-2.5 rounded-xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                              selectedProfessional === pro.name
                                ? 'bg-amber-50/50 border-[#ebd4aa] ring-1 ring-[#ebd4aa]'
                                : 'bg-zinc-50 border-zinc-200 hover:bg-zinc-100'
                            }`}
                          >
                            <div>
                              <span className="font-bold text-zinc-850 text-xs">{pro.name}</span>
                              <span className="block text-[9px] text-zinc-500 font-medium">{pro.specialties || 'Lashista Senior'}</span>
                            </div>
                            {selectedProfessional === pro.name && (
                              <span className="text-xs bg-[#a1762d] text-white p-0.5 px-2 rounded-full font-bold">✓</span>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Select date */}
                  <div className="bg-white rounded-3xl border border-zinc-100 shadow-sm p-6 text-center">
                    <h3 className="font-bold text-zinc-900 text-sm mb-2">Escoge la Fecha</h3>
                    
                    {/* Annual Custom Date Selection */}
                    <input 
                      type="date"
                      min={getTodayStr()}
                      max={getMaxDateStr()}
                      value={selectedDate}
                      onChange={(e) => {
                        setSelectedDate(e.target.value);
                        setSelectedTime(null);
                      }}
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-gold-500 font-semibold text-zinc-850 text-center cursor-pointer mb-4"
                    />

                    <p className="text-[10px] text-zinc-400 mb-3 font-semibold uppercase tracking-wider">O selecciona un día cercano:</p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2">
                      {availableDates.map((day) => {
                        const closed = isDayClosed(day.dayName);
                        return (
                          <button 
                            key={day.date}
                            type="button"
                            disabled={closed}
                            onClick={() => {
                              setSelectedDate(day.date);
                              setSelectedTime(null); // Reset choice safely
                            }}
                            className={`p-2 border rounded-xl text-center transition-all ${
                              closed 
                                ? 'bg-zinc-100 border-zinc-150 text-zinc-400 opacity-60 cursor-not-allowed'
                                : selectedDate === day.date 
                                  ? 'bg-[#1e1313] text-white border-[#1e1313] shadow-md' 
                                  : 'bg-zinc-50 border-zinc-200/60 text-zinc-750 hover:bg-zinc-100'
                            }`}
                          >
                            <span className="block text-[8px] uppercase tracking-wider text-opacity-80 font-semibold">{day.dayName}</span>
                            <span className="block text-xs font-bold mt-0.5">{day.label}</span>
                            {closed && <span className="block text-[7px] text-rose-500 font-extrabold mt-0.5">Cerrado</span>}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Hour Selection slots */}
                  <div className="bg-white rounded-3xl border border-zinc-100 shadow-sm p-6 text-center">
                    <h3 className="font-bold text-zinc-900 text-sm mb-1">Horas Disponibles</h3>
                    <p className="text-[10px] text-zinc-400 mb-4 font-normal">Sincronizado en tiempo real</p>
                    
                    <div className="grid grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1 font-mono">
                      {timeSlots.map((time) => {
                        const occupied = isSlotOccupied(time, selectedDate);
                        const isChosenSinceNow = selectedTime === time;

                        return (
                          <button 
                            key={time}
                            disabled={occupied}
                            onClick={() => setSelectedTime(time)}
                            className={`p-2.5 text-xs rounded-xl font-semibold border transition-all flex flex-col items-center justify-center ${
                              occupied 
                                ? 'bg-zinc-100 border-zinc-100 text-zinc-300 cursor-not-allowed line-through' 
                                : isChosenSinceNow 
                                  ? 'bg-[#a1762d] text-white border-[#a1762d] shadow-sm animate-pulse'
                                  : 'bg-white hover:bg-zinc-50 border-zinc-200 text-zinc-700'
                            }`}
                          >
                            <span>{time}</span>
                            <span className="text-[8px] opacity-75 mt-0.5">
                              {occupied ? 'Ocupado' : 'Disponible'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Actions to next step */}
                  <button 
                    disabled={!selectedTime}
                    onClick={() => setStep(2)}
                    className="w-full bg-[#1e1313] hover:bg-black text-white font-semibold py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Ingresar mis Datos <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            )}

            {/* Step 2: Contact Form Registration */}
            {step === 2 && (
              <div className="bg-white rounded-3xl border border-zinc-100 shadow-md max-w-xl mx-auto p-6 sm:p-8">
                
                <h3 className="font-bold text-zinc-900 text-lg mb-2">Paso 2: Completa tu Inscripción</h3>
                <p className="text-zinc-500 text-xs sm:text-sm mb-6">
                  Por favor, ingresa tus datos auténticos para registrar tu hora en la agenda del salón y garantizar la confirmación automática por WhatsApp.
                </p>

                {/* Reservation briefing */}
                <div className="bg-zinc-50 border border-zinc-200/60 rounded-2xl p-4 text-xs space-y-2 mb-6 text-zinc-700">
                  <div className="flex flex-col gap-1 pb-2 border-b border-zinc-150">
                    <span className="text-zinc-400">Tratamientos Seleccionados:</span>
                    <span className="font-bold text-zinc-950 text-xs sm:text-xs leading-relaxed">{combinedServicesNames}</span>
                    <span className="text-zinc-400 text-[10px] block">⏱ Duración Total Estimada: {totalDuration} min</span>
                  </div>
                  <div className="flex justify-between pt-1">
                    <span className="text-zinc-400">Fecha:</span>
                    <span className="font-bold text-zinc-950">{selectedDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Horario Bloque:</span>
                    <span className="text-[#a1762d] font-bold">{selectedTime} hrs</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-zinc-200/60 font-semibold text-xs text-zinc-800">
                    <span className="text-zinc-400">Precio Total Estimado:</span>
                    <span className="text-[#a1762d] font-bold text-sm">
                      {totalPriceStr}
                    </span>
                  </div>
                </div>

                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  {/* Client name */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">Nombre Completo</label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-3 w-4 h-4 text-zinc-400" />
                      <input 
                        type="text" 
                        required
                        placeholder="Ej. Francisca Pérez"
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2.5 px-10 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-gold-500 focus:bg-white transition-all text-zinc-800 font-semibold"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Client Email */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">Correo Electrónico (para tu Comprobante Digital 📧)</label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-3 w-4 h-4 text-zinc-400" />
                      <input 
                        type="email" 
                        required
                        placeholder="Ej. francisca@correo.cl"
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2.5 px-10 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-gold-500 focus:bg-white transition-all text-zinc-800 font-semibold"
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                      />
                    </div>
                    <span className="text-[9px] text-zinc-400 block mt-1">El sistema enviará de inmediato tu comprobante y ticket de atención en formato PDF.</span>
                  </div>

                  {/* Client Whatsapp */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">WhatsApp de Contacto</label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-3 w-4 h-4 text-zinc-400" />
                      <input 
                        type="tel" 
                        required
                        placeholder="Ej. +56 9 8271 2818"
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2.5 px-10 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-gold-500 focus:bg-white transition-all text-zinc-800 font-mono"
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                      />
                    </div>
                    <span className="text-[9px] text-zinc-400 block mt-1">Ingresa el WhatsApp con el código de país.</span>
                  </div>

                  {/* Client Birthday */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1 flex justify-between">
                      <span>Tu Fecha de Cumpleaños</span>
                      <span className="text-[10px] text-rose-500 uppercase font-bold tracking-wide">¡Descuento de Trato VIP! 🎁</span>
                    </label>
                    <div className="relative">
                      <Gift className="absolute left-3.5 top-3 w-4 h-4 text-rose-400" />
                      <input 
                        type="text" 
                        placeholder="Ej. 15 Mar (Día y Mes)"
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2.5 px-10 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-gold-500 focus:bg-white transition-all text-zinc-800"
                        value={clientBirthday}
                        onChange={(e) => setClientBirthday(e.target.value)}
                      />
                    </div>
                    <span className="text-[9px] text-zinc-400 block mt-1">Utilizamos esta fecha para enviarte ofertas automatizadas en tu mes especial.</span>
                  </div>

                  {/* Submission and back controls */}
                  <div className="flex gap-3 pt-4">
                    <button 
                      type="button" 
                      onClick={() => setStep(1)}
                      className="w-3/12 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-semibold text-xs py-3 rounded-xl transition-all"
                    >
                      Atrás
                    </button>
                    
                    <button 
                      type="submit" 
                      className="w-9/12 bg-gold-500 hover:bg-gold-600 text-zinc-950 font-bold text-xs py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-1"
                    >
                      <Sparkles className="w-4 h-4" /> Confirmar Reserva Autónoma
                    </button>
                  </div>
                </form>
              </div>
            )}

          </div>
        )}

      </main>

      {/* Decorative Brand footer */}
      <footer className="bg-white border-t border-zinc-100 text-center py-6 text-zinc-400 text-[11px] leading-snug mt-12 bg-rose-50/5">
        <p className="font-semibold text-zinc-800 font-serif italic text-sm">"Potenciado hoy mismo con Mundo Lashista Pro"</p>
        <p className="mt-1 font-mono uppercase tracking-widest text-[9px] text-[#a1762d] font-bold">Base de Datos de Citas y Clientes Automatizada SCL</p>
      </footer>

    </div>
  );
};
