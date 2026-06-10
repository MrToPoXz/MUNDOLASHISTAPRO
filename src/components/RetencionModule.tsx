import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Star, 
  Award, 
  MessageSquare, 
  Gift, 
  AlertTriangle, 
  Send, 
  CheckCircle2, 
  Clock, 
  Settings, 
  User, 
  Search, 
  Sparkles, 
  TrendingUp, 
  Heart, 
  Percent, 
  Plus, 
  ArrowRight,
  RefreshCw,
  Copy,
  Check,
  Lock,
  Brain,
  DollarSign,
  Briefcase,
  Eye,
  FileText,
  Calendar,
  Compass,
  Shield,
  CheckCircle
} from 'lucide-react';

import catEyeImg from '../assets/images/cat_eye_map_1780889732451.png';
import squirrelEyeImg from '../assets/images/squirrel_eye_map_1780889743620.png';
import dollEyeImg from '../assets/images/doll_eye_map_1780889755556.png';
import foxEyeImg from '../assets/images/fox_eye_map_1780889767562.png';
import naturalHdImg from '../assets/images/natural_hd_map_1780889778735.png';
import wispyKimKImg from '../assets/images/wispy_kim_k_map_1780889789769.png';

const mappingImages: Record<string, string> = {
  cat: catEyeImg,
  squirrel: squirrelEyeImg,
  doll: dollEyeImg,
  fox: foxEyeImg,
  natural: naturalHdImg,
  wispy: wispyKimKImg
};

interface DayItem {
  day: string;
  title: string;
  items: string[];
  footer?: string;
  copyText?: string;
}

interface WeekData {
  id: string;
  num: string;
  title: string;
  meta: string;
  quote: string;
  days: DayItem[];
}

const weeksData: WeekData[] = [
  {
    id: "sem1",
    num: "SEMANA 01",
    title: "Semana 1 · No la dejes ir sin agendar",
    meta: "Meta: 3 chicas agendan su retoque antes de irse del estudio",
    quote: "Yo partí con 20% de retención. No te asustes del número. Asústate si no haces nada.",
    days: [
      {
        day: "DÍA 1",
        title: "Mide tu realidad",
        items: [
          "Cuenta cuántas clientas tuviste el mes pasado",
          "Cuenta cuántas volvieron",
          "Divide: (volvieron ÷ total) x 100",
          "Si te da menos de 50%, tranquila: a todas nos pasó"
        ],
        footer: "Tip de amiga: el número solo es tu punto de partida, no tu sentencia."
      },
      {
        day: "DÍA 2",
        title: "Pon tu precio sin miedo",
        items: [
          "Suma: Materiales + Tu hora + Gastos",
          "Multiplica x 1.25",
          "Ese es tu mínimo. Menos = regalas tu trabajo"
        ],
        footer: "A mí también me daba susto subir. Cuando subí, llegaron clientes mejores. Las que regatean, chao."
      },
      {
        day: "DÍA 3",
        title: "Arma tu cartita simple",
        items: [
          "Canva con los colores de tu marca",
          "NATURAL $32.000 - primera vez",
          "GLAM $38.000 - evento",
          "VIP $45.000 - full",
          "Sube a historias: \"Mi cartita nueva. ¿Cuál te harías?\""
        ],
        footer: "Meta: 3 amigas te preguntan por precio.",
        copyText: 'Mi cartitaprecio nueva. ¿Cuál te harías?'
      },
      {
        day: "DÍA 4",
        title: "Compra tus cepillitos",
        items: [
          "20 cepillitos",
          "20 tarjetitas plásticas con cuidados",
          "Bolsitas chiquitas con un dulce"
        ],
        footer: "Gastas $35.000. Recuperas $70.000 el primer mes. Vale cada peso."
      },
      {
        day: "DÍA 5",
        title: "Practica cómo agendar",
        items: [
          "Frente al espejo: \"Amiga, para mantenerlas bellas nos vemos en 20 días. ¿Te dejo jueves 3 o sábado 11?\"",
          "Repite 10 veces hasta que salga natural",
          "Sin \"eee\", \"sin este\", sin duda"
        ],
        footer: "Si se va sin hora, 8 de 10 no vuelve. No es personal, se olvida.",
        copyText: 'Amiga, para mantenerlas bellas nos vemos en 20 días. ¿Te dejo jueves 3 o sábado 11?'
      },
      {
        day: "DÍA 6",
        title: "Con tu primera clienta de hoy",
        items: [
          "Haces el set precioso",
          "Foto antes/después para ella",
          "ANTES que se pare: \"¿jueves o sábado para retoque?\"",
          "Agendas en tu celu con alarma",
          "Le regalas cepillito \"por ser seca\""
        ],
        footer: "Meta del día: que diga que sí."
      },
      {
        day: "DÍA 7",
        title: "Mensajito día 2",
        items: [
          "WhatsApp: \"Hola ❤️ ¿cómo amaneciste con tus pestañas? Recuerda: 24h sin agua. ¿Todo bien?\"",
          "Agenda recordatorio para día 7"
        ],
        footer: "Meta: te responde \"todo ok, gracias\".",
        copyText: 'Hola ❤️ ¿cómo amaneciste con tus pestañas? Recuerda: 24h sin agua. ¿Todo bien?'
      }
    ]
  },
  {
    id: "sem2",
    num: "SEMANA 02",
    title: "Semana 2 · Las cuidas y vuelven",
    meta: "Meta: 2 te dicen \"gracias, nadie me cuida así\" + vendes 1 Combo Base",
    quote: "Ella se siente querida. Y la querida vuelve.",
    days: [
      {
        day: "DÍA 8",
        title: "Mensaje día 7 - puro cariño",
        items: [
          "\"Hola! Tip: peina en seco cada mañana. Duran 30% más. Nos vemos pronto. ¿Duda? Me hablas 🤝❤️\"",
          "NO vendas. Solo cuida."
        ],
        footer: "El cariño anticipa la venta. No la fuerza.",
        copyText: '¡Hola! Tip: peina en seco cada mañana. Duran 30% más. Nos vemos pronto. ¿Duda? Me hablas 🤝❤️'
      },
      {
        day: "DÍA 9",
        title: "Ofrece tu primer Combo Base",
        items: [
          "Clienta en retoque",
          "Mientras secas: \"Para que te duren más, el Combo Base trae sellador. ¿Lo sumamos por $7.000?\"",
          "Si dice sí: $32.000 + $7.000 = $39.000"
        ],
        footer: "Meta: +$7.000 sin trabajar más.",
        copyText: 'Para que te duren más, el Combo Base trae sellador. ¿Lo sumamos por $7.000?'
      },
      {
        day: "DÍA 10",
        title: "Sube el pantallazo bonito",
        items: [
          "Captura del \"gracias, nadie me cuida así\"",
          "Tapa el nombre",
          "Historia: \"Por esto amo lo que hago. No solo pongo pestañas. Cuido.\""
        ],
        footer: "Meta: 2 chicas nuevas te escriben.",
        copyText: 'Por esto amo lo que hago. No solo pongo pestañas. Cuido.'
      },
      {
        day: "DÍA 11",
        title: "Agendas 2 más",
        items: [
          "Aplica script con 2 clientas nuevas",
          "Meta: 2 de 2 dicen sí",
          "Si 1 dice no: revisa si dudaste al hablar"
        ],
        footer: "Total agendadas en el mes: 3."
      },
      {
        day: "DÍA 12",
        title: "Armas Combo Relax",
        items: [
          "10 mascarillas de ojos",
          "Pruebas en ti 5 min",
          "Precio: $12.000",
          "Foto linda para IG"
        ],
        footer: "Stock listo = venta más fácil."
      },
      {
        day: "DÍA 13",
        title: "Ofrece Combo Relax",
        items: [
          "Clienta llega cansada",
          "\"Amiga, te veo full. El Combo Relax trae mascarilla fría y masajito. Sales nueva por $12.000. ¿Te lo mereces hoy?\""
        ],
        footer: "Clave: \"¿Te lo mereces?\" Ella se da el permiso.",
        copyText: 'Amiga, te veo full. El Combo Relax trae mascarilla fría y masajito. Sales nueva por $12.000. ¿Te lo mereces hoy?'
      },
      {
        day: "DÍA 14",
        title: "Revisa la semana",
        items: [
          "¿Cuántas agendaron? Meta: 3",
          "¿Cuántos Combos Base? Meta: 1",
          "¿Cuántos Relax? Meta: 1",
          "Ticket promedio: meta $39.000"
        ],
        footer: "Si no llegaste: día 15 repites lo que falló. Sin culpa."
      }
    ]
  },
  {
    id: "sem3",
    num: "SEMANA 03",
    title: "Semana 3 · Subes tu ticket",
    meta: "Meta: Ticket $44.000 + vendes 1 Combo Fidelidad",
    quote: "\"Te veo cada 20 días y me encanta\": ese vínculo es la fidelidad.",
    days: [
      {
        day: "DÍA 15",
        title: "Recordatorio día 15 - urgencia real",
        items: [
          "\"Se viene tu retoque 🗓️ ¿Confirmamos jueves?\"",
          "Si no responde en 4h: llamas \"Oye, se me llena la agenda, ¿te guardo?\""
        ],
        footer: "Llamada > mensaje cuando hay agenda real.",
        copyText: 'Se viene tu retoque 🗓️ ¿Confirmamos jueves?'
      },
      {
        day: "DÍA 16",
        title: "Vendes Fidelidad",
        items: [
          "Clienta en 2do retoque",
          "\"Combo Fidelidad: 3 retoques por $108.000. Ahorras $9.000. ¿Lo tomamos?\""
        ],
        footer: "Meta: 1 venta = $108.000 seguros.",
        copyText: 'Combo Fidelidad: 3 retoques por $108.000. Ahorras $9.000. ¿Lo tomamos?'
      },
      {
        day: "DÍA 17-21",
        title: "Repite el sistema",
        items: [
          "Días 17, 19, 21: agendas 1 nueva por día",
          "Días 18, 20: ofreces Combo en retoques"
        ],
        footer: "Meta semana: +3 agendadas, +2 combos."
      },
      {
        day: "DÍA 21",
        title: "Revisión",
        items: [
          "Retención: ____% - Meta: 60%",
          "Ticket: $____ - Meta: $44.000",
          "Fijas: ____ - Meta: 4"
        ],
        footer: "Mide sin drama. Lo que se mide, mejora."
      }
    ]
  },
  {
    id: "sem4",
    num: "SEMANA 04",
    title: "Semana 4 · Ya no ruegas",
    meta: "Meta: 6 fijas + agenda llena 3 semanas",
    quote: "Ya no dependes de que te hablen. Tú llenas tu agenda.",
    days: [
      {
        day: "DÍA 22-25",
        title: "Activa el boca a boca",
        items: [
          "A tu clienta más fiel: \"Si traes una amiga, tu retoque 20% off. Ella 10% off. ¿A quién le contarías?\""
        ],
        footer: "Meta: 1 referida.",
        copyText: 'Si traes una amiga, tu retoque 20% off. Ella 10% off. ¿A quién le contarías?'
      },
      {
        day: "DÍA 26-28",
        title: "Llena los huecos",
        items: [
          "¿Martes 3pm vacío?",
          "Historia: \"Cupo libre martes 3pm. Último de la semana. ¿Quién lo toma?\""
        ],
        footer: "Escasez real, no inventada.",
        copyText: 'Cupo libre martes 3pm. Último de la semana. ¿Quién lo toma?'
      },
      {
        day: "DÍA 29",
        title: "Cuentas plata",
        items: [
          "Fijas: 6 x $44.000 = $264.000",
          "Nuevas: 4 x $32.000 = $128.000",
          "Total: $392.000",
          "Mes pasado: $____"
        ],
        footer: "Meta: +80% vs mes anterior."
      },
      {
        day: "DÍA 30",
        title: "Celebramos",
        items: [
          "¿Llegaste a 75%? Te mereces algo rico. Lo lograste.",
          "Si no: tranquila. Repite semana 2 y 3. Esto toma 90 días real.",
          "Plan mes 2: meta 8 fijas"
        ],
        footer: "No es magia. Es cariño + sistema."
      }
    ]
  }
];

export const RetencionModule: React.FC = () => {
  const { clientas, setActiveMainView } = useApp();
  const [activeSubTab, setActiveSubTab] = useState<'01' | '02' | '03' | '04' | '05' | '06'>('01');
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const [activeWeekFilter, setActiveWeekFilter] = useState<'all' | 'sem1' | 'sem2' | 'sem3' | 'sem4'>('all');
  const [completedDaysChecklist, setCompletedDaysChecklist] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem('retencion_completed_days_checklist');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem('retencion_completed_days_checklist', JSON.stringify(completedDaysChecklist));
  }, [completedDaysChecklist]);

  const toggleDayCheckItem = (key: string) => {
    setCompletedDaysChecklist(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Módulo 01: Mentalidad States
  const [checklistMentalidad, setChecklistMentalidad] = useState<boolean[]>(() => {
    const saved = localStorage.getItem('retencion_checklist_mentalidad');
    return saved ? JSON.parse(saved) : [false, false, false, false, false];
  });
  const [completedModules, setCompletedModules] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem('retencion_completed_modules');
    return saved ? JSON.parse(saved) : {};
  });

  // Módulo 02: Calculadora de Precios States
  const [calcMateriales, setCalcMateriales] = useState<number>(8);
  const [calcValorHora, setCalcValorHora] = useState<number>(20);
  const [calcTiempo, setCalcTiempo] = useState<number>(2);
  const [calcGastosFijos, setCalcGastosFijos] = useState<number>(5);
  const [calcMultiplicador, setCalcMultiplicador] = useState<number>(1.3);

  // Módulo 03: Multiservicio diagnostic state
  const [diagnosticStep, setDiagnosticStep] = useState<'start' | 'nueva' | 'retoque' | 'frecuente' | 'vip'>('start');

  // Módulo 04: Visagismo mapping selector state
  const [selectedMapping, setSelectedMapping] = useState<'cat' | 'squirrel' | 'wispy' | 'doll' | 'fox' | 'natural'>('cat');

  // Módulo 06: Calendario 30 días states
  const [categoryFilter, setCategoryFilter] = useState<'todos' | 'tecnico' | 'detras' | 'oferta'>('todos');
  const [activeDay, setActiveDay] = useState<number>(1);

  useEffect(() => {
    localStorage.setItem('retencion_checklist_mentalidad', JSON.stringify(checklistMentalidad));
  }, [checklistMentalidad]);

  useEffect(() => {
    localStorage.setItem('retencion_completed_modules', JSON.stringify(completedModules));
  }, [completedModules]);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(id);
    setTimeout(() => setCopiedText(null), 2500);
  };

  const toggleMentalidadCheck = (index: number) => {
    const updated = [...checklistMentalidad];
    updated[index] = !updated[index];
    setChecklistMentalidad(updated);
  };

  const toggleModuleCompletion = (id: string) => {
    setCompletedModules(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Módulo 02 Calculations
  const breakEvenPrice = calcMateriales + calcGastosFijos + (calcValorHora * calcTiempo);
  const suggestedPrice = Math.round(breakEvenPrice * calcMultiplicador);
  const cleanProfit = suggestedPrice - calcMateriales - calcGastosFijos;

  // Módulo 04 Eye Mapping data
  const mappingsData = {
    cat: {
      title: "Cat Eye (Alarga y sensualiza)",
      eyeshape: "Ojos Redondos y Grandes",
      contra: "Ojos caídos o muy separados. Exacerbaría la asimetría caída.",
      price: "$48 base + $5 extra diseño",
      desc: "El diseño de Cat Eye distribuye las mayores longitudes desde los números 11mm, 12mm hasta el extremo externo lateral final con 13mm. Da una mirada exótica y felina.",
      map: "8mm | 9mm | 10mm | 11mm | 12mm | 13mm | 11mm",
      curvatura: "B en lagrimal, C en centro, CC/D en el extremo.",
      script: "¡Hola! Para complementar perfectamente la redondez de tus ojos y estilizar tus facciones, usaremos un mapa Cat Eye. Colocaremos pestañas más largas hacia los extremos laterales, creando un delineado natural semi-felino y alargado sumamente sofisticado. ¿Te late?"
    },
    squirrel: {
      title: "Efecto Ardilla / Squirrel (Lifting Correctivo)",
      eyeshape: "Ojos Caídos, Almendrados o Juntos",
      contra: "Ojos excesivamente separados en los laterales.",
      price: "$50 base + $8 extra diseño",
      desc: "La longitud máxima se posiciona bajo el arco de la ceja o el eje externo pupilar (aproximadamente en el punto del 75%), cayendo ligeramente al final para levantar el párpado.",
      map: "8mm | 9mm | 10mm | 12mm | 11mm | 10mm | 9mm",
      curvatura: "C en lagrimal, D/CC en el punto alto para elevación máxima, C en salida.",
      script: "Para tu tipo de ojo, colocaremos el efecto Ardilla. Levantaremos visualmente el ángulo externo posicionando el punto más largo justo debajo de tu arco de ceja, y descenderemos suavemente hacia la esquina para evitar el peso. Es un lifting instantáneo sin cirugía."
    },
    wispy: {
      title: "Wispy Kim K Style (Tendencia Viral 25/26)",
      eyeshape: "Ojos Almendrados, Párpado con espacio",
      contra: "Pestañas naturales sumamente débiles o escasas.",
      price: "$65 base + $15 extra diseño",
      desc: "Mezcla de capas con una base de longitud regular de volumen sutil e intercalado de espigas ('spikes') que sobresalen de 2 a 3mm por encima, imitando el estilo de tira de pestañas.",
      map: "Base: 8-10mm | Spikes: 11mm, 12mm, 13mm intercalados",
      curvatura: "C o CC para la base, D para las espigas dominantes.",
      script: "Haremos el estilo Wispy inspirado en Kim Kardashian. Colocaremos una base corta muy texturizada y añadiremos espigas sutiles de mayor longitud que sobresalen de forma estratégica. Esto da un look editorial y 'despeinado' de pasarela que está muy en tendencia."
    },
    doll: {
      title: "Doll Eye / Ojo de Muñeca (Mirada Amplia y Dulce)",
      eyeshape: "Ojos Pequeños, Estrechos o Almendrados",
      contra: "Ojos redondos o saltones (los haría parecer asustados).",
      price: "$48 base + $5 extra diseño",
      desc: "Concentra la mayor longitud técnica en el centro del párpado (alineado con la pupila), abriendo el ojo de forma vertical y aportando frescura alegre e inocente.",
      map: "8mm | 10mm | 12mm | 12mm | 11mm | 9mm | 8mm",
      curvatura: "C en lagrimales, D en zona de pupila, C en el extremo.",
      script: "Usaremos un diseño Doll Eye. Centraremos las longitudes más prominentes en medio del ojo para dar un efecto de apertura máxima. Hará que tu mirada resalte más despierta, grande y dulce, atenuando cualquier aspecto cansado."
    },
    fox: {
      title: "Fox Eye (Efecto Sensual Oriental)",
      eyeshape: "Ojos Almendrados, Párpado caído ligero",
      contra: "Ojos encapotados severos o caídos marcados.",
      price: "$55 base + $10 extra diseño",
      desc: "Transiciones angulares muy marcadas. El lagrimal recibe curvaturas suaves y planas que van estirándose dramáticamente lateralmente con inclinaciones y longitudes agudas.",
      map: "7mm | 8mm | 9mm | 10mm | 11mm | 12mm | L-13mm",
      curvatura: "B o C en lagrimal, L o M en diagonal extrema.",
      script: "Tu mirada es ideal para un Fox Eye. Utilizaremos curvaturas especiales planas avanzadas (L/M) que crean un estiramiento oriental súper definido, acentuando la línea de agua en una inclinación sensual y glamurosa."
    },
    natural: {
      title: "Natural HD (Diseño Editorial Diario)",
      eyeshape: "Cualquier tipo de ojo para look de oficina",
      contra: "Ninguno. Se adapta milimétricamente al crecimiento natural.",
      price: "$42 base (sin cargos extra)",
      desc: "Sigue la longitud natural de las pestañas aumentando únicamente de 1 a 2mm el tamaño nativo. Respeta la curvatura fisiológica original para brindar volumen imperceptible.",
      map: "7mm | 8mm | 9mm | 10mm | 9mm | 8mm | 7mm",
      curvatura: "C o B para máxima sintonía con la pestaña natural.",
      script: "Para tu look diario y corporativo, te sugiero el Natural HD. Simplemente seguiremos la curvatura natural de tus ojos aumentando la densidad y alargando un milímetro la estructura para que se vean tupidas y perfectas como si aplicaras rímel de alta gama."
    }
  };

  // Módulo 06: Calendario 30 días data list
  const calendarData: any[] = [];

  const filteredCalendarDays = calendarData.filter(item => {
    if (categoryFilter === 'todos') return true;
    return item.category === categoryFilter;
  });

  const activeDayContent = calendarData.find(item => item.day === activeDay) || calendarData[0];

  return (
    <div className="bg-[#fff9fa] rounded-3xl p-5 sm:p-7 border border-[#fff0f2] shadow-xs space-y-6">
      
      {/* HEADER PRINCIPAL */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-[#ffd4db]/40 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-[#241416] text-[#ffebed] text-[10px] uppercase tracking-widest font-extrabold px-3 py-1 rounded-lg">
              Sistema de Retención Avanzado
            </span>
            <span className="bg-[#ffd4db] text-[#e05a76] text-[10px] font-bold px-2 py-1 rounded-md border border-[#e05a76]/20 flex items-center gap-1">
              ✨ Edición Luxury Lashista 2026
            </span>
          </div>
          <h2 className="text-3xl font-serif font-black text-[#241416] mt-2 tracking-tight">Sistema Lashista Pro</h2>
          <p className="text-zinc-600 text-xs mt-1 max-w-2xl font-sans">
            Aprende la metodología técnica y de negocio para transformar tu salón en una marca premium de alta rentabilidad y recurrencia.
          </p>
        </div>
      </div>

      {/* DISEÑO EN DOS COLUMNAS PRINCIPAL: SIDEBAR DE 6 MÓDULOS + DISPLAY */}
      <div className="flex flex-col lg:flex-row gap-7 items-start">
        
        {/* SIDEBAR DE 6 MÓDULOS */}
        <div className="w-full lg:w-72 bg-white rounded-2xl border border-[#fff0f2] p-4 space-y-2 shrink-0 shadow-xs">
          <span className="block text-[10px] font-black uppercase text-zinc-400 tracking-wider px-3 mb-3">
            Estructura del Sistema (6 Fases)
          </span>

          {[
            { id: '01', title: 'Mentalidad Empresaria', icon: Brain, label: '01' },
            { id: '02', title: 'Precios y Rentabilidad', icon: DollarSign, label: '02' },
            { id: '03', title: 'Multiservicios', icon: Briefcase, label: '03' },
            { id: '04', title: 'Visagismo 2026', icon: Eye, label: '04' },
            { id: '05', title: 'Scripts Anti-Fuga', icon: FileText, label: '05' },
            { id: '06', title: 'Calendario 30 Días', icon: Calendar, label: '06' },
          ].map((item) => {
            const Icon = item.icon;
            const isSelected = activeSubTab === item.id;
            const isCompleted = completedModules[item.id];
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveSubTab(item.id as any)}
                className={`w-full flex items-center justify-between text-left px-3.5 py-3 rounded-xl text-xs font-bold transition-all border ${
                  isSelected 
                    ? 'bg-[#e05a76] text-white border-[#e05a76] shadow-sm' 
                    : 'bg-[#fffcfc] text-zinc-700 border-zinc-100 hover:bg-[#fff0f2]/50 hover:text-[#e05a76]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className={`text-[9px] font-mono px-2 py-0.5 rounded ${isSelected ? 'bg-white text-[#e05a76]' : 'bg-zinc-100 text-zinc-500'}`}>
                    {item.label}
                  </span>
                  <span className="font-sans font-semibold tracking-tight leading-none">{item.title}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  {isCompleted && (
                    <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold ${isSelected ? 'bg-emerald-100 text-emerald-800' : 'bg-emerald-50 text-emerald-600'}`}>
                      ✓ Listo
                    </span>
                  )}
                  <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-zinc-400'}`} />
                </div>
              </button>
            );
          })}

          <div className="pt-4 border-t border-zinc-100 mt-4 text-center">
            <p className="text-[10px] text-[#e05a76] font-mono font-bold tracking-tight">"De técnica a empresaria" 👑</p>
          </div>
        </div>

        {/* ÁREA DE CONTENIDO (PÁGINA SELECCIONADA DISPENSADA DINÁMICAMENTE) */}
        <div className="flex-1 w-full min-w-0 bg-white rounded-2xl border border-[#fff0f2] p-5 sm:p-7 shadow-xs">
          
          {/* CONTROL DE TERMINACIÓN DE MÓDULO */}
          <div className="flex justify-between items-center bg-[#fff8f9] border border-[#ffebed] px-4 py-3 rounded-xl mb-6">
            <div className="text-left">
              <span className="text-[10px] font-mono text-[#e05a76] font-bold">Progreso</span>
              <p className="text-xs font-bold text-zinc-800">Marca tu progreso para subir en la jerarquía Lashista</p>
            </div>
            <button
              onClick={() => toggleModuleCompletion(activeSubTab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-tight transition-all flex items-center gap-1.5 ${
                completedModules[activeSubTab]
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-[#e05a76] text-white hover:bg-[#cc4964]'
              }`}
            >
              <CheckCircle className="w-4 h-4" />
              <span>{completedModules[activeSubTab] ? 'Módulo Completado ✓' : 'Marcar Completado'}</span>
            </button>
          </div>

          {/* ==================== 01 MENTALIDAD EMPRESARIA ==================== */}
          {activeSubTab === '01' && (
            <div className="space-y-6 text-left">
              <div className="border-b border-zinc-100 pb-3">
                <h3 className="text-2xl font-serif text-zinc-900 font-bold">Haces pestañas perfectas ¿pero por qué no vuelven?</h3>
                <p className="text-zinc-500 text-xs mt-1">Una verdad incómoda sobre qué falta para convertir tu técnica en un negocio real de belleza.</p>
              </div>

              {/* Parte 01 */}
              <div className="space-y-3">
                <span className="bg-[#241416] text-[#ffebed] text-[9px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded">
                  Parte 01: El problema real (técnica vs negocio)
                </span>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Tu técnica es limpia. No dejas grumos, el pegamento cura perfecto y los abanicos son simétricos. Sin embargo, cada mes empiezas de cero. Te levantas con el estrés de 'dónde encontrar clientas'. No tienes retención. Eso agota tu fuerza vital.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-1">
                  {[
                    { title: "Sin clientas fijos", text: "Empiezas de cero cada mes. Como empujar una roca cuesta arriba constantemente." },
                    { title: "Pierdes clientas", text: "No sabes por qué se van. Simplemente desaparecen en silencio sin dar aviso." },
                    { title: "Tiempo caótico", text: "Una semana tienes la agenda repleta de citas y la siguiente no suena el teléfono." },
                    { title: "Ingresos impredecibles", text: "No sabes cuánto dinero real ganarás a final de mes. Estrés y angustia constante." },
                  ].map((x, i) => (
                    <div key={i} className="bg-red-50/40 p-3 rounded-lg border border-red-100/50">
                      <h4 className="font-bold text-xs text-red-800 flex items-center gap-1">⚠ {x.title}</h4>
                      <p className="text-[10px] text-zinc-600 mt-1 leading-normal">{x.text}</p>
                    </div>
                  ))}
                </div>
                <blockquote className="border-l-4 border-[#e05a76] pl-3 py-1 mt-2 text-zinc-700 italic text-xs bg-[#fffbfa]">
                  "Esto no es falta de destreza con las pinzas. Es falta total de sistema."
                </blockquote>
              </div>

              {/* Parte 02 */}
              <div className="space-y-3">
                <span className="bg-[#241416] text-[#ffebed] text-[9px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded">
                  Parte 02: Los 3 errores que cometen casi todas
                </span>
                <div className="space-y-2.5">
                  {[
                    { num: "01", name: "Confundir técnica con negocio", detail: "Haces pestañas perfectas. Pero la técnica te trae solo 1 clienta atraída. Un sistema estructurado de fidelización te trae 5 por recomendación y recurrencia masiva.", res: "Resultado: Trabajas más horas, ganas menos dinero y vives estresada igual." },
                    { num: "02", name: "No tener sistema de retención de agenda", detail: "Cuando se va una clienta, asumes inmediatamente que se marchó por precio. Casi siempre es porque nadie le dio consejos post-cita, ni le recordó que existías para su retoque.", res: "Resultado: El 80% de lashistas pierden permanentemente a sus clientas por nulo seguimiento." },
                    { num: "03", name: "Competir exclusivamente en precios bajos", detail: "Sin retención ni combos diferenciados, compites por centavos con la vecina. Con un sistema y combos spa, compites por pura percepción de valor absoluto.", res: "Resultado: Sin sistema: cobras $30. Con sistema: cobras $60+ y tienes lista de espera." },
                  ].map((err, i) => (
                    <div key={i} className="bg-zinc-50 p-3 rounded-xl border border-zinc-150">
                      <div className="flex gap-2 items-start">
                        <span className="font-mono text-[#e05a76] font-bold text-xs">{err.num}</span>
                        <div className="text-left font-sans">
                          <h4 className="font-bold text-xs text-zinc-900 leading-none">{err.name}</h4>
                          <p className="text-[11px] text-zinc-500 mt-1 leading-normal">{err.detail}</p>
                          <span className="inline-block text-[10px] text-[#e05a76] font-semibold mt-1 bg-red-50 px-2 py-0.5 rounded">{err.res}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Parte 03 */}
              <div className="space-y-3">
                <span className="bg-[#241416] text-[#ffebed] text-[9px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded">
                  Parte 03: Por qué la competencia gana (y tú no)
                </span>
                <p className="text-xs text-zinc-600">No es por que tengan mejor pegamento. Es porque piensan con mentalidad gerencial:</p>
                
                <div className="overflow-x-auto border border-zinc-100 rounded-xl">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#fff0f2]/50 text-[#e05a76] font-bold">
                        <th className="p-2 border-b border-zinc-100">Aspecto</th>
                        <th className="p-2 border-b border-zinc-100">La técnico convencional (Tú hoy)</th>
                        <th className="p-2 border-b border-zinc-100">La que gana (Lashista Empresaria)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100 font-sans">
                      {[
                        { aspect: "Cómo piensa", badgeErr: "Soy técnica", badgeOk: "Soy dueña de marca" },
                        { aspect: "Sus números", badgeErr: "Espera nuevas clientas", badgeOk: "Agenda retenciones fijas" },
                        { aspect: "Su precio", badgeErr: "$20 - $30 (con pánico a subirlo)", badgeOk: "$50 USD - $90 USD sin dudar" },
                        { aspect: "Pérdida de cita", badgeErr: "Pánico total de perder ganancia", badgeOk: "Normal, tiene lista de espera" },
                        { aspect: "Uso de clienta", badgeErr: "Logra 1 venta y se olvida", badgeOk: "Ciclo de 4-5 visitas anuales fijas" },
                        { aspect: "Estrés", badgeErr: "Alto e inestable", badgeOk: "Bajo, procesos bajo control" },
                      ].map((row, i) => (
                        <tr key={i} className="hover:bg-zinc-50/50">
                          <td className="p-2 font-bold text-zinc-800">{row.aspect}</td>
                          <td className="p-2 text-zinc-500">{row.badgeErr}</td>
                          <td className="p-2 text-emerald-800 font-semibold bg-emerald-50/20">{row.badgeOk}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Parte 04 */}
              <div className="space-y-3">
                <span className="bg-[#241416] text-[#ffebed] text-[9px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded">
                  Parte 04: Mentalidad empresaria: el nuevo enfoque
                </span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white p-3.5 rounded-xl border border-zinc-150 space-y-1">
                    <span className="bg-[#fff0f2] text-[#e05a76] text-[9px] font-bold px-2 py-0.5 rounded-full inline-block">Pilar 01</span>
                    <h4 className="font-bold text-xs text-zinc-800">Tener un Sistema</h4>
                    <p className="text-[11px] text-zinc-500 leading-relaxed">No improvisar la atención. Usar protocolos precisos de antes, durante y después del servicio, elevando el valor percibido del salón.</p>
                  </div>
                  <div className="bg-white p-3.5 rounded-xl border border-zinc-150 space-y-1">
                    <span className="bg-[#fff0f2] text-[#e05a76] text-[9px] font-bold px-2 py-0.5 rounded-full inline-block">Pilar 02</span>
                    <h4 className="font-bold text-xs text-[#241416]">Enfoque de Retención</h4>
                    <p className="text-[11px] text-zinc-500 leading-relaxed">Cada clienta que ya te compró vale 5x más que buscar una fría en redes de forma invasiva. Una primera cita debe fidelizarse bajo método.</p>
                  </div>
                  <div className="bg-white p-3.5 rounded-xl border border-zinc-150 space-y-1">
                    <span className="bg-[#fff0f2] text-[#e05a76] text-[9px] font-bold px-2 py-0.5 rounded-full inline-block">Pilar 03</span>
                    <h4 className="font-bold text-xs text-[#241416]">Valor sobre Precio</h4>
                    <p className="text-[11px] text-zinc-500 leading-relaxed">Dejar atrás las ofertas ridículas. Vende combos experienciales, masajes, aromaterapia y seguimiento clínico posterior.</p>
                  </div>
                </div>
              </div>

              {/* Parte 05 */}
              <div className="bg-[#fff5f6] border border-[#ffd4db]/60 rounded-2xl p-4.5 space-y-3.5">
                <div>
                  <span className="bg-[#e05a76] text-white text-[9px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded">
                    Parte 05: Tu primer paso hoy mismo (Encuentra 1 Cita Rápida)
                  </span>
                  <p className="text-[11px] text-zinc-650 mt-1">Abre tu celular ahora mismo, selecciona 5 clientas de confianza o contactos tibios del chat y envíales este guión persuasivo:</p>
                </div>

                <div className="bg-white rounded-xl p-3 border border-[#ffd4db]/40 text-xs text-zinc-700 italic leading-relaxed relative">
                  "¡Hola [Nombre]! 🌸 Espero que estés súper bien. Te escribo porque esta semana tengo 3 exclusivos cupos disponibles para mi nuevo servicio de extensiones de pestañas personalizadas con un diagnóstico de visagismo 2026 de regalo. Me encantaría consentir tu mirada para que amanezcas lista todas las mañanas. ¿Te gustaría agendar este jueves o viernes? Un abrazo."
                </div>

                <button
                  onClick={() => handleCopy("¡Hola [Nombre]! 🌸 Espero que estés súper bien. Te escribo porque esta semana tengo 3 exclusivos cupos disponibles para mi nuevo servicio de extensiones de pestañas personalizadas con un diagnóstico de visagismo 2026 de regalo. Me encantaría consentir tu mirada para que amanezcas lista todas las mañanas. ¿Te gustaría agendar este jueves o viernes? Un abrazo.", "m1-script")}
                  className={`py-2 px-4 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                    copiedText === "m1-script" ? "bg-emerald-600 text-white" : "bg-[#241416] hover:bg-black text-white"
                  }`}
                >
                  {copiedText === "m1-script" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedText === "m1-script" ? "¡Copiado al portapapeles!" : "Copiar Guión WhatsApp"}</span>
                </button>

                <div className="pt-2 border-t border-[#ffd4db]/50 space-y-2">
                  <h4 className="font-bold text-xs text-zinc-800">Autoevaluación del Negocio (Checklist):</h4>
                  <div className="space-y-1.5">
                    {[
                      "Entiendo la diferencia crítica entre hacer pestañas y liderar un negocio real.",
                      "Reconozco los 3 errores fatales en mi operación actual organizativa.",
                      "Tengo la disposición mental de cobrar por el valor que entrego y no competir por barata.",
                      "Voy a estructurar un sistema de seguimiento clínico rígido con mis clientas.",
                      "Enviaré este mensaje inicial a 5 contactos hoy antes de finalizar el día.",
                    ].map((itemCheck, idxCheck) => (
                      <label key={idxCheck} className="flex gap-2.5 items-start cursor-pointer text-xs text-zinc-700 select-none">
                        <input 
                          type="checkbox" 
                          checked={checklistMentalidad[idxCheck]}
                          onChange={() => toggleMentalidadCheck(idxCheck)}
                          className="mt-0.5 rounded border-zinc-300 text-[#e05a76] focus:ring-[#e05a76]"
                        />
                        <span>{itemCheck}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Parte 06 */}
              <div className="bg-[#fffbfc] border border-zinc-100 rounded-xl p-4 space-y-2">
                <span className="text-[#a1762d] font-serif font-semibold italic text-xs block">
                  🌸 Consejos de una empresaria a otra:
                </span>
                <p className="text-[11px] text-zinc-500 leading-relaxed italic">
                  "Cuando inicié mi carrera, siempre me refería a mi trabajo en singular: 'Hago las pestañas yo sola, yo atiendo, yo pongo las horas y el precio'. Mi salto de facturación ocurrió el día que hablé en plural, posicionándome como marca sólida: 'En nuestro estudio nos encargamos de todo el cuidado de tu mirada, nuestro sistema clínico incluye seguimiento del retoque'. Cambia la autopercepción y el mundo cambiará cómo te remunera."
                </p>
                <div className="flex gap-4 text-[10px] text-zinc-400 font-mono pt-1">
                  <span>✔ Hablo en Plural</span>
                  <span>✔ Diseño un Sistema</span>
                  <span>✔ Blindo mi Retención</span>
                </div>
              </div>
            </div>
          )}

          {/* ==================== 02 PRECIOS Y RENTABILIDAD ==================== */}
          {activeSubTab === '02' && (
            <div className="space-y-6 text-left">
              <div className="border-b border-zinc-100 pb-3">
                <h3 className="text-2xl font-serif text-zinc-900 font-bold">Precios y Rentabilidad Sostenible</h3>
                <p className="text-zinc-500 text-xs mt-1">Aprende a cobrar con orgullo lo que vale tu tiempo y calcula tus márgenes reales.</p>
              </div>

              {/* CALCULADORA INTERACTIVA DE PRECIO SUGERIDO */}
              <div className="bg-zinc-50/60 rounded-2xl border border-zinc-150 p-5 space-y-4 font-sans">
                <h4 className="font-bold text-xs uppercase text-zinc-600 tracking-wider font-mono">Calculadora de Precio Mínimo Viable (Fórmula Profesional)</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="block font-bold text-zinc-700 mb-1">Costo de Materiales por cita ($ USD):</label>
                      <input 
                        type="number" 
                        value={calcMateriales}
                        onChange={(e) => setCalcMateriales(Math.max(0, Number(e.target.value)))}
                        className="w-full bg-white border border-zinc-200 rounded-lg p-2 font-mono focus:outline-[#e05a76]"
                      />
                      <span className="text-[10px] text-zinc-400 mt-0.5 block">Parches, gel removedor, pestañas, adhesivo, champú lash.</span>
                    </div>

                    <div>
                      <label className="block font-bold text-zinc-700 mb-1">Tu Valor de Hora Deseada ($ USD/hora):</label>
                      <input 
                        type="number" 
                        value={calcValorHora}
                        onChange={(e) => setCalcValorHora(Math.max(0, Number(e.target.value)))}
                        className="w-full bg-white border border-zinc-200 rounded-lg p-2 font-mono focus:outline-[#e05a76]"
                      />
                      <span className="text-[10px] text-zinc-400 mt-0.5 block">¿Cuánto quieres ganar limpio por hora de esfuerzo activo?</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block font-bold text-zinc-700 mb-1">Horas por set:</label>
                        <input 
                          type="number" 
                          step="0.5"
                          value={calcTiempo}
                          onChange={(e) => setCalcTiempo(Math.max(0.5, Number(e.target.value)))}
                          className="w-full bg-white border border-zinc-200 rounded-lg p-2 font-mono focus:outline-[#e05a76]"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-zinc-700 mb-1">Gastos post-cita ($):</label>
                        <input 
                          type="number" 
                          value={calcGastosFijos}
                          onChange={(e) => setCalcGastosFijos(Math.max(0, Number(e.target.value)))}
                          className="w-full bg-white border border-zinc-200 rounded-lg p-2 font-mono focus:outline-[#e05a76]"
                        />
                      </div>
                    </div>
                    <span className="text-[10px] text-zinc-400 block">Suma de renta, electricidad, luz para fotos y marketing prorrateado por cita.</span>

                    <div>
                      <label className="block font-bold text-zinc-700 mb-1">Margen de Crecimiento del Negocio (Multiplicador):</label>
                      <select
                        value={calcMultiplicador}
                        onChange={(e) => setCalcMultiplicador(Number(e.target.value))}
                        className="w-full bg-white border border-zinc-200 rounded-lg p-2 font-mono"
                      >
                        <option value={1.1}>1.1x (10% Margen de Seguridad)</option>
                        <option value={1.3}>1.3x (30% Margen de Reserva - Recomendado para reinversión)</option>
                        <option value={1.5}>1.5x (50% Gran Rentabilidad Premium)</option>
                      </select>
                    </div>
                  </div>

                  {/* RESULT CONTAINER */}
                  <div className="bg-[#241416] text-[#ffebed] rounded-xl p-5 flex flex-col justify-between space-y-4">
                    <div>
                      <span className="text-[9px] uppercase tracking-widest font-mono text-[#ffd4db] block font-bold">Resumen de Margen de Ganancia</span>
                      <div className="mt-3 space-y-2">
                        <div className="flex justify-between border-b border-white/10 pb-1.5 text-xs">
                          <span className="text-zinc-400">Punto de Equilibrio Puro:</span>
                          <span className="font-mono text-white">${breakEvenPrice.toFixed(2)} USD</span>
                        </div>
                        <div className="flex justify-between items-baseline pt-2">
                          <span className="text-zinc-300 text-xs">Precio Mínimo Sugerido:</span>
                          <span className="text-3xl font-bold font-mono text-[#ffebed]">${suggestedPrice} USD</span>
                        </div>
                        <div className="flex justify-between border-t border-white/10 pt-2 text-xs">
                          <span className="text-zinc-400">Tu Ganancia Neta Asegurada:</span>
                          <span className="font-mono text-[#ffd4db] font-semibold">${cleanProfit} USD por servicio</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white/10 p-3 rounded-lg text-[11px] leading-relaxed text-zinc-300">
                      💡 <b>Plan del Margen 30%:</b> Multiplicar el costo de operación directo por un factor de seguridad (<span className="text-[#ffd4db]">1.3</span>) te da el flujo de caja necesario para reposición de inventario de pegamento que caduca rápido y fondos de captación publicitaria.
                    </div>
                  </div>
                </div>
              </div>

              {/* REGLA DE ORO S.O.S PRECIOS EN AMÉRICA LATINA / REGIONES ESPAÑOLAS */}
              <div className="space-y-3">
                <h4 className="font-bold text-sm text-zinc-800">Reglas de Oro e Indicadores en el Mercado Latino (Sugeridos para Conversión)</h4>
                <p className="text-xs text-zinc-500 leading-normal">
                  Cada precio varía según el país. Ajusta estas referencias de forma directa a tu moneda local, costo de vida representativo y poder adquisitivo promedio de tu zona específica (clase media-alta).
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-zinc-50 p-4 rounded-xl border border-zinc-150 text-center">
                    <span className="text-[#e05a76] font-mono text-xs font-bold block mb-1">Iniciante / Natural</span>
                    <h5 className="font-bold text-lg text-zinc-900">$25 - $35 USD</h5>
                    <p className="text-[10px] text-zinc-550 mt-1 leading-normal">Para lashistas que están completando sets en más de 2.5 horas y enfocándose en solidez técnica de retención.</p>
                  </div>
                  <div className="bg-[#fff5f6] p-4 rounded-xl border border-[#ffd4db]/50 text-center">
                    <span className="text-[#e05a76] font-mono text-xs font-bold block mb-1">Clásicas / Intermedia</span>
                    <h5 className="font-bold text-lg text-[#e05a76]">$45 USD</h5>
                    <p className="text-[10px] text-zinc-550 mt-1 leading-normal">Para lashistas con tiempos estabilizados en 2 horas, aislamiento impecable de pestañas y mapa personalizado.</p>
                  </div>
                  <div className="bg-amber-50/50 p-4 rounded-xl border border-amber-200 text-center">
                    <span className="text-amber-700 font-mono text-xs font-bold block mb-1">Volumen Ruso / Lashista VIP</span>
                    <h5 className="font-bold text-lg text-amber-800">$70 - $95 USD</h5>
                    <p className="text-[10px] text-zinc-550 mt-1 leading-normal">Uso de curvaturas avanzadas L/M, retención óptima de 5 semanas, ambientación de lujo premium de cabina silenciosa.</p>
                  </div>
                </div>

                <div className="bg-red-50 border border-red-100 rounded-xl p-4 flex gap-3 items-center">
                  <div className="bg-red-100 text-red-700 rounded-full p-2 shrink-0">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <p className="text-xs text-red-900 leading-relaxed">
                    🚨 <b>Atención Crítica:</b> "Si cobras $25 por set nuevo y tus gastos de material y desgaste de camilla/luz se elevan a $30, estás literalmente pagando dinero de tu bolsillo para trabajar. Eso no es un negocio de belleza, es un hobby excesivamente costoso."
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ==================== 03 MULTISERVICIOS ==================== */}
          {activeSubTab === '03' && (
            <div className="space-y-6 text-left font-sans">
              <div className="border-b border-zinc-100 pb-3">
                <h3 className="text-2xl font-serif text-zinc-900 font-bold">El Menú de Multiservicio Inteligente</h3>
                <p className="text-zinc-500 text-xs mt-1">Duplica tu ticket de cobro promedio sin añadir extensas horas estresantes de aplicación en camilla.</p>
              </div>

              <blockquote className="border-l-4 border-[#e05a76] pl-3 py-1.5 text-zinc-700 text-xs italic bg-[#fffafb]">
                "Una lashista convencional que solo sabe vender extensiones básicas compite únicamente por precio. Una lashista moderna que vende una experiencia integral compite por valor real. La creación de combos constituye la línea divisoria de ganancias."
              </blockquote>

              {/* Bento Grid con los 4 Combos */}
              <div className="space-y-4">
                <h4 className="font-bold text-sm text-zinc-805">Menú del Salón: Los 4 Combos que Multiplican Ingresos</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    {
                      title: "COMBO BASE: Pestañas + Masaje Facial 10m",
                      sub: "Relajación con rodillo de cuarzo frío",
                      extra: "+$10 a +$15 USD adicional",
                      badge: "Fórmula Atractiva 1ª Cita",
                      details: [
                        "Diseño y colocación de pestañas clásicas/híbridas personalizadas",
                        "Limpieza y preparación facial express hidratante",
                        "Masaje facial drenante con rodillo de cuarzo previamente enfriado",
                        "Aplicación de gotas de aceite aromático de rosas al finalizar",
                        "Taza de té o agua frutada orgánica de cortesía para relajación"
                      ],
                      classBg: "border-pink-100 bg-[#fffbfc]"
                    },
                    {
                      title: "COMBO RELAX: Pestañas + Mascarilla Ojeras",
                      sub: "Aromaterapia profunda anti-estrés",
                      extra: "+$15 a +$20 USD adicional",
                      badge: "Aumento Perceptivo Retoque",
                      details: [
                        "Retoque correspondiente o colocación de extensiones técnicas",
                        "Difusor continuo con aceites relajantes de lavanda nativa",
                        "Parches de colágeno frío para nutrir y desinflamar ojeras",
                        "Mini masaje rápido de manos con crema de extracto de coco",
                        "Playlist curada relajante zen de spa con auriculares"
                      ],
                      classBg: "border-pink-105 bg-[#fffbfa]"
                    },
                    {
                      title: "COMBO PREMIUM: Pestañas + Cejas + Masaje",
                      sub: "Laminado/Diseño de cejas y masaje capilar",
                      extra: "+$25 a +$35 USD adicional",
                      badge: "Fidelización Recurrente",
                      details: [
                        "Colocación de pestañas premium volumen tecnológico avanzado",
                        "Perfilado, diseño y depilación anatómica de cejas simetricas",
                        "Tinte profesional duradero en vello de cejas o Henna orgánica",
                        "Masaje revitalizante de cuero cabelludo durante 10 minutos enteros",
                        "Mascarilla refrescante facial astringente de velo hidratante"
                      ],
                      classBg: "border-amber-100 bg-amber-50/20"
                    },
                    {
                      title: "COMBO FIDELIDAD: 4 Retoques Prepagados",
                      sub: "Ahorro total y blindaje en agenda",
                      extra: "Pago Anticipado Blindado",
                      badge: "Estabilidad de Agenda",
                      details: [
                        "Garantía de 4 retoques mensuales con bloque de horario fijo mensual",
                        "Un tratamiento de hidratación de pestañas gratis para regalo",
                        "Prioridad exclusiva en reservas telefónicas de alta demanda",
                        "Kit de autocuidado de viaje de cortesía (brush de cristal)",
                        "Descuento perpetuo del 10% en upgrades de diseño de volumen"
                      ],
                      classBg: "border-zinc-200 bg-zinc-50"
                    }
                  ].map((combo, idx) => (
                    <div key={idx} className={`p-5 rounded-2xl border ${combo.classBg} space-y-3`}>
                      <div className="flex justify-between items-start gap-2 border-b border-zinc-100 pb-2">
                        <div>
                          <span className="text-[10px] uppercase font-mono font-bold text-[#e05a76]">{combo.badge}</span>
                          <h5 className="font-bold text-sm text-zinc-900 mt-0.5">{combo.title}</h5>
                          <span className="text-[11px] text-zinc-550 mt-0.5 block italic">{combo.sub}</span>
                        </div>
                        <span className="text-xs font-bold bg-[#ffd4db]/40 text-[#e05a76] px-2.5 py-1 rounded-lg shrink-0">
                          {combo.extra}
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <span className="text-[10px] font-bold text-zinc-500 uppercase block tracking-wider">Servicios Incluidos (5):</span>
                        <ul className="text-[11px] text-zinc-650 space-y-1">
                          {combo.details.map((detail, idxDet) => (
                            <li key={idxDet} className="flex items-start gap-1.5">
                              <span className="text-[#e05a76] text-xs leading-none">✓</span>
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* DIAGNÓSTICO INTERACTIVO */}
              <div className="bg-[#fff5f6] border border-[#ffd4db]/60 p-5 rounded-2xl space-y-3">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-xs uppercase text-[#e05a76] tracking-wider font-mono">Asistente de Upselling Express: ¿Qué combo ofrezco a mi cliente?</h4>
                  <button 
                    onClick={() => setDiagnosticStep('start')}
                    className="text-[10px] underline text-zinc-500 hover:text-zinc-800"
                  >
                    Reiniciar
                  </button>
                </div>

                {diagnosticStep === 'start' && (
                  <div className="space-y-3">
                    <p className="text-xs text-zinc-600">Para saber qué combo premium sugerir y aumentar tus ingresos hoy, selecciona el estado de tu clienta:</p>
                    <div className="flex flex-wrap gap-2">
                      <button onClick={() => setDiagnosticStep('nueva')} className="bg-white border border-zinc-200 hover:border-[#e05a76] px-3.5 py-2 rounded-xl text-xs font-bold text-zinc-700 transition-all">
                        Es Clienta nueva (1ª visita)
                      </button>
                      <button onClick={() => setDiagnosticStep('retoque')} className="bg-white border border-zinc-200 hover:border-[#e05a76] px-3.5 py-2 rounded-xl text-xs font-bold text-zinc-700 transition-all">
                        Viene a retoque (2ª visita)
                      </button>
                      <button onClick={() => setDiagnosticStep('frecuente')} className="bg-white border border-zinc-200 hover:border-[#e05a76] px-3.5 py-2 rounded-xl text-xs font-bold text-zinc-700 transition-all">
                        Es recurrente (3ª visita o más)
                      </button>
                      <button onClick={() => setDiagnosticStep('vip')} className="bg-white border border-zinc-200 hover:border-[#e05a76] px-3.5 py-2 rounded-xl text-xs font-bold text-zinc-700 transition-all">
                        Viene muy seguido (4+ visitas regulares)
                      </button>
                    </div>
                  </div>
                )}

                {diagnosticStep === 'nueva' && (
                  <div className="bg-white p-3.5 rounded-xl border border-[#ffd4db]/40 space-y-2 text-xs">
                    <span className="font-bold font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded text-[10px]">Diagnóstico: Combo Base</span>
                    <p className="text-zinc-600">Una clienta nueva experimenta ligera reserva o desconfianza inicial. No intentes saturarla de inmediato con costos excesivos.</p>
                    <p className="font-semibold text-zinc-800">Sugerencia de Pitch:</p>
                    <p className="italic bg-zinc-50 p-2.5 rounded border border-zinc-100 text-zinc-600">"¡Hola! Como es tu primera visita, te obsequio nuestro Combo Base de cortesía. Te regalaremos un masaje desinflamante con rodillo de cuarzo frío para que descanses durante todo el pegado. ¡Amanecerás deslumbrante!"</p>
                  </div>
                )}

                {diagnosticStep === 'retoque' && (
                  <div className="bg-white p-3.5 rounded-xl border border-[#ffd4db]/40 space-y-2 text-xs">
                    <span className="font-bold font-mono text-[#e05a76] bg-pink-50 px-2 py-0.5 rounded text-[10px]">Diagnóstico: Combo Relax</span>
                    <p className="text-zinc-600">Ella ya vio la calidad que tienes y está totalmente dispuesta a elevar el confort de cabina.</p>
                    <p className="font-semibold text-zinc-800">Sugerencia de Pitch:</p>
                    <p className="italic bg-zinc-50 p-2.5 rounded border border-zinc-100 text-zinc-650">"¡Hola! Para tu sesión de retoque de hoy, ¿te gustaría subir al Combo Relax? Por solo $15 adicionales colocaremos parches fríos con activos de colágeno, con aromaterapia aislante en cabina para que te sientas flotar en las nubes. ¿Te acomoda?"</p>
                  </div>
                )}

                {diagnosticStep === 'frecuente' && (
                  <div className="bg-white p-3.5 rounded-xl border border-[#ffd4db]/40 space-y-2 text-xs">
                    <span className="font-bold font-mono text-amber-700 bg-amber-50 px-2 py-0.5 rounded text-[10px]">Diagnóstico: Combo Premium de Cejas</span>
                    <p className="text-zinc-600">Valora profundamente tu habilidad profesional. Está lista para que manejes también el encuadre de sus cejas.</p>
                    <p className="font-semibold text-zinc-800">Sugerencia de Pitch:</p>
                    <p className="italic bg-zinc-50 p-2.5 rounded border border-zinc-100 text-zinc-650">"¡Preciosa! Ya que amamos cómo lucen tus pestañas, hoy podemos hacer una sesión completa de modelado de cejas simétrico con tinte premium de larga duración. Lograrás simetría facial de revista. ¿Empezamos con este Combo hoy?"</p>
                  </div>
                )}

                {diagnosticStep === 'vip' && (
                  <div className="bg-white p-3.5 rounded-xl border border-[#ffd4db]/40 space-y-2 text-xs">
                    <span className="font-bold font-mono text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded text-[10px]">Diagnóstico: Combo de Fidelidad Anual</span>
                    <p className="text-zinc-600">Ella te pertenece. Blinda su agenda mensual ante cancelaciones de último momento y monetiza de forma prepagada constante.</p>
                    <p className="font-semibold text-zinc-800">Sugerencia de Pitch:</p>
                    <p className="italic bg-zinc-50 p-2.5 rounded border border-zinc-100 text-zinc-650">"¡Hola hermosa! Creamos nuestra Membresía de Fidelidad de Agenda para nuestras clientas VIP fijas. Si pre-pagas tus 4 retoques mensuales por adelantado, te reservaremos tus 4 bloques fijos del mes y te regalamos de cortesía un tratamiento spa extra de ojos. ¿Deseas blindar tu lugar permanente?"</p>
                  </div>
                )}
              </div>

              {/* TABLA DE MATERIALES REGLA ECONÓMICA DE RETORNO */}
              <div className="space-y-2">
                <h4 className="font-bold text-sm text-zinc-800">Lista y Fuente de Materiales (Poca inversión, Alto retorno de capital)</h4>
                <p className="text-xs text-zinc-500">Inversión inicial total sumamente pequeña para implementar todos tus combos rápido:</p>

                <div className="overflow-x-auto border border-zinc-150 rounded-xl">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="bg-zinc-50 text-zinc-600 font-bold border-b border-zinc-200">
                        <th className="p-2.5">Material</th>
                        <th className="p-2.5">Dónde comprar</th>
                        <th className="p-2.5">Costo Aprox</th>
                        <th className="p-2.5">Propósito en los Combos</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200 text-zinc-700">
                      {[
                        { mat: "Rodillo de cuarzo genuino", src: "Mercado Libre / Amazon", cost: "$8 - $15 USD", purp: "Masaje facial desinflamatorio relajante preparatorio." },
                        { mat: "Difusor de aromaterapia ultrasónica", src: "Tiendas de decoración", cost: "$10 - $20 USD", purp: "Estímulo sensorial relajante al entrar al box de pestañas." },
                        { mat: "Mascarillas de colágeno frío (Pack x10)", src: "Farmacia / Distribuidores", cost: "$5 - $10 USD", purp: "Nutrición desinflamante de contorno ocular durante aplicación." },
                        { mat: "Aceite botánico de masajes de rosas", src: "Tienda naturista", cost: "$5 - $8 USD", purp: "Humectación profunda y suavidad en masajes rápidos." },
                        { mat: "Música de fondo Zen Spa", src: "Spotify / YouTube", cost: "Gratis", purp: "Aislamiento auditivo de camilla para potenciar relajación." },
                      ].map((itemMat, idxMat) => (
                        <tr key={idxMat} className="hover:bg-zinc-50/50">
                          <td className="p-2.5 font-semibold text-zinc-900">{itemMat.mat}</td>
                          <td className="p-2.5 text-zinc-500">{itemMat.src}</td>
                          <td className="p-2.5 font-mono text-zinc-800 font-bold">{itemMat.cost}</td>
                          <td className="p-2.5 text-zinc-650">{itemMat.purp}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="bg-[#fffbfa] border border-[#ffd4db]/40 rounded-xl p-3 text-[11px] text-zinc-500 font-sans italic text-center">
                  ✨ "Una inversión menor a $40 USD se recupera en las primeras 3 clientas que eligen un Combo del salón."
                </div>
              </div>
            </div>
          )}

          {/* ==================== 04 VISAGISMO 2026 ==================== */}
          {activeSubTab === '04' && (
            <div className="space-y-6 text-left">
              <div className="border-b border-zinc-100 pb-3">
                <h3 className="text-2xl font-serif text-[#241416] font-bold">Visagismo y Diseño de Miradas 2026</h3>
                <p className="text-zinc-500 text-xs mt-1">Cómo usar el mapeo simétrico avanzado y el diseño personalizado para tapar fugas de clientas de tu negocio.</p>
              </div>

              {/* Problema vs Solución */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-red-50/30 p-4 rounded-xl border border-red-100 space-y-1.5">
                  <h4 className="font-bold text-xs text-red-900 uppercase">El Problema de la Lashista Tradicional</h4>
                  <p className="text-[11px] text-zinc-650 leading-relaxed">
                    Haces el mismo set plano a todas tus clientas de forma robótica. La clienta no se siente única, ni bien asesorada. Eventualmente se marchará con la competencia que sí entienda la caída natural de su párpado y corrija sus simetrías visuales faciales.
                  </p>
                </div>
                <div className="bg-emerald-50/20 p-4 rounded-xl border border-emerald-100 space-y-1.5">
                  <h4 className="font-bold text-xs text-emerald-900 uppercase">La Solución del Visagismo Pro</h4>
                  <p className="text-[11px] text-zinc-650 leading-relaxed">
                    Realizas un diagnóstico morfológico en 30 segundos. Eliges 1 de los 6 mappings adaptados. Le comunicas con sólida autoridad técnica: 'He diseñado este set con curvatura L y longitudes específicas para equilibrar tu párpado móvil'. Blinda su lealtad perpetua.
                  </p>
                </div>
              </div>

              {/* INTERACTIVE MAPPINGS SELECTOR */}
              <div className="space-y-4">
                <h4 className="font-bold text-sm text-zinc-800">Toca un diseño para visualizar su mapa técnico y diagramación</h4>
                
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'cat', label: '🐱 Cat Eye' },
                    { id: 'squirrel', label: '🐿️ Ardilla' },
                    { id: 'wispy', label: '✨ Wispy Kim K' },
                    { id: 'doll', label: '👁️ Doll Eye' },
                    { id: 'fox', label: '🦊 Fox Eye' },
                    { id: 'natural', label: '🍃 Natural HD' },
                  ].map((btn) => (
                    <button
                      key={btn.id}
                      onClick={() => setSelectedMapping(btn.id as any)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all border ${
                        selectedMapping === btn.id 
                          ? 'bg-[#1e1313] text-white border-[#1e1313] shadow-sm' 
                          : 'bg-zinc-50 text-zinc-600 border-zinc-200 hover:bg-zinc-100'
                      }`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>

                {/* DIAGRAMA DE OJO SVG Y FICHA TÉCNICA */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center bg-[#fffbfa]/70 border border-[#ffd4db]/40 rounded-2xl p-5">
                  
                  {/* DIAGRAMA RETICULADO REAL SEGÚN EL DISEÑO DEL VISAGISMO */}
                  <div className="bg-white rounded-xl border border-zinc-150 p-4 flex flex-col items-center justify-center space-y-3 shadow-2xs w-full">
                    <span className="text-[10px] uppercase font-mono text-[#a1762d] font-extrabold tracking-wider text-center">Mapa de Visagismo Educativo</span>
                    
                    <div className="relative w-full max-w-[260px] aspect-[1.8/1] rounded-2xl overflow-hidden border border-[#ffd4db]/35 bg-[#fcfcfa] flex items-center justify-center p-1.5 shadow-xs">
                      <img 
                        src={mappingImages[selectedMapping] || catEyeImg} 
                        alt={`Mapa: ${selectedMapping}`} 
                        className="w-full h-full object-contain cursor-zoom-in transition-all duration-300 hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <div className="w-full text-center p-2 bg-zinc-50 border border-zinc-150 rounded-xl">
                      <span className="text-[10px] font-bold text-zinc-700 block">Esquema Técnico de Distribución:</span>
                      <span className="font-mono text-xs font-bold text-[#e05a76]">{mappingsData[selectedMapping].map}</span>
                    </div>
                  </div>

                  {/* DATOS COMERCIALES Y DIÁLOGO PERSUASIVO */}
                  <div className="space-y-3.5 text-xs font-sans">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-[#a1762d] uppercase font-mono tracking-widest bg-amber-50 px-2 py-0.5 rounded">
                        Ficha del Mapa
                      </span>
                      <h5 className="font-bold text-base text-zinc-900 leading-tight">{mappingsData[selectedMapping].title}</h5>
                    </div>

                    <div className="space-y-2 text-[11px] leading-relaxed">
                      <div>
                        <b>Forma Ocular Ideal:</b> <span className="text-zinc-650 bg-zinc-100 px-1.5 py-0.5 rounded">{mappingsData[selectedMapping].eyeshape}</span>
                      </div>
                      <div>
                        <b>Contraindicaciones:</b> <span className="text-red-750 font-medium">{mappingsData[selectedMapping].contra}</span>
                      </div>
                      <div>
                        <b>Curvatura Idónea:</b> <span className="font-mono text-zinc-700">{mappingsData[selectedMapping].curvatura}</span>
                      </div>
                      <div>
                        <b>Cobro Comercial Sugerido:</b> <span className="font-semibold text-zinc-800 bg-[#fff5f6] text-[#e05a76] px-1.5 py-0.5 rounded">{mappingsData[selectedMapping].price}</span>
                      </div>
                      <p className="text-zinc-500 text-[10.5px]">
                        {mappingsData[selectedMapping].desc}
                      </p>
                    </div>

                    {/* SCRIPT DE COMUNICACIÓN CON COPY */}
                    <div className="space-y-1.5 border-t border-zinc-100 pt-3">
                      <span className="text-[10px] font-bold text-[#e05a76] uppercase tracking-wider block font-mono">Guión de Asesoramiento para la Cita:</span>
                      <p className="italic bg-zinc-50/70 p-3 rounded-xl border border-zinc-150 text-zinc-600 leading-relaxed text-[11px]">
                        "{mappingsData[selectedMapping].script}"
                      </p>
                      
                      <button
                        onClick={() => handleCopy(mappingsData[selectedMapping].script, `copyscript-${selectedMapping}`)}
                        className={`py-1.5 px-3 rounded-lg text-[11px] font-bold transition-all flex items-center justify-center gap-1.5 ${
                          copiedText === `copyscript-${selectedMapping}` ? "bg-emerald-600 text-white" : "bg-zinc-800 hover:bg-black text-[#ffebed]"
                        }`}
                      >
                        {copiedText === `copyscript-${selectedMapping}` ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5 text-amber-400" />}
                        <span>{copiedText === `copyscript-${selectedMapping}` ? "¡Diálogo Copiado!" : "Copiar Diálogo Técnico"}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================== 05 SCRIPTS ANTI-FUGA ==================== */}
          {activeSubTab === '05' && (
            <div className="space-y-6 text-left font-sans">
              <div className="border-b border-zinc-100 pb-3">
                <h3 className="text-2xl font-serif text-zinc-900 font-bold">Scripts Persuasivos Anti-Fuga de Clientas</h3>
                <p className="text-zinc-500 text-xs mt-1">Copia plantillas validadas clínicamente para re-agendar, recordar retoques o gestionar imprevistos sin fricciones.</p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    id: "sc-1",
                    title: "⚡ Recordatorio de Retoque (Envío óptimo a los 15-18 días)",
                    desc: "Para mantener de forma sistemática la densidad y salud de la pestaña natural antes de perder la estética total.",
                    phrase: "¡Hola [Nombre]! ✨ Qué gusto saludarte. Espero que estés disfrutando de tus pestañas hermosas de Estudio Lash. ❤️ Te escribo porque ya han transcurrido casi 18 días de tu colocación y se aproxima el tiempo óptimo para agendar tu retoque técnico. Mantendremos el volumen tupido y cuidaremos el folículo de tu pestaña biológica. ¿Te reservo un espacio para este jueves por la tarde o sábado por la mañana? Un abrazo."
                  },
                  {
                    id: "sc-2",
                    title: "💔 Recuperación de Inactiva (>45 días de ausencia sin agendar)",
                    desc: "Incentivo sutil y elegante de re-bienvenida que suena cálido y exclusivo sin denotar desesperación por ventas.",
                    phrase: "¡Hola [Nombre]! 🌸 Espero que estés de maravilla. Te hemos extrañado mucho por aquí en el estudio. 🥰 Quería contarte que acabamos de recibir adhesivos de retención orgánica hipoalergénica ideales para consentir tu mirada. Para regalonearte en tu regreso, te reservé un obsequio especial de un cepillo cristal de lujo y un descuento exclusivo del 15% en tu próxima sesión de retoque o set nuevo. ¿Buscamos un bloque que te acomode esta semana? 😊"
                  },
                  {
                    id: "sc-3",
                    title: "🔥 Mensaje de Reactivación Express (Súper Directo para urgencias de flujo de caja)",
                    desc: "Ideal para rellenar huecos vacíos imprevistos de un martes o miércoles por la mañana.",
                    phrase: "¡Hola [Nombre]! 💖 ¿Cómo estás? Hoy me acordé de ti y de tus pestañas divinas. 😍 Hace un par de semanas que no nos vemos en el salón técnico, y quería preguntarte si te gustaría reactivar el brillo de tu mirada hoy. Tengo una pequeña cortesía de 10% de descuento aplicable opcional únicamente si confirmamos reserva para esta misma semana. 📅 ¡Avísame y te aseguro tu lugar!"
                  },
                  {
                    id: "sc-4",
                    title: "🌟 Post-Atención 24 Horas (La firma máxima del profesionalismo)",
                    desc: "Pregunta por el confort y la comodidad ocular de la clienta el día posterior a su colocación, consolidando confianza.",
                    phrase: "¡Hola [Nombre]! ❤️ Quería desearte un excelente día y preguntarte cómo sientes tu set hoy. ¿Sientes todo ligero, cómodo y libre de molestias? Recuerda cepillarlas únicamente en seco y evitar el contacto directo con agua caliente o limpiadores oleosos estas primeras 24 horas. ¡Tu satisfacción es primordial para mí! Disfruta mucho tu nueva mirada impecable. 🌸✨"
                  },
                  {
                    id: "sc-5",
                    title: "🛑 Controlador de Cancelación Tardía de Último Minuto (Blindaje Financiero)",
                    desc: "Estricto pero educado para proponer re-agendar de inmediato reteniendo el depósito de garantía.",
                    phrase: "¡Comprendo completamente la situación, [Nombre]! 😊 Los imprevistos ocurren y no te preocupes. Como reservamos y bloqueamos la cabina exclusivamente para tu servicio hoy, mantendremos tu seña y depósito de reserva 100% vigentes si re-agendamos de inmediato para la siguiente fecha disponible. ¿Te parece bien mover tu cita para mañana a la misma hora o el sábado a primera hora? Confírmame para dejártelo asegurado. ✨"
                  },
                  {
                    id: "sc-6",
                    title: "💬 Gestión ante disconformidad o reclamo técnico",
                    desc: "Para desactivar tensiones con empatía clínica garantizándole solución inmediata y gratuita.",
                    phrase: "¡Hola de nuevo [Nombre]! Lamento sinceramente escuchar cualquier disconformidad con respecto a la retención o comodidad de tu set. Tu salud y felicidad con el servicio son lo primero en mi marca. Te propongo que vengas hoy o mañana sin coste alguno para hacer una revisión detallada de sellado técnico bajo lupa y ajustarlo hasta que estés contenta en un 100%. ¿Qué hora te acomoda más para darte prioridad de camilla? 💖"
                  }
                ].map((script) => {
                  const isCopied = copiedText === script.id;
                  
                  return (
                    <div key={script.id} className="bg-zinc-50 border border-zinc-150 rounded-2xl p-4.5 space-y-3">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-zinc-200 pb-2">
                        <div>
                          <h4 className="font-bold text-xs sm:text-sm text-zinc-900 leading-normal">{script.title}</h4>
                          <p className="text-[10px] text-zinc-500 mt-0.5">{script.desc}</p>
                        </div>
                        
                        <button
                          onClick={() => handleCopy(script.phrase, script.id)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 ${
                            isCopied 
                              ? 'bg-emerald-600 text-white' 
                              : 'bg-white text-zinc-700 border border-zinc-200 hover:bg-zinc-50'
                          }`}
                        >
                          {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5 text-amber-500" />}
                          <span>{isCopied ? "¡Copiado!" : "Copiar Script"}</span>
                        </button>
                      </div>

                      <div className="bg-white rounded-xl p-3.5 border border-zinc-100 text-xs italic text-zinc-650 leading-relaxed whitespace-pre-line text-left shadow-2xs">
                        {script.phrase}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ==================== 06 CALENDARIO 30 DIAS ==================== */}
          {activeSubTab === '06' && (
            <div className="space-y-8 text-left font-sans">
              
              {/* Header Título */}
              <div className="border-b border-zinc-100 pb-3 flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
                <div>
                  <span className="text-[10px] uppercase tracking-widest font-black text-[#e05a76]">Módulo 05</span>
                  <h3 className="text-2xl font-serif text-zinc-900 font-bold">Calendario de Retención - 30 Días</h3>
                  <p className="text-zinc-500 text-xs mt-1">Estrategias ejecutables día a día para rellenar tu agenda y fidelizar a tu clientela.</p>
                </div>
                
                <button
                  onClick={() => {
                    if (window.confirm("¿Segura que deseas reiniciar tu progreso del calendario de 30 días?")) {
                      setCompletedDaysChecklist({});
                    }
                  }}
                  className="px-3 py-1.5 rounded-xl border border-zinc-200 hover:bg-zinc-50 text-zinc-500 font-bold text-[11px] hover:text-[#e05a76] transition-all flex items-center gap-1"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Reiniciar Progreso
                </button>
              </div>

              {/* DÍA 30 - TU META CARD */}
              <div className="bg-gradient-to-br from-[#fffbfc] to-[#fff6f8] border border-[#ffd4db] rounded-3xl p-6 shadow-xs relative overflow-hidden">
                <div className="absolute right-0 top-0 translate-x-3 -translate-y-3 w-32 h-32 bg-pink-100/30 rounded-full blur-2xl" />
                
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[#e05a76]/10 text-[#e05a76] rounded-2xl shrink-0">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-black tracking-widest text-[#e05a76] uppercase font-mono">DÍA 30 - TU META</span>
                    <h4 className="text-xl sm:text-2xl font-serif font-black text-zinc-950 leading-tight">
                      6 de cada 8 clientas <span className="italic text-[#e05a76]">ya tienen hora para volver.</span>
                    </h4>
                    <p className="text-zinc-600 text-xs sm:text-sm leading-relaxed max-w-2xl">
                      Eso es 75% de retención. Y créeme, eso lo cambia todo. Cariño + sistema, día por día.
                    </p>
                  </div>
                </div>

                {/* 4 Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-6 pt-5 border-t border-pink-100/60 font-sans">
                  {[
                    { val: "8", label: "Nuevas" },
                    { val: "6", label: "Vuelven" },
                    { val: "4", label: "Combos" },
                    { val: "75%", label: "Retención" }
                  ].map((stat, idx) => (
                    <div key={idx} className="bg-white border border-[#ffd4db]/45 rounded-2xl p-4 text-center shadow-3xs">
                      <div className="text-2xl sm:text-3xl font-black text-zinc-950 font-serif">{stat.val}</div>
                      <div className="text-[9px] uppercase tracking-wider text-[#e05a76] font-bold mt-0.5">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Barra de Filtros de Semanas */}
              <div className="flex flex-wrap gap-1.5 p-1 bg-zinc-100/80 rounded-2xl text-xs font-bold">
                {[
                  { id: 'all', label: 'Ver Todo' },
                  { id: 'sem1', label: 'Semana 1 · No la dejes ir 🎯' },
                  { id: 'sem2', label: 'Semana 2 · Las cuidas 💖' },
                  { id: 'sem3', label: 'Semana 3 · Ticket Alto 📈' },
                  { id: 'sem4', label: 'Semana 4 · No ruegues 👑' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveWeekFilter(tab.id as any)}
                    className={`px-4 py-2.5 rounded-xl transition-all grow text-center md:grow-0 ${
                      activeWeekFilter === tab.id 
                        ? 'bg-[#1e1313] text-white shadow-3xs' 
                        : 'text-zinc-600 hover:text-zinc-900 hover:bg-white/50'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Contenedor de Semanas */}
              <div className="space-y-12">
                {weeksData
                  .filter(week => activeWeekFilter === 'all' || week.id === activeWeekFilter)
                  .map((week) => (
                    <div key={week.id} className="space-y-6">
                      
                      {/* Cabecera de Semana */}
                      <div className="bg-[#fffcfc] border border-[#ffd4db]/30 rounded-3xl p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-3xs">
                        <div className="space-y-1">
                          <span className="text-[9px] font-mono font-black tracking-widest bg-[#e05a76]/10 text-[#e05a76] px-2.5 py-1 rounded-md uppercase">
                            {week.num}
                          </span>
                          <h4 className="text-lg font-serif font-black text-[#2e1c1f] mt-1.5">{week.title}</h4>
                          <div className="flex items-center gap-1.5 text-zinc-500 text-xs">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#e05a76]" />
                            <span>{week.meta}</span>
                          </div>
                        </div>
                        
                        <div className="bg-pink-50/50 border border-pink-100 px-4 py-2 rounded-xl text-center md:text-right shrink-0">
                          <span className="text-[9px] uppercase tracking-wider text-[#e05a76] font-bold block">Progreso Semana</span>
                          <span className="text-xs font-mono font-black text-zinc-900">
                            {week.days.filter(d => completedDaysChecklist[`${week.id}-${d.day}`]).length} de {week.days.length} listos
                          </span>
                        </div>
                      </div>

                      {/* Lista de Días */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {week.days.map((dayItem) => {
                          const actionCheckKey = `${week.id}-${dayItem.day}`;
                          const isDayDone = !!completedDaysChecklist[actionCheckKey];
                          const hasCopier = !!dayItem.copyText;
                          const isCopied = copiedText === actionCheckKey;

                          return (
                            <div 
                              key={dayItem.day} 
                              className={`rounded-3xl border p-5 flex flex-col justify-between transition-all space-y-4 relative overflow-hidden ${
                                isDayDone 
                                  ? 'bg-zinc-50/50 border-zinc-200 opacity-85' 
                                  : 'bg-white border-zinc-150 shadow-3xs hover:border-[#ffd4db]'
                              }`}
                            >
                              <div className="space-y-3.5">
                                <div className="flex justify-between items-center pb-2.5 border-b border-zinc-100">
                                  <div className="flex items-center gap-2">
                                    <button 
                                      onClick={() => toggleDayCheckItem(actionCheckKey)}
                                      className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all cursor-pointer ${
                                        isDayDone 
                                          ? 'bg-[#e05a76] border-[#e05a76] text-white' 
                                          : 'border-zinc-300 hover:border-[#e05a76]/60 bg-white'
                                      }`}
                                    >
                                      {isDayDone && <Check className="w-4 h-4 stroke-[3px]" />}
                                    </button>
                                    <span className="font-mono text-[11px] font-black text-[#e05a76]">
                                      {dayItem.day}
                                    </span>
                                  </div>

                                  {hasCopier && (
                                    <button
                                      onClick={() => handleCopy(dayItem.copyText || '', actionCheckKey)}
                                      className={`py-1 px-2.5 rounded-lg text-[10px] font-bold transition-all flex items-center gap-1 shrink-0 ${
                                        isCopied ? "bg-emerald-600 text-white" : "bg-zinc-800 hover:bg-black text-[#ffebed]"
                                      }`}
                                    >
                                      {isCopied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3 text-amber-400" />}
                                      <span>{isCopied ? "Copiado" : "Copiar Script"}</span>
                                    </button>
                                  )}
                                </div>

                                <div className="space-y-1">
                                  <h5 className="font-bold text-sm text-zinc-950 font-sans tracking-tight">
                                    {dayItem.title}
                                  </h5>
                                  
                                  {/* Items Checklist checkboxes */}
                                  <ul className="space-y-2 mt-3">
                                    {dayItem.items.map((item, idx) => {
                                      const itemKey = `${week.id}-${dayItem.day}-item-${idx}`;
                                      const isItemDone = !!completedDaysChecklist[itemKey];

                                      return (
                                        <li 
                                          key={idx}
                                          onClick={() => toggleDayCheckItem(itemKey)}
                                          className="flex items-start gap-2 text-[11px] sm:text-xs text-zinc-700 leading-relaxed cursor-pointer select-none group"
                                        >
                                          <div className={`mt-0.5 w-3.5 h-3.5 rounded border flex items-center justify-center transition-all shrink-0 ${
                                            isItemDone 
                                              ? 'bg-zinc-400 border-zinc-400 text-white' 
                                              : 'border-zinc-300 group-hover:border-zinc-400 bg-white'
                                          }`}>
                                            {isItemDone && <Check className="w-2.5 h-2.5 stroke-[2.5px]" />}
                                          </div>
                                          <span className={isItemDone ? 'line-through text-zinc-400' : ''}>
                                            {item}
                                          </span>
                                        </li>
                                      );
                                    })}
                                  </ul>
                                </div>
                              </div>

                              {/* Footer Tip */}
                              {dayItem.footer && (
                                <div className="bg-amber-50/55 border border-amber-100/50 rounded-2xl p-3 text-[10px] sm:text-[11px] text-amber-900 leading-relaxed font-sans font-medium">
                                  <span>🔸 </span>
                                  <span className="italic">{dayItem.footer}</span>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {/* Quote de semana */}
                      <div className="bg-zinc-50 border border-zinc-150 rounded-3xl p-5 text-center mt-3 shadow-2xs">
                        <p className="text-zinc-650 text-xs sm:text-sm font-serif italic max-w-2xl mx-auto leading-relaxed">
                          "{week.quote}"
                        </p>
                      </div>

                    </div>
                  ))}
              </div>

              {/* Black / Charcoal Footer Box matching bottom of the image perfectly! */}
              <div className="bg-[#1e1313] border border-zinc-800 rounded-3xl p-6 sm:p-8 text-center text-white space-y-4 shadow-md font-sans">
                <span className="text-[10px] font-black uppercase text-zinc-500 tracking-widest block font-mono">SISTEMA LASHISTA PRO</span>
                <h4 className="text-xl sm:text-2xl font-serif text-[#ffd4db] font-bold">No es magia. Es cariño + sistema.</h4>
                <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed max-w-3xl mx-auto">
                  El 80% lee esto y no hace el día 1. El 20% hace el día 1 y el día 30 respira tranquila. Empieza hoy: el día 1 son sólo 15 minutos. El día 30 te tomas algo rico celebrando.
                </p>
                <div className="pt-2 border-t border-zinc-800 text-[10px] sm:text-xs text-zinc-400 font-mono">
                  Con cariño, una lashista que ya pasó por ahí · <span className="text-pink-300">@salonbellezapro</span>
                </div>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
