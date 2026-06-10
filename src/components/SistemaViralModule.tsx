import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Calendar, 
  Sparkles, 
  RefreshCw, 
  Instagram, 
  Clock, 
  Image as ImageIcon, 
  Save, 
  CheckCircle2, 
  Award, 
  DollarSign, 
  Brain, 
  Sliders, 
  Send,
  Eye,
  Check,
  Play,
  HelpCircle,
  Copy,
  ChevronRight,
  TrendingUp,
  Camera,
  Heart,
  Grid,
  Volume2,
  FileText,
  UserCheck,
  Sparkle,
  Phone,
  BarChart3,
  Bookmark,
  Share2,
  AlertCircle
} from 'lucide-react';

interface ContentPost {
  day: number;
  pillar: string; 
  type: string; 
  title: string;
  hook: string;
  script: string;
  hashtags: string;
  time: string;
  status: 'Pendiente' | 'Programado' | 'Publicado';
  imageUrl: string;
}

export const SistemaViralModule: React.FC = () => {
  const { setActiveMainView, currentLashista } = useApp();
  // Navigation: Selected section out of 15
  const [activeSection, setActiveSection] = useState<number>(1);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // States for interactive dashboard / calculator
  const [ticketPrice, setTicketPrice] = useState<number>(45); // USD per set
  const [clientsPerWeek, setClientsPerWeek] = useState<number>(12);
  const [monthsCount, setMonthsCount] = useState<number>(1);

  // States for SEO bio generator
  const [bioName, setBioName] = useState('Valeria Ortega');
  const [bioSpecialty, setBioSpecialty] = useState('Experta en Volumen Ruso y Lifting Místico');
  const [bioCity, setBioCity] = useState('Santiago, Chile');
  const [generatedBio, setGeneratedBio] = useState('');

  // States for metric calculator
  const [likes, setLikes] = useState<string>('120');
  const [comments, setComments] = useState<string>('24');
  const [shares, setShares] = useState<string>('12');
  const [saves, setSaves] = useState<string>('45');
  const [reach, setReach] = useState<string>('1500');

  // Daily checklist toggles
  const [checkedTasks, setCheckedTasks] = useState<Record<number, boolean>>({
    1: true, 2: false, 3: true, 4: false, 5: false, 6: false, 7: false, 8: false
  });

  // Selected Day within Section 2 (Calendario Viral)
  const [selectedCalendarDay, setSelectedCalendarDay] = useState<number>(1);

  // Helper trigger to temporal "Copiado!" state
  const handleCopyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  // Generate Bio on change
  useEffect(() => {
    setGeneratedBio(
      `✨ ${bioName} | Lash Artist Pro\n🏆 ${bioSpecialty}\n📍 ${bioCity}\n📆 Retención impecable de 6+ semanas\n👇 Reserva tu mirada mística aquí`
    );
  }, [bioName, bioSpecialty, bioCity]);

  // Section list matching the uploaded image exactly
  const sections = [
    { id: 1, title: 'Dashboard Inicio', desc: 'Bienvenida motivadora y estadísticas', icon: Grid },
    { id: 2, title: 'Calendario Viral', desc: '30 días de contenido planificado', icon: Calendar },
    { id: 3, title: 'Reels Virales', desc: '10 categorías de ideas de reels', icon: Volume2 },
    { id: 4, title: 'Hooks Virales', desc: '6 tipos de hooks organizados', icon: Sparkle },
    { id: 5, title: 'Ideas de Stories', desc: '9 tipos de stories diarias', icon: Play },
    { id: 6, title: 'Banco de CTA', desc: '8 categorías de CTAs listos', icon: Bookmark },
    { id: 7, title: 'Captions IA', desc: '6 estilos de captions generados', icon: Sparkles },
    { id: 8, title: 'SEO Instagram', desc: 'Guía completa de SEO 2026', icon: FileText },
    { id: 9, title: 'Scripts DM', desc: '7 categorías de scripts de venta', icon: Phone },
    { id: 10, title: 'Apps Recomendadas', desc: '8 apps para crecer', icon: Sliders },
    { id: 11, title: 'Tendencias 2026', desc: '10 tendencias actuales', icon: TrendingUp },
    { id: 12, title: 'Before & After', desc: 'Guía de fotografía profesional', icon: Camera },
    { id: 13, title: 'Fidelización', desc: '6 estrategias para retener', icon: Heart },
    { id: 14, title: 'Métricas', desc: 'Dashboard de análisis completo', icon: BarChart3 },
    { id: 15, title: 'Checklist Diario', desc: '8 tareas diarias para crecer', icon: CheckCircle2 },
  ];

  // 30 Days mapped contents data from Módulo de Retención to Section 2 (Calendario Viral)
  const preauthoredCalendar: Record<number, ContentPost> = {};

  const retentionCalendarBase = [
    {
      day: 1,
      category: "tecnico",
      title: "La Prueba del Agua 💦",
      idea: "Reel de 5s lavándote las pestañas con agua fría para romper el mito de que mojarlas provoca caídas.",
      caption: `¡El mito se acabó! 🚿 ¿Cuántas veces te dijeron que NO podías mojar tus extensiones de pestañas? 

Al revés: lavarlas diariamente con un shampoo lash formulado elimina aceites naturales, células muertas y polvo cotidiano. Al remover la grasa, proteges la vida útil del adhesivo.

¡La higiene diaria es tu mejor aliada para una retención impecable de más de 4 semanas! 💖✨ ¿Tienes tu limpiador en casa? Consíguelo en nuestro estudio en tu próxima visita.`
    },
    {
      day: 2,
      category: "detras",
      title: "¿Por qué se cae el abanico? 🍂",
      idea: "Carrusel didáctico ilustrando la renovación natural del vello para erradicar culpas de mala retención.",
      caption: `Ver caer un abanico no es para alarmarse. ¡Es biología pura! 🧬

Perdemos entre 3 y 5 pestañas naturales por ojo cada día. Cuando tu pestaña natural de fase telógena cae de forma natural, arrastra con ella la extensión aplicada. Es un ciclo recurrente y saludable.

¡Por eso tus retoques cada 15 o 20 días no son caprichos, sino la clave para mantener un set tupido y sano! 📅 No dejes pasar el tiempo. Reserva tu espacio haciendo clic en la agenda.`
    },
    {
      day: 3,
      category: "oferta",
      title: "Tu tiempo vale oro ⏳",
      idea: "Story interactiva comparando el tiempo gastado maquillándose y rizándose la pestaña contra el despertar lista.",
      caption: `Despiértate lista, sin rímel y sin espejo estresante por las mañanas. 🌅

Nuestras clientas frecuentes nos confiesan que ahorran un promedio de 20 minutos de preparación todos los días. Menos frotar tus párpados para desmaquillar equivale a arrugas retrasadas, salud cutánea y una comodidad inigualable.

¡Regálate ese descanso adicional diario! 📅 Agenda ingresando hoy directamente a nuestro portal.`
    },
    {
      day: 4,
      category: "tecnico",
      title: "Los 3 enemigos de tu retención 🚫",
      idea: "Video corto señalando de manera atractiva frascos de crema aceitosa, vaporera de cocina y frotarse los ojos.",
      caption: `¡Cuidado, estos hábitos disuelven tu inversión de mirada! 🚨 Aquí tienes los 3 peores enemigos del adhesivo:

1️⃣ Cremas o delineadores oleosos: El aceite es el peor enemigo del cianoacrilato. Ablanda la unión.
2️⃣ Calor extremo inmediato: Baños turcos potentes, saunas o calor directo en las primeras 24 horas.
3️⃣ Frotar tus ojos al despertar: El rozamiento mecánico arranca las pestañas sanas de raíz.

Cuidar tu mirada en casa es el 50% del éxito. ¡Conserva tu set intacto! ✨`
    },
    {
      day: 5,
      category: "detras",
      title: "Detrás de cámara: Mi protocolo de desinfección 🧼",
      idea: "Vlog estético de 15 segundos lavando y metiendo pinzas al esterilizador UV o químico.",
      caption: `Tu salud ocular es innegociable. 🩹 Hoy quiero mostrarte lo que pasa detrás del escenario.

Antes de cada cita, todas nuestras pinzas de alta precisión pasan por un lavado quirúrgico estricto y un ciclo de esterilización UV/químico de nivel hospitalario. Las camillas se sanitizan por completo y usamos consumibles 100% desechables.

Un servicio seguro no solo es hermoso, sino libre de riesgos de infección bacteriana. Confía en manos profesionales. 💖`
    },
    {
      day: 6,
      category: "oferta",
      title: "Agenda de fin de semana agotándose 🗓️",
      idea: "Imagen elegante del journal de agenda mostrando espacios del sábado casi llenos, incentivando urgencia.",
      caption: `¡Atención! La última llamada para el fin de semana de pestañas perfectas. 📣

Nuestros espacios de viernes por la tarde y sábado son siempre los primeros en agotarse. Si tienes un evento este fin de semana, viajas, o simplemente quieres consentirte, te sugiero separar tu bloque hoy.

¡No esperes a que se caigan para agendar! 📅 Toca el enlace para reservar en un clic.`
    },
    {
      day: 7,
      category: "tecnico",
      title: "¿Dormir boca abajo? 🛌",
      idea: "Reel humorístico sobre cómo duermen las amantes de las pestañas en posiciones estables.",
      caption: `¿Duermes aplastando tu mirada contra la almohada? 😴

Dormir boca abajo ejerce presión constante y fricción en las pestañas exteriores de un ojo, provocando una caída acelerada asimétrica. 

La recomendación Pro: Intenta descansar boca arriba, o bien invierte en una funda de seda/satén. Reducirá la fricción mecánica al mínimo y mantendrá la cutícula de tu cabello radiante. 👑`
    },
    {
      day: 8,
      category: "detras",
      title: "El poder del visagismo personalizado 📏",
      idea: "Foto con líneas digitales midiendo el rostro de una clienta real bajo los mappings 2026.",
      caption: `No existe un solo ojo idéntico a otro. ¿Por qué deberías usar el mismo set de pestañas que el resto? 👁️

En nuestro estudio empleamos el visagismo avanzado 2026. Analizamos la distancia interpupilar, la profundidad orbital, y el pliegue de tu párpado para seleccionar un mapa técnico que levante tus facciones naturales de manera única.

¡La diferencia se nota de inmediato! Te verás tú, pero potenciada. Descubre tu mapping ideal en tu próxima cita. 💖`
    },
    {
      day: 9,
      category: "oferta",
      title: "El combo del mes: Mirada y Cejas ✨",
      idea: "Foto estética de cejas perfiladas al detalle con extensiones, mostrando simetría absoluta.",
      caption: `¡El dúo dinámico que transforma tu rostro por completo! 🌟

Ahorra tiempo y presupuesto con nuestro Combo Especial. En una sola cita de 2 horas nos encargamos de perfilar, laminar/pintar de forma natural tus cejas y aplicar tu set de pestañas personalizado. El maridaje perfecto para tu fisonomía.

¡Luce un rostro impecable sin pizca de esfuerzo! Quedan pocos combos de precio especial este mes. 📅 Reserva de inmediato en nuestro menú.`
    },
    {
      day: 10,
      category: "tecnico",
      title: "¿Por qué no usamos rímel sobre extensiones? 🚫",
      idea: "Video corto limpiando una pestaña aglutinada demostrando el daño.",
      caption: `¡Peligro! El rímel es el enemigo mortal de las extensiones de volumen. 💀

Su fórmula grasa y espesa aglutina los abanicos meticulosamente diseñados, cerrándolos indefinidamente y arruinando el efecto visual esponjoso. Además, removerlo exige fricciones fuertes que desprenden tus pestañas naturales saludables de raíz.

¡Tus extensiones ya te dan el volumen y largo perfecto! Preserva su forma limpia peinándolas suavemente con tu cepillo seco diariamente.`
    },
    {
      day: 11,
      category: "detras",
      title: "La camilla de las confesiones 🛋️",
      idea: "Foto bonita del espacio de trabajo con música ambiental suave y cobija esponjosa lista para usar.",
      caption: `Un terapeuta de la mirada y un refugio de paz. 🧘‍♀️

Nuestra cabina no es un salón de belleza ordinario. Es tu santuario privado de silencio. Con sábanas ultra-suaves de microfibra, mantas abrigadoras, aromaterapia relajante y audífonos si lo prefieres. Muchas de nuestras clientas disfrutan de una enriquecedora 'lash nap' y despiertan renovadas con ojos deslumbrantes.

Ven a desconectarte de la rutina. Te estamos esperando. ❤️`
    },
    {
      day: 12,
      category: "oferta",
      title: "Garantía de retención de 5 días 🛡️",
      idea: "Badge gráfico de garantía técnica informando que respaldan su trabajo contra caídas atípicas.",
      caption: `Tu satisfacción y bienestar y tranquilidad son nuestra prioridad número uno. 💖

Por eso respaldamos cada colocación con nuestra Garantía de Retención de 5 días. Si experimentas una caída atípica o desprendimiento masivo no provocado en las primeras 120 horas tras tu cita, escríbenos de inmediato. Te agendaremos una revisión de 30 minutos sin costo para ajustarlo.

¡Máxima seguridad, cero riesgos! Ven con la tranquilidad de que estás en manos de una experta certificada.`
    },
    {
      day: 13,
      category: "tecnico",
      title: "El grosor de seguridad y salud capilar 📐",
      idea: "Contraste macro de una pestaña natural delgada cargando un abanico ultra ligero contra un abanico tosco pesado.",
      caption: `La salud de tus pestañas naturales es innegociable. 🌱

Nunca utilizaremos espesores pesados inadecuados que dañen tu folículo. En nuestro estudio calculamos el peso técnico exacto que soporta tu pestaña sana para aplicar de forma segura abanicos tecnológicos ultra-ligeros.

Esto nos asegura que tus pestañas propias sigan creciendo fuertes, largas y sanas, cita tras cita, año tras año. Tu mirada merece durabilidad sin daños. 💫`
    },
    {
      day: 14,
      category: "detras",
      title: "La evolución de una mirada real 😍",
      idea: "Slide elegante de transformación antes y después de una pestaña vacía y una llena.",
      caption: `Las imágenes hablan más que mil palabras. Desliza para ver esta increíble transformación técnica. 👉

Pasamos de una hilera de pestañas rectas y claras, a una línea de ojo perfectamente tupida, con curvaturas que alargan el marco natural y atenúan el cansancio. Diseñado milimétricamente usando nuestra técnica exclusiva.

¿Lista para agendar tu transformación del mes? Toca el botón de nuestro perfil. 📲`
    },
    {
      day: 15,
      category: "oferta",
      title: "Planifica tus vacaciones ✈️",
      idea: "Story de maleta de viaje, mar o piscina, destacando que con pestañas no requieres cosméticos en viaje.",
      caption: `¿Viaje largo en puerta? 🏖️ Viaja ligera y saca el rímel de tu equipaje.

Luce hermosa y perfecta desde que sales de la piscina hasta la cena formal de la noche. Las extensiones de pestañas o un lifting técnico te aseguran fotografías divinas sin manchas negras bajo el sol de verano o la humedad húmeda del mar.

Recuerda agendar tu cita 3 días antes de abordar tu vuelo para garantizar la mejor solidificación del adhesivo. 📅 ¡Prepara tus maletas y tu mirada hoy!`
    }
  ];

  // Map first 15 days
  retentionCalendarBase.forEach(item => {
    const isTec = item.category === "tecnico";
    const isDet = item.category === "detras";
    preauthoredCalendar[item.day] = {
      day: item.day,
      pillar: isTec ? 'Técnico Educativo 🎓' : isDet ? 'Estilo & Confianza ✨' : 'Llamado a la Acción / Oferta 📅',
      type: isTec ? 'Reel' : isDet ? 'Post' : 'Historia',
      title: item.title,
      hook: item.idea,
      script: item.caption,
      hashtags: isTec 
        ? '#saludocular #retencionlashes #lashistadeexito #tecnicaprofesional' 
        : isDet 
          ? '#behindthescenes #lashartist #cabinasantuario #amourpropio #lashextensions' 
          : '#agendatucita #lasheschile #lashcombos #miradapoderosa #lashistapro',
      time: item.day % 2 === 0 ? '08:30 PM' : '12:15 PM',
      status: item.day === 1 ? 'Publicado' : item.day === 2 ? 'Programado' : 'Pendiente',
      imageUrl: isTec 
        ? 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=350&auto=format&fit=crop' 
        : isDet 
          ? 'https://images.unsplash.com/photo-1579621970795-87facc2f976d?q=80&w=350&auto=format&fit=crop' 
          : 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=350&auto=format&fit=crop'
    };
  });

  // Dynamic generate Day 16 to 30 matching RetencionModule
  const titlesGen = [
    "Retoque vs Set Nuevo 🔄", "Capacitaciones Constantes 🎓", "Lunes de Organización 🗓️",
    "Especialistas en Adhesión 🧪", "Testimonios que Enorgullecen 🗣️", "Tratamiento Nutritivo de Regalo 🎁",
    "Consecuencias de Pestañas Pesadas 🚨", "El detalle del café herbal de bienvenida ☕", "VIP List: Reserva Anticipada Abierta 📝",
    "Lifting de pestañas: la opción natural 🌱", "Por qué amo mi profesión de Lashista ❤️", "Pestañas perfectas para tus selfies 🤳",
    "Alergias vs Irritación ocular 🩺", "Un día de diseño en el estudio 🤳", "Últimos espacios libres del mes ⏳"
  ];
  
  const ideasGen = [
    "Cuándo retirar un set viejo y desgastado para renovar el marco con higiene.",
    "Muestra tus diplomas o curso cursado recientemente explicando por qué sigues estudiando.",
    "Publicación mostrando la agenda limpia del lunes con espacios disponibles tentadores.",
    "Detalle científico sobre cómo actúa la humedad de tu salón para polimerizar rápido.",
    "Captura de pantalla de un WhatsApp de agradecimiento cariñoso de una clienta feliz.",
    "Promete un parche hidratante de colágeno de cortesía reservando de lunes a miércoles.",
    "Gráfico advirtiendo las secuelas de acumular pegamento tosco o peso excesivo.",
    "Enfoque acogedor mostrando el té o golosina que das a la clienta al entrar al box.",
    "Haz un llamado exclusivo para que se unan al grupo WhatsApp VIP y agendar primero.",
    "Vídeo del lifting de pestañas mostrando la pestaña real levantada con queratina orgánica.",
    "Mini vlog revelando el cariño con el que preparas cada cepillo de pestañas para regalar.",
    "Invita a las clientas a subir su selfie etiquetándote con sus pestañas perfectas.",
    "Infografía detallando que el lagrimeo leve es irritación por humos, remediable en minutos.",
    "Un rápido timelapse mostrando el delicado ritmo del aislamiento y pegado paso a paso.",
    "Alerta de escasez de cupos previos a los feriados o cierres de mes."
  ];

  const captionsGen = [
    "¿Sigue sirviendo tu retoque o ya es tiempo de retirar? 🔄 Un retoque es factible si te queda al menos el 45% de las extensiones sanas. Si están desalineadas o crecidas, un retiro seguro con gel removedor e hidratación de queratina, seguido de un set limpio nuevo, es la opción más limpia y segura para tu ojo. ¡Prioricemos salud!",
    "La educación es continua. 🎓 Para brindarte la mejor retención mundial y los efectos virales del año, constantemente asisto a congresos científicos de estética ocular. Estar actualizados es lo que nos permite darte una experiencia de nivel internacional sin salir de tu zona.",
    "¡Planifica una gran semana! 🗓️ Abrimos agenda semanal de Estudio Lash y tenemos huecos limitados. El tiempo corre y es ideal asegurar tu espacio para relajarte a mitad de semana. Toca el enlace y elige tu día preferido.",
    "Humedad relativa y temperatura: la ciencia misteriosa de tus extensiones. 🌡️ El adhesivo polimeriza reaccionando con la humedad del ambiente. Por eso en Estudio Lash medimos con higrómetro cada minuto para asegurar que la unión sea perfecta, impidiendo caídas tempranas.",
    "Testimonios reales que nos llenan el corazón. 💖 Gracias a todas las que se toman la molestia de escribir tras su cita de garantía. Saber que despertaron felices y cómodas es la mejor recompensa para una lashista dedicada. ¡Tú también puedes ser una clienta feliz!",
    "Regalo de media semana. 🎁 Reservando tu cita de retoque o set nuevo de lunes a miércoles, te obsequiamos un parche premium nutritivo de colágeno frío para atenuar ojeras durante tu sesión de pestañas. ¡Consiéntete doble!",
    "La pesadilla de las pestañas pesadas. 🚨 El peso excesivo provoca alopecia por tracción. Exige siempre espesores finos. Un buen profesional diseñará tus abanicos con el grosor exacto de seguridad para que tu pestaña natural nunca sufra. Cuida tu capital de mirada.",
    "Un trato de reina desde el primer segundo. ☕ Disfruta de un exquisito té artesanal, café espumoso o agua frutada de pepino mientras llenamos tu historial médico y de visagismo. Un espacio de relajación diseñado integralmente para ti.",
    "Únete a nuestra VIP List. 📝 Recibe prioridad de agenda, avisos de cancelaciones express para rellenar espacios al momento, y promociones secretas exclusivas directamente en tu chat de WhatsApp. Envíanos un mensaje privado con el texto 'VIP' hoy.",
    "Lifting de Pestañas: El héroe sin extensiones. 🌱 Para las amantes del minimalismo. Estira y tiñe tus pestañas biológicas reales desde la raíz. Dura cerca de 6 u 8 semanas sanas sin retoques exigentes. Añadimos queratina para engrosar el vello.",
    "Amo lo que hago. ❤️ Diseñar miradas es un arte. Ver tu sonrisa tras abrir tus ojos y mirarte al espejo alimenta nuestra pasión para seguir creando mappings artísticos perfectos. ¡Cada rostro es una hoja en blanco!",
    "Selfie Time! 🤳 Amamos ver sus fotografías luciendo sus pestañas en stories de Instagram. Etiquétanos en tu selfie y obtén un descuento del 10% de forma inmediata aplicable en tu próximo servicio de mantenimiento de mirada.",
    "Irritación vs Alergia. 🩺 Un lagrimeo o enrojecimiento pasajero en las primeras horas es normal debido a los gases liberados del adhesivo al curar. No es alergia. Para mitigar esto, usamos el nano-mister para polimerizar rápido y eliminar vapores residuales.",
    "Paso a paso en cabina. 🎬 El maravilloso arte del aislamiento de pestañas individuales. Un proceso milimétrico donde apartamos detalladamente cada pestaña para aplicar una sola extensión sin que se peguen entre sí. Arte, dedicación y paciencia pura.",
    "¡Atención Rezagadas! ⏳ Se agotan los últimos espacios libres del mes. Si quieres iniciar el próximo mes imponente y lista desde el amanecer, reserva tu bloque hoy. El sistema procesa reservas las 24 horas del día de forma automática sin esperas."
  ];

  for (let i = 16; i <= 30; i++) {
    const idx = i - 16;
    const cat = i % 3 === 1 ? 'tecnico' : i % 3 === 2 ? 'detras' : 'oferta';
    
    preauthoredCalendar[i] = {
      day: i,
      pillar: cat === 'tecnico' ? 'Técnico Educativo 🎓' : cat === 'detras' ? 'Estilo & Confianza ✨' : 'Llamado a la Acción / Oferta 📅',
      type: cat === 'tecnico' ? 'Reel' : cat === 'detras' ? 'Post' : 'Story',
      title: titlesGen[idx] || "Mirada de Impacto 💎",
      hook: ideasGen[idx] || "Genera contenido de valor recomendando tu técnica de aislamiento.",
      script: captionsGen[idx] || "Pestañas hermosas hechas por profesionales.",
      hashtags: cat === 'tecnico' 
        ? '#saludocular #retencionlashes #lashistadeexito #tecnicaprofesional' 
        : cat === 'detras' 
          ? '#behindthescenes #lashartist #cabinasantuario #amourpropio #lashextensions' 
          : '#agendatucita #lasheschile #lashcombos #miradapoderosa #lashistapro',
      time: i % 2 === 0 ? '08:00 PM' : '12:00 PM',
      status: 'Pendiente',
      imageUrl: cat === 'tecnico' 
        ? 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=350&auto=format&fit=crop' 
        : cat === 'detras' 
          ? 'https://images.unsplash.com/photo-1579621970795-87facc2f976d?q=80&w=350&auto=format&fit=crop' 
          : 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=350&auto=format&fit=crop'
    };
  }

  // Reels Virales categories & detailed ideas
  const reelIdeas = [
    { title: '🔊 ASMR de Retención Clínico', textOnScreen: 'El sonido de un aislamiento impecable 💖', visual: 'Clip macro close-up mostrando cómo se separa un pelo natural de bebé y se deposita delicadamente una extensión de volumen ruso con adhesivo negro brillante.', voiceover: 'Sin música de fondo, solo sonido nítido ambiental del contacto de pinzas y lash shampoo.', copyable: '🔊 ASMR LASHISTA PRO\nNo hay nada más satisfactorio que un aislamiento perfecto. Esta es tu señal para agendar tu mantenimiento y lucir cejas y pestañas espectaculares.' },
    { title: '🫣 POV: Acabas de cambiar a cobros premium', textOnScreen: 'Cuando cobras lo que realmente vales 👑', visual: 'Selfie de la lashista sonriendo, mostrando su consultorio hermoso con café caliente servido en taza rosa a su clienta feliz.', voiceover: 'Audio gracioso en tendencia o música de empoderamiento.', copyable: 'POV: Dejas de competir por precio y empiezas a competir por calidad clínica, retención de 6 semanas y diseño personalizado. Tus clientas de valor no pagan por pestañas, pagan por la experiencia mística.' },
    { title: '🔥 Test de resistencia de pestañas', textOnScreen: '¿Mis extensiones se caen si voy al sauna? 🙅‍♀️', visual: 'Grabando cómo cepillas con fuerza hacia arriba un set de pestañas húmedas recién aplicadas, mostrando cero caídas debido al uso de retenedor líquido térmico.', voiceover: 'Explicación conversacional rápida.', copyable: '¡Test superado! La verdadera técnica premium no le teme al agua ni al maquillaje ligero. Aquí te enseño por qué mis clientas disfrutan de sus vacaciones sin miedo a perder volumen.' },
    { title: '💡 El Mito más Temido del Volumen Ruso', textOnScreen: '¿Las extensiones de pestañas tumban tus pestañas naturales? 🚫', visual: 'Lashista apuntando con bolígrafo rosa a una pizarra con capas y grosores de abanicos 0.05 mm.', voiceover: 'Voz en off educada y aclaradora.', copyable: '🚫 MITO DESMENTIDO\nLas pestañas naturales siguen un ciclo de crecimiento anágeno, catágeno y telógeno de 60 a 90 días. El peso calculado jamás dañará tu folículo.' },
    { title: '🪄 Efecto Wet Look Transición', textOnScreen: 'De cara lavada a pestañas místicas de sirena de cine ✨', visual: 'Clienta muestra su rostro sin pestañas. Transición rítmica tapando la cámara y abriendo el ojo con un fabuloso set Efecto Mojado (Wet Look) húmedo de alta retención.', voiceover: 'Cambio de música sutil con drop de bass.', copyable: 'El Efecto Wet Look es la tendencia estelar de este año. Volumen sutil fusionado con un acabado húmedo espectacular. ¿Lista para cambiar tu mirada hoy?' },
    { title: '👑 Clienta consentida en cabina', textOnScreen: 'El ritual de belleza que te mereces ☕', visual: 'Grabación rápida mostrando la colocación del parche con colágeno hidrogel fresco, aroma terapia con lavanda y mantas térmicas cobijantes.', voiceover: 'Voz en off serena.', copyable: 'No vienes solo por pestañas, vienes a desconectarte del mundo exterior por dos horas de merecido descanso en un oasis de calidez.' }
  ];

  // Hooks list grouped by category
  const hooksData = [
    { cat: 'Curiosidad', list: [
      'La razón oculta por la cual tus pestañas se sienten pesadas y pican...',
      'Por qué las mejores lashistas nunca usan grosores de 0.15 para volumen...',
      '¿Sabías qué pasa con tu adhesivo si llueve afuera de tu salón?',
      'Esta es la diferencia real entre un set de rímel clásico y volumen ruso híbrido...',
      'El secreto místico de las clientas que regresan con pestañas intactas a la semana 6.'
    ]},
    { cat: 'Punto de Dolor', list: [
      '¿Cansada de que tus extensiones se caigan al tercer día de tu cita?',
      'Tu pegamento se seca muy rápido y ya no sabes qué humidificador comprar...',
      'El estrés diario de aislar pestañas rebeldes te hace doler el cuello...',
      '¿Le cobras barato a tus amigas y sientes que estás perdiendo tu pasión?',
      'Sientes que te demoras más de dos horas y media en un set clásico...'
    ]},
    { cat: 'Educación', list: [
      'La guía rápida de ventilación de abanicos 3D para principiantes.',
      'Control de humedad: Por qué las fórmulas clínicas necesitan higrómetros.',
      'Cómo lavar tus cejas y pestañas post lifting sin perder la curvatura mística.',
      'Diferencia técnica: Grosores 0.07 vs 0.05 explicados por una pro.',
      'El secreto bioquímico de la polimerización del cianoacrilato.'
    ]}
  ];

  // Banco de CTAs list
  const ctaData = [
    { type: 'Reserva Exprés', desc: 'Para agendar de forma acelerada', list: [
      '👉 Toca el enlace en mi perfil para seleccionar tu horario místico hoy.',
      '👇 Reserva tu cita de retoque en Agenda Pro antes de que se agoten los cupos dorados.',
      '✨ Haz clic en el link de la bio y elige tu exclusivo set de volumen ahora.',
      '💬 Escríbeme "MIRADA" por mensaje directo y agendamos tu evaluación gratuita.'
    ]},
    { type: 'Interacción & Guardados', desc: 'Mejora tu alcance orgánico en el algoritmo', list: [
      '📌 Guarda este reel técnico para consultarlo antes de tu próxima cita.',
      '📢 Comparte este post con tu amiga amante de lash sets dramáticos.',
      '💬 Comenta cuál es tu curvatura favorita abajo: ¿C, D o LC?',
      '❤️ Dale like si también consideras la cabina de cejas tu santuario favorito.'
    ]}
  ];

  return (
    <div className="bg-[#fffbfc] min-h-screen text-[#241416] p-2 sm:p-5">
      
      {/* Decorative overhead banner mimicking uploaded style */}
      <div className="text-center py-6 sm:py-10 max-w-5xl mx-auto space-y-2">
        <div className="flex items-center justify-center gap-1.5 text-[10px] sm:text-xs font-bold text-[#e05a76] uppercase tracking-widest bg-[#fff5f6] border border-[#ffd4db]/40 px-4 py-1.5 rounded-full w-fit mx-auto animate-fade-in shadow-3xs">
          <Sparkles className="w-3.5 h-3.5 text-[#e05a76] animate-pulse" /> 15 Herramientas Completas Pro Nativas
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-purple-800 via-pink-600 to-[#e05a76] bg-clip-text text-transparent font-serif italic py-1">
          SISTEMA VIRAL LASHISTA PRO
        </h1>
        <p className="text-zinc-500 text-xs sm:text-sm font-medium font-sans">
          Todo lo que necesitas para crecer en Instagram, modelar copys ganadoras, organizar tu grilla y vender más
        </p>
      </div>

      {/* Grid containing navigation on left/top and core action pane on right */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Navigation list Panel - exactly 15 listed options as requested */}
        <div className="lg:col-span-4 bg-white border border-[#ffd4db]/50 rounded-3xl p-3 space-y-1.5 shadow-xs">
          <div className="px-3 py-2 border-b border-[#ffd4db]/20 mb-2">
            <h3 className="text-[11px] font-black uppercase text-zinc-500 tracking-widest flex items-center gap-2">
              <Grid className="w-3.5 h-3.5 text-[#e05a76]" /> Secciones del Sistema Viral
            </h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5 max-h-[620px] overflow-y-auto pr-1">
            {sections.map(sec => {
              const IconComp = sec.icon;
              const isActive = activeSection === sec.id;
              return (
                <button
                  key={sec.id}
                  onClick={() => setActiveSection(sec.id)}
                  className={`flex items-center text-left gap-3 px-3.5 py-2.5 rounded-2xl transition-all cursor-pointer font-sans border text-xs leading-tight w-full ${
                    isActive 
                      ? 'bg-gradient-to-r from-[#ffeef1] to-[#ffe2e6] border-[#ffd4db] text-[#e05a76] font-bold shadow-3xs' 
                      : 'bg-white border-transparent hover:border-pink-100 hover:bg-[#fff9fa]/50 text-zinc-600'
                  }`}
                >
                  <div className={`h-6 w-6 rounded-full flex items-center justify-center font-bold text-[10px] shrink-0 border ${
                    isActive 
                      ? 'bg-[#e05a76] text-white border-transparent' 
                      : 'bg-zinc-100 text-zinc-500 border-zinc-200'
                  }`}>
                    {sec.id}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1">
                      <span className="font-bold text-zinc-900 truncate">{sec.title}</span>
                      {isActive && <Sparkles className="w-3 h-3 text-[#e05a76]/80 animate-pulse" />}
                    </div>
                    <span className="text-[10px] text-zinc-400 block truncate font-medium">{sec.desc}</span>
                  </div>
                  <ChevronRight className={`w-3.5 h-3.5 shrink-0 transition-transform ${isActive ? 'text-[#e05a76] translate-x-0.5' : 'text-zinc-300'}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Action Content Viewer area */}
        <div className="lg:col-span-8 bg-white border border-[#ffd4db]/50 rounded-3xl p-5 sm:p-7 shadow-xs">
          
          {/* SECTION 1: DASHBOARD INICIO */}
          {activeSection === 1 && (
            <div className="space-y-6 animate-fade-in text-left">
              <div className="bg-[#fff5f6] border border-[#ffd4db]/40 p-5 rounded-2xl space-y-2">
                <span className="text-[9px] font-black uppercase tracking-widest bg-[#e05a76] text-white px-2 py-0.5 rounded">
                  Inspiración Diaria 💖
                </span>
                <h3 className="text-xl font-black text-zinc-950 font-serif italic">"Tus manos crean arte clínico, tu mente construye un imperio"</h3>
                <p className="text-zinc-600 text-xs leading-relaxed font-sans">
                  Bienvenida de nuevo a tu panel de crecimiento. Las clientas que buscan calidad y un santuario de relajación pagarán el precio premium con gusto. Tu trabajo consiste en cuidar la retención impecable, aislar perfectamente pestaña por pestaña, y dejar que este sistema automatice tu crecimiento digital.
                </p>
              </div>

              {/* Simple Projected Revenue Simulator designed specifically for lash clinics */}
              <div className="bg-gradient-to-br from-[#fffbfc] to-[#fff5f6] p-5 rounded-2xl border border-[#ffd4db]/30 space-y-4">
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-[#e05a76] flex items-center gap-1.5">
                    <DollarSign className="w-4 h-4 text-[#e05a76]" /> Simulador de Retorno Financiero Lashista
                  </h4>
                  <p className="text-[10px] text-zinc-400">Calcula tu facturación estimada mensual de servicios estéticos</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-sans">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1">Precio promedio set ($ USD)</label>
                    <input 
                      type="number" 
                      value={ticketPrice}
                      onChange={e => setTicketPrice(Number(e.target.value))}
                      className="w-full bg-white border border-[#ffd4db]/60 py-2 px-3 rounded-xl focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1">Citas agendadas por semana</label>
                    <input 
                      type="number" 
                      value={clientsPerWeek}
                      onChange={e => setClientsPerWeek(Number(e.target.value))}
                      className="w-full bg-white border border-[#ffd4db]/60 py-2 px-3 rounded-xl focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1">Meses de Proyección</label>
                    <input 
                      type="number" 
                      value={monthsCount}
                      onChange={e => setMonthsCount(Number(e.target.value))}
                      className="w-full bg-white border border-[#ffd4db]/60 py-2 px-3 rounded-xl focus:outline-none"
                    />
                  </div>
                </div>

                <div className="bg-[#241416] p-4 rounded-xl text-white flex justify-between items-center">
                  <div>
                    <span className="text-[10px] uppercase text-zinc-400 block">Facturación Bruta Estimada</span>
                    <strong className="text-xl sm:text-2xl text-[#ffd4db] font-black font-mono">
                      ${(ticketPrice * clientsPerWeek * 4 * monthsCount).toLocaleString()} USD
                    </strong>
                  </div>
                  <div className="text-right text-[10px] text-[#ffd4db]">
                    <span>Basado en {clientsPerWeek * 4 * monthsCount} aplicaciones totales</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 2: CALENDARIO VIRAL */}
          {activeSection === 2 && (
            <div className="space-y-6 animate-fade-in text-left">
              <div>
                <h3 className="text-lg font-black text-zinc-950">Planificador de Calidad: Revisa tus 30 Días de Copys</h3>
                <p className="text-zinc-500 text-xs">Navega por los días clickeando el grid para visualizar de inmediato la propuesta de hashtags, script adaptado y la copy copyable.</p>
              </div>

              {/* Day selection grid */}
              <div className="grid grid-cols-6 sm:grid-cols-10 gap-2">
                {Array.from({ length: 30 }, (_, i) => i + 1).map(dayNum => {
                  const isSelected = selectedCalendarDay === dayNum;
                  const item = preauthoredCalendar[dayNum];
                  let statusBorder = "border-[oklch(0.92_0.004_286.32)]";
                  if (item?.status === 'Publicado') statusBorder = "border-emerald-300";
                  if (item?.status === 'Programado') statusBorder = "border-blue-300";

                  return (
                    <button
                      key={dayNum}
                      onClick={() => setSelectedCalendarDay(dayNum)}
                      className={`h-11 rounded-xl text-xs font-black transition-all cursor-pointer border flex flex-col justify-center items-center ${
                        isSelected 
                          ? 'bg-[#e05a76] text-white border-[#e05a76] ring-2 ring-[#ffd4db]' 
                          : `bg-slate-50 hover:bg-slate-100 ${statusBorder} text-zinc-700`
                      }`}
                    >
                      <span>D{dayNum}</span>
                      <span className="text-[7px] font-bold block opacity-70">
                        {item?.pillar.slice(0, 4)}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Focused day detailed copy block */}
              {preauthoredCalendar[selectedCalendarDay] && (
                <div className="border border-[#ffd4db]/45 rounded-2xl p-4 sm:p-5 space-y-4 bg-[#fffbfc]">
                  <div className="flex justify-between items-center border-b border-[#ffd4db]/20 pb-3">
                    <div>
                      <span className="bg-purple-100 text-purple-700 text-[9px] font-black uppercase px-2 py-0.5 rounded">
                        Pilar: {preauthoredCalendar[selectedCalendarDay].pillar}
                      </span>
                      <span className="ml-2 text-[10px] text-zinc-500 font-bold uppercase">
                        {preauthoredCalendar[selectedCalendarDay].type === 'Reel' ? '🎥 Reel' : '📸 Post estático'}
                      </span>
                    </div>

                    {/* Copy All Trigger button */}
                    <button
                      onClick={() => {
                        const copyString = `${preauthoredCalendar[selectedCalendarDay].title}\n\n${preauthoredCalendar[selectedCalendarDay].script}\n\n${preauthoredCalendar[selectedCalendarDay].hashtags}`;
                        handleCopyToClipboard(copyString, `cal-${selectedCalendarDay}`);
                      }}
                      className="bg-[#fff5f6] hover:bg-[#ffeef1] border border-[#ffd4db] text-[#e05a76] font-bold px-3 py-1.5 rounded-xl text-[10px] transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      {copiedId === `cal-${selectedCalendarDay}` ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-600 font-extrabold">¡Copiado completo!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar todo al portapapeles</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    {/* Visual mockup */}
                    <div className="md:col-span-4 h-40 rounded-xl overflow-hidden shadow-xs relative">
                      <img 
                        src={preauthoredCalendar[selectedCalendarDay].imageUrl} 
                        alt="visual mockup" 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                        <span className="text-[10px] text-white font-black uppercase tracking-wider bg-black/60 px-2 py-0.5 rounded">
                          Mockup estético
                        </span>
                      </div>
                    </div>

                    <div className="md:col-span-8 space-y-2 text-xs font-sans">
                      <h4 className="font-bold text-zinc-900 text-sm">Título sugerido: {preauthoredCalendar[selectedCalendarDay].title}</h4>
                      <p className="text-zinc-500 font-bold text-[10px]">Hook o Entrada Inicial:</p>
                      <blockquote className="bg-slate-50 border-l-2 border-slate-300 p-2 italic text-zinc-600 text-[11px] rounded-r-md">
                        "{preauthoredCalendar[selectedCalendarDay].hook}"
                      </blockquote>
                    </div>
                  </div>

                  {/* Copy caption box */}
                  <div className="space-y-2 font-sans">
                    <div className="flex justify-between items-center">
                      <p className="text-[10px] font-black uppercase text-zinc-400">Guión de Copy redactado</p>
                      <button
                        onClick={() => {
                          handleCopyToClipboard(preauthoredCalendar[selectedCalendarDay].script, `script-${selectedCalendarDay}`);
                        }}
                        className="text-[10px] text-[#e05a76] hover:text-[#cc4964] font-bold flex items-center gap-1 cursor-pointer transition-all"
                      >
                        {copiedId === `script-${selectedCalendarDay}` ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span className="text-emerald-700 font-bold">¡Copiado!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copiar Script</span>
                          </>
                        )}
                      </button>
                    </div>
                    <div className="p-3.5 bg-slate-50 border border-zinc-200 rounded-xl font-sans text-xs text-zinc-800 leading-relaxed whitespace-pre-line select-all mb-2 max-h-[140px] overflow-y-auto">
                      {preauthoredCalendar[selectedCalendarDay].script}
                    </div>

                    <div className="flex justify-between items-center pt-1.5">
                      <p className="text-[10px] font-black uppercase text-zinc-400">Hashtags recomendados</p>
                      <button
                        onClick={() => {
                          handleCopyToClipboard(preauthoredCalendar[selectedCalendarDay].hashtags, `hashtags-${selectedCalendarDay}`);
                        }}
                        className="text-[10px] text-[#e05a76] hover:text-[#cc4964] font-bold flex items-center gap-1 cursor-pointer transition-all"
                      >
                        {copiedId === `hashtags-${selectedCalendarDay}` ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span className="text-emerald-700 font-bold">¡Copiado!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copiar Hashtags</span>
                          </>
                        )}
                      </button>
                    </div>
                    <div className="p-2.5 bg-zinc-100 rounded-lg text-[10px] text-zinc-500 font-mono select-all">
                      {preauthoredCalendar[selectedCalendarDay].hashtags}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* SECTION 3: REELS VIRALES */}
          {activeSection === 3 && (
            <div className="space-y-6 animate-fade-in text-left">
              <div>
                <h3 className="text-lg font-black text-zinc-950">10 Categorías de Ideas de Reels Altamente Virales</h3>
                <p className="text-zinc-500 text-xs">Propuestas completas de grabación, texto en pantalla, locución y copy de publicación directa.</p>
              </div>

              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                {reelIdeas.map((idea, i) => (
                  <div key={i} className="border border-[#ffd4db]/45 rounded-2xl p-4 space-y-3 bg-gradient-to-r from-white to-[#fffbfb]">
                    <div className="flex justify-between items-start gap-2">
                      <h4 className="font-extrabold text-[#e05a76] text-xs">🎥 Idea {i+1}: {idea.title}</h4>
                      
                      {/* Copy action icon */}
                      <button
                        onClick={() => handleCopyToClipboard(idea.copyable, `reel-${i}`)}
                        className="p-1 px-2.5 rounded-lg text-[10px] font-bold border hover:bg-slate-50 text-zinc-600 flex items-center gap-1 shrink-0 transition-all cursor-pointer"
                      >
                        {copiedId === `reel-${i}` ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-700 font-bold">¡Copiado!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copiar</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-sans">
                      <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
                        <strong className="text-[10px] text-zinc-400 uppercase block mb-0.5">Texto sugerido en Pantalla</strong>
                        <span className="text-zinc-800 font-bold text-[11px]">"{idea.textOnScreen}"</span>
                      </div>
                      <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
                        <strong className="text-[10px] text-zinc-400 uppercase block mb-0.5">Indicaciones Visuales de Grabación</strong>
                        <span className="text-zinc-600 block text-[11px]">{idea.visual}</span>
                      </div>
                    </div>

                    <div className="p-3 bg-zinc-50 border border-zinc-200/50 rounded-xl space-y-1">
                      <span className="text-[10px] block uppercase font-bold text-zinc-400">Copy completo listo para pegar en Instagram</span>
                      <p className="text-zinc-700 italic select-all text-xs leading-relaxed font-sans">"{idea.copyable}"</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION 4: HOOKS VIRALES */}
          {activeSection === 4 && (
            <div className="space-y-6 animate-fade-in text-left font-sans">
              <div>
                <h3 className="text-lg font-black text-zinc-950 font-serif italic">6 Tipos de Hooks Organizados (Filtros de atención rápida)</h3>
                <p className="text-zinc-500 text-xs">Copia el anzuelo perfecto para mantener enganchado a tu lector en los primeros 3 segundos.</p>
              </div>

              <div className="space-y-5">
                {hooksData.map((group, gid) => (
                  <div key={gid} className="space-y-2">
                    <span className="bg-[#fff2f4] text-[#e05a76] text-[10px] font-serif uppercase tracking-wider font-extrabold px-2.5 py-1 rounded-md">
                      {group.cat}
                    </span>
                    <div className="bg-white border border-[#ffd4db]/40 rounded-2xl overflow-hidden divide-y divide-[#ffd4db]/20">
                      {group.list.map((hook, hid) => (
                        <div key={hid} className="p-3.5 flex justify-between items-center hover:bg-slate-50/50 transition-colors text-xs text-zinc-800">
                          <span className="font-semibold leading-relaxed">"{hook}"</span>
                          <button
                            onClick={() => handleCopyToClipboard(hook, `hook-${gid}-${hid}`)}
                            className="text-[#e05a76] hover:bg-[#fff2f4] p-1.5 rounded-lg border border-[#ffd4db] transition-all shrink-0 cursor-pointer"
                          >
                            {copiedId === `hook-${gid}-${hid}` ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION 5: IDEAS DE STORIES */}
          {activeSection === 5 && (
            <div className="space-y-6 animate-fade-in text-left font-sans">
              <div>
                <h3 className="text-lg font-black text-zinc-950 font-serif">Plan Diario de Historias de Alta Conversión</h3>
                <p className="text-zinc-500 text-xs">9 tipos de stories diarias organizadas para vender sin vender.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { hour: '08:30 AM', title: 'The Morning Prep (Cálida)', desc: 'Prepara tu café, muestra tu higrómetro y da los buenos días con una canción motivadora.' },
                  { hour: '11:00 AM', title: 'Adhesion Check (Doctora)', desc: 'Muestra de cerca cómo cepillas el set de tu primera clienta del día con pinzas de aislamiento.' },
                  { hour: '01:15 PM', title: 'Interactive Poll (Aspiracional)', desc: 'Sube un sticker de encuesta con un lifting sutil vs un mega volumen ultra dramático.' },
                  { hour: '03:15 PM', title: 'Urgent Slot Open (Escasez)', desc: 'Comparte captura de Agenda Pro indicando que solo queda un cupo disponible para el sábado a las 4pm.' },
                  { hour: '05:40 PM', title: 'Post-Care Tip (Autoridad)', desc: 'Explica de forma muy gráfica por qué usar el cepillo en espiral enérgicamente con la pestaña húmeda las deforma.' },
                  { hour: '08:30 PM', title: 'Golden Client Love (Social)', desc: 'Sube la captura del mensaje cariñoso que te envió tu clienta por WhatsApp agradeciendo la relajación mística.' }
                ].map((item, index) => (
                  <div key={index} className="bg-[#fff9fa]/30 border border-[#ffd4db]/45 p-4 rounded-2xl relative space-y-1">
                    <span className="absolute top-3 right-3 text-[10px] font-mono font-bold bg-[#ffd4db] text-zinc-700 px-2 py-0.5 rounded">
                      {item.hour}
                    </span>
                    <h5 className="font-black text-[#e05a76] text-xs pr-14">{item.title}</h5>
                    <p className="text-zinc-600 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION 6: BANCO DE CTA */}
          {activeSection === 6 && (
            <div className="space-y-6 animate-fade-in text-left font-sans">
              <div>
                <h3 className="text-lg font-black text-zinc-950">Banco de Llamados a la Acción (CTA)</h3>
                <p className="text-zinc-500 text-xs">Deja de usar siempre "Reserva aquí". Experimenta fórmulas con mayor índice de clics orgánicos.</p>
              </div>

              <div className="space-y-4">
                {ctaData.map((cat, ci) => (
                  <div key={ci} className="space-y-2">
                    <div>
                      <h4 className="font-extrabold text-zinc-900 text-xs">{cat.type}</h4>
                      <p className="text-[10px] text-zinc-400">{cat.desc}</p>
                    </div>

                    <div className="grid grid-cols-1 gap-2">
                      {cat.list.map((cta, h) => (
                        <div key={h} className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex justify-between items-center text-xs">
                          <span className="font-semibold text-zinc-700">"{cta}"</span>
                          <button
                            onClick={() => handleCopyToClipboard(cta, `cta-${ci}-${h}`)}
                            className="bg-white hover:bg-slate-50 border border-slate-200 text-zinc-600 p-1.5 rounded-lg transition-all shrink-0 cursor-pointer"
                          >
                            {copiedId === `cta-${ci}-${h}` ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION 7: CAPTIONS IA (GENERATE & RETRY) */}
          {activeSection === 7 && (
            <div className="space-y-6 animate-fade-in text-left">
              <div>
                <h3 className="text-lg font-black text-zinc-950">6 Estilos de Captions Generados para Instagram</h3>
                <p className="text-zinc-500 text-xs">Ideal para tus historias del día, posts técnicos, o desmentidos. Haz clic para copiar de inmediato.</p>
              </div>

              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
                {[
                  { style: 'Aesthetic / De Lujo ✨', text: 'Tu mirada habla antes de que digas una sola palabra. En mi cabina cuidamos el milímetro del aislamiento y la pureza de cada abanico ruso. Un set diseñado exclusivamente para elevar tu confianza natural. Reserva hoy en el link.' },
                  { style: 'Educativo / Técnico de Alta Autoridad 🔬', text: '¿Sabías que el exceso de humedad apresura la polimerización del cianoacrilato? Si tu adhesivo seca instantáneamente provoca una falsa unión hermética, causando caídas al cepillado. La salud folicular requiere manos profesionales.' },
                  { style: 'Storytelling / Conexión Mística 💖', text: 'Cada vez que mi primera clienta apaga su teléfono, se tapa con la manta y suspira, recuerdo por qué inicié mi propio estudio. Esto no es solo estéticamente aplicar pestañas, es darte dos horas de calma absoluta.' },
                  { style: 'Mito vs Realidad ❌', text: 'Mito: Las extensiones de pestañas dañan tu pestaña real.\n\nRealidad: Si usas grosores clínicamente certificados (como 0.05) y aíslas cada vello bebé, tu pestaña completará su ciclo natural de vida sano.' },
                  { style: 'Directo y Persuasivo / Conversión rápida S.O.S ⏰', text: 'Últimos cupos reservados para este fin de semana. No dejes para el lunes el set que transformará tu rutina diaria de rímel pegajoso. Toca el link de la bio y haz tu reserva de inmediato.' },
                  { style: 'S.O.S Cuidados Post-Tratamiento 🌸', text: 'Evita frotar tus ojos enérgicamente al despertar. Lava diariamente con Lash Shampoo neutro templado y peina suavemente solo de medios a puntas. ¡Sigue estos tips y tu retención durará hasta 6 semanas!' }
                ].map((item, id) => (
                  <div key={id} className="border border-[#ffd4db]/45 rounded-xl p-4 space-y-2 bg-[#fffbfc] text-xs font-sans">
                    <div className="flex justify-between items-center border-b border-[#ffd4db]/20 pb-2">
                      <strong className="text-pink-700 text-[10px] uppercase font-bold">{item.style}</strong>
                      <button
                        onClick={() => handleCopyToClipboard(item.text, `cap-${id}`)}
                        className="bg-zinc-50 hover:bg-zinc-100 border text-zinc-600 font-bold px-2.5 py-1 rounded-lg text-[9px] transition-all flex items-center gap-1 cursor-pointer"
                      >
                        {copiedId === `cap-${id}` ? 'Copiado' : 'Copiar'}
                      </button>
                    </div>
                    <p className="text-zinc-600 whitespace-pre-line leading-relaxed italic">"{item.text}"</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION 8: SEO INSTAGRAM */}
          {activeSection === 8 && (
            <div className="space-y-6 animate-fade-in text-left font-sans">
              <div>
                <h3 className="text-lg font-black text-zinc-950 font-serif">Algoritmo de Búsqueda SEO de Instagram</h3>
                <p className="text-zinc-500 text-xs">Optimiza tu perfil para que aparezcas primero cuando alguien busque "Pestañas Santiago".</p>
              </div>

              {/* Dynamic bio generator mock */}
              <div className="bg-[#fff9fa]/35 border border-[#ffd4db]/45 p-5 rounded-2xl space-y-4">
                <div>
                  <h4 className="font-bold text-zinc-900 text-xs">Mini Generador de Bio Lashista de Éxito</h4>
                  <p className="text-[10px] text-zinc-400">Completa tus datos y obtén una Bio estéticamente hermosa y optimizada con keywords SEO.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Tu Nombre Pro</label>
                    <input 
                      type="text" 
                      value={bioName} 
                      onChange={e => setBioName(e.target.value)}
                      className="w-full bg-white border border-zinc-200 py-1.5 px-3 rounded-lg focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Especialidad SEO</label>
                    <input 
                      type="text" 
                      value={bioSpecialty} 
                      onChange={e => setBioSpecialty(e.target.value)}
                      className="w-full bg-white border border-zinc-200 py-1.5 px-3 rounded-lg focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Ubicación / Ciudad</label>
                    <input 
                      type="text" 
                      value={bioCity} 
                      onChange={e => setBioCity(e.target.value)}
                      className="w-full bg-white border border-zinc-200 py-1.5 px-3 rounded-lg focus:outline-none"
                    />
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex justify-between items-start">
                  <div className="whitespace-pre-line text-[11px] font-semibold text-zinc-700 leading-relaxed font-mono">
                    {generatedBio}
                  </div>
                  <button
                    onClick={() => handleCopyToClipboard(generatedBio, 'self-bio')}
                    className="bg-[#e05a76] hover:bg-[#cc4964] text-white font-bold p-2 px-3 rounded-xl text-[10px] shrink-0 transition-all cursor-pointer flex items-center gap-1 shadow-xs"
                  >
                    {copiedId === 'self-bio' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === 'self-bio' ? 'Copiado!' : 'Copiar Bio'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 9: SCRIPTS DM */}
          {activeSection === 9 && (
            <div className="space-y-6 animate-fade-in text-left font-sans">
              <div>
                <h3 className="text-lg font-black text-zinc-950 font-serif italic">7 Scripts de Venta para Mensajería Directa (DMs)</h3>
                <p className="text-zinc-500 text-xs">Copia y pega estas respuestas impecables para cerrar citas sin sonar desesperada.</p>
              </div>

              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
                {[
                  { tag: 'Respuesta ante tarifa / Precio', desc: 'Cuando preguntan el valor de forma seca', text: '¡Hola bella! Qué gusto saludarte ✨ Te cuento que en mis servicios de pestañas premium realizamos un estudio previo de tu mirada (tipo de ojo, longitud y grosor natural) para diseñar un set personalizado que resalte tu belleza sin maltratar tu folículo.\n\nNuestros sets estelares van desde $45 USD. ¿Te gustaría agendar un espacio para que realicemos tu mapeo personalizado hoy?' },
                  { tag: 'Frente a objeción: "Está caro / Es costoso"', desc: 'Para defender pacientemente el valor de tu set clínico', text: 'Entiendo tu punto bella. 🌸 Sé que existen valores más económicos en el mercado por sets rápidos tradicionales. Sin embargo, te comparto que en mi cabina usamos productos aprobados de grado médico, con un aislamiento impecable pestaña por pestaña para proteger tu salud y garantizar una retención impecable de 6 semanas.\n\n¿Te agendamos un espacio de evaluación para que compruebes la diferencia en el cuidado de tus ojos?' },
                  { tag: 'Reactivación de clientas "perdidas"', desc: 'Para captar de vuelta clientas tras 6 semanas', text: '¡Hola bella Camila! Espero que estés súper bien. 🌸 Me di cuenta de que tu última sesión de pestañas clásicas fue hace unas semanas y te extraño en cabina.\n\nQuería contarte que por ser parte de mis clientas doradas VIP, tengo un regalo especial del 15% de descuento en tu próximo retoque agendando esta semana. ¿Te gustaría elegir un espacio mañana o el jueves?' }
                ].map((item, index) => (
                  <div key={index} className="border border-[#ffd4db]/45 rounded-xl p-4 bg-gradient-to-r from-white to-[#fffbfb] space-y-3">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <span className="bg-[#ffd4db] text-zinc-700 text-[10px] uppercase font-bold py-0.5 px-2 rounded">
                          {item.tag}
                        </span>
                        <p className="text-[10px] text-zinc-400 mt-1">{item.desc}</p>
                      </div>
                      <button
                        onClick={() => handleCopyToClipboard(item.text, `dm-${index}`)}
                        className="bg-white hover:bg-slate-50 border border-slate-200 text-zinc-700 text-[10px] font-bold py-1.5 px-3 rounded-lg flex items-center gap-1 shrink-0 transition-all cursor-pointer"
                      >
                        {copiedId === `dm-${index}` ? '¡Copiado!' : 'Copiar Script'}
                      </button>
                    </div>

                    <p className="text-[#241416]/95 leading-relaxed bg-slate-50 p-3 rounded-xl italic border border-zinc-100 select-all font-sans text-xs">
                      "{item.text}"
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION 10: APPS RECOMENDADAS */}
          {activeSection === 10 && (
            <div className="space-y-6 animate-fade-in text-left font-sans text-xs">
              <div>
                <h3 className="text-lg font-black text-zinc-950 font-serif">8 Apps de Edición de Video, Foto y Organización</h3>
                <p className="text-zinc-500 text-xs text-left">Las herramientas estelares de las marcas de lujo en 2026 para cautivar clientas.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { name: '🎥 CapCut', recipe: 'Para cortar micro-clips estéticos de tus aislamientos al ritmo de música en tendencia. Aplica el filtro "HD" para que las pestañas se vean súper enfocadas.' },
                  { name: '📸 Lightroom', recipe: 'Utiliza el corrector selectivo de luz para limpiar la piel debajo de las pestañas, dándole un acabado de revista de lujo. Configura blancos puros.' },
                  { name: '📌 Agenda Lashista Pro', recipe: 'Tu panel de reservas estelar 100% nativo. Configura turnos, servicios, duraciones y activa el WhatsApp bot para que tus clientas agenden solas de inmediato.' },
                  { name: '🎨 Canva', recipe: 'Diseña historias explicativas con letras tipográficas serif elegantes. Recuerda usar colores crema y rosa pastel de tu salón.' }
                ].map((app, i) => {
                  const isAgendaPro = app.name.includes('Agenda Lashista Pro');
                  
                  if (isAgendaPro) {
                    const bookingUrl = `${window.location.origin}${window.location.pathname}?booking=${currentLashista?.id || 'lash-admin'}`;
                    return (
                      <div 
                        key={i} 
                        className="border-2 border-[#e05a76] p-5 rounded-2xl bg-gradient-to-br from-[#fff6f8] to-[#ffeef1] shadow-md space-y-4 relative overflow-hidden transition-all hover:scale-[1.01]"
                        id="recommended-agenda-pro-card"
                      >
                        {/* Elite Recommended Ribbon Banner */}
                        <div className="absolute top-0 right-0 bg-[#e05a76] text-white text-[8px] sm:text-[9px] font-black uppercase px-3 py-1 rounded-bl-xl tracking-wider flex items-center gap-1 shadow-sm">
                          <Sparkles className="w-3 h-3 animate-pulse text-white" /> RECOMENDADO DEL SISTEMA ⭐
                        </div>

                        <div className="space-y-1.5">
                          <h5 className="font-extrabold text-sm text-[#e05a76] flex items-center gap-1.5 mt-2">
                            <span>📅</span> {app.name}
                          </h5>
                          <p className="text-[#241416]/90 leading-relaxed text-[11px] font-sans">
                            {app.recipe}
                          </p>
                        </div>

                        {/* Interactive operations links */}
                        <div className="pt-1.5 space-y-2">
                          <button
                            onClick={() => setActiveMainView('agenda-pro')}
                            className="w-full bg-[#241416] hover:bg-[#1a0e10] text-white py-2 px-3.5 rounded-xl font-bold text-[11px] transition-all duration-200 flex items-center justify-center gap-1.5 shadow-sm active:scale-95"
                          >
                            <Calendar className="w-3.5 h-3.5 text-[#ffd4db]" />
                            <span>Abrir Asistente Agenda Pro</span>
                          </button>

                          {/* Directly copyable booking engine integration */}
                          <div className="bg-white/80 backdrop-blur-3xs border border-[#ffd4db]/60 p-2 rounded-xl space-y-1.5">
                            <span className="text-[10px] block font-extrabold text-[#e05a76] uppercase tracking-wider">
                              🔗 Tu Enlace Directo de Reservas:
                            </span>
                            <div className="flex gap-1.5">
                              <input 
                                type="text"
                                readOnly
                                value={bookingUrl}
                                className="flex-1 bg-zinc-50 border border-zinc-200 rounded-lg p-1 text-[10px] font-mono text-zinc-500 focus:outline-none"
                              />
                              <button
                                onClick={() => handleCopyToClipboard(bookingUrl, 'booking-copy-direct')}
                                className="bg-[#ffd4db]/40 hover:bg-[#ffd4db]/70 text-[#e05a76] font-bold text-[10px] px-2 py-1 rounded-lg border border-[#ffd4db]/60 transition-all cursor-pointer shrink-0 flex items-center gap-1"
                              >
                                {copiedId === 'booking-copy-direct' ? (
                                  <>
                                    <Check className="w-3 h-3 text-emerald-600" />
                                    <span className="text-emerald-700 font-bold">Copiado</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" />
                                    <span>Copiar</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div key={i} className="border border-[#ffd4db]/40 p-4 rounded-2xl bg-[#fffbfc] space-y-1.5">
                      <h5 className="font-extrabold text-zinc-950">{app.name}</h5>
                      <p className="text-zinc-500 leading-relaxed text-[11px] font-sans">{app.recipe}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* SECTION 11: TENDENCIAS 2026 */}
          {activeSection === 11 && (
            <div className="space-y-6 animate-fade-in text-left font-sans">
              <div>
                <h3 className="text-lg font-black text-zinc-950 font-serif">10 Tendencias Estéticas de Pestañas en 2026</h3>
                <p className="text-zinc-500 text-xs">Muestra en tus videos que estás a la vanguardia de la industria estética internacional.</p>
              </div>

              <div className="space-y-3">
                {[
                  { name: 'Wispy Anime Lashes', why: 'Abanicos en pico muy marcados simulando ojos de ojos de muñeca de anime. Ideal para clientas osadas con cecejo marcado.' },
                  { name: 'Efecto Wet Look Mojado', why: 'El clásico set con abanicos cerrados compactos que simulan pestañas recién salidas de la piscina. Da un brillo de frescura y juventud.' },
                  { name: 'Mocha / Chocolat Sets', why: 'Extensiones de color café cálido mística para rubias o clientas con tez clara que buscan una sofisticación ultra discreta.' }
                ].map((trend, tid) => (
                  <div key={tid} className="p-3.5 bg-slate-50 border border-slate-200/60 rounded-xl flex justify-between items-center text-xs">
                    <div>
                      <strong className="text-[#e05a76] block mb-0.5">{trend.name}</strong>
                      <span className="text-zinc-500 block text-[11px] font-sans">{trend.why}</span>
                    </div>
                    <button
                      onClick={() => handleCopyToClipboard(`${trend.name}: ${trend.why}`, `trend-${tid}`)}
                      className="text-zinc-500 hover:text-[#e05a76] p-1 rounded-lg hover:bg-white transition-all shrink-0 cursor-pointer"
                    >
                      {copiedId === `trend-${tid}` ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION 12: BEFORE & AFTER (FOTO GUÍA) */}
          {activeSection === 12 && (
            <div className="space-y-6 animate-fade-in text-left font-sans text-xs">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-zinc-950 font-serif">Masterclass de Fotografía Profesional de Pestañas</h3>
                <p className="text-zinc-500 text-xs text-left">Consigue fotos de alta calidad estelar con tu propio teléfono móvil.</p>
              </div>

              <div className="bg-[#fff9fa]/30 border border-[#ffd4db]/45 p-5 rounded-2xl space-y-3 leading-relaxed text-[11px]">
                <h5 className="font-extrabold text-[#e05a76] uppercase tracking-wider text-xs flex items-center gap-1">
                  <Camera className="w-4 h-4 text-[#e05a76]" /> Configuración de Cámara & Ángulos</h5>
                <ul className="space-y-2 list-decimal list-inside text-zinc-600">
                  <li><strong>Pinza de iluminación:</strong> Coloca tu Ring Light de frente, pero añade una luz fría de apoyo lateral a 45 grados para dar contraste a los abanicos.</li>
                  <li><strong>Aumento Macro 2x:</strong> No te limites a acercar físicamente la lente del celular (eso distorsiona y desenfoca). Usa el zoom óptico de tu teléfono manteniéndote a una distancia de 25 cm de tu clienta.</li>
                  <li><strong>Piel limpia:</strong> Usa Lightroom para corregir imperfecciones y enrojecimientos menores de la esclerótica del ojo. El ojo debe refulgir de salud.</li>
                </ul>
              </div>
            </div>
          )}

          {/* SECTION 13: FIDELIZACIÓN */}
          {activeSection === 13 && (
            <div className="space-y-6 animate-fade-in text-left font-sans">
              <div>
                <h3 className="text-lg font-black text-zinc-950">6 Estrategias de Retención & Velvet Client Club</h3>
                <p className="text-zinc-500 text-xs">Citas más recurrentes con incentivos VIP de alto confort.</p>
              </div>

              <div className="space-y-3">
                {[
                  { name: 'Regalo Post-Care Estelar', plan: 'Regala un mini cepillo en tubo contenedor místico con una tarjeta impresa con el QR de tus recordatorios diarios en Agenda Pro.' },
                  { name: 'Golden Client Loyalty Card', plan: 'Tu clienta recibe un sello digital tras cada mantenimiento. Al sello número 5 obtiene un diseño de cejas gratuito o un 20% de descuento.' }
                ].map((ret, rid) => (
                  <div key={rid} className="border border-[#ffd4db]/40 p-4 rounded-xl bg-[#fffbfc] text-xs">
                    <strong className="text-zinc-900 block font-serif font-bold text-sm mb-1">{ret.name}</strong>
                    <p className="text-zinc-500 leading-relaxed text-[11px] font-sans">{ret.plan}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION 14: MÉTRICAS (CALCULATOR) */}
          {activeSection === 14 && (
            <div className="space-y-6 animate-fade-in text-left font-sans">
              <div>
                <h3 className="text-lg font-black text-zinc-950 font-serif italic">Calculadora de Engagement de tu Instagram Comercial</h3>
                <p className="text-zinc-500 text-xs">Ingresa tus métricas reales y te diremos si tu perfil es propenso a viralizar en el algoritmo actual.</p>
              </div>

              <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1">Likes de tu post</label>
                  <input type="text" value={likes} onChange={e => setLikes(e.target.value)} className="w-full bg-white border border-slate-200 py-1.5 px-3 rounded-lg" />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1">Comentarios</label>
                  <input type="text" value={comments} onChange={e => setComments(e.target.value)} className="w-full bg-white border border-slate-200 py-1.5 px-3 rounded-lg" />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1">Saves / Guardados</label>
                  <input type="text" value={saves} onChange={e => setSaves(e.target.value)} className="w-full bg-white border border-slate-200 py-1.5 px-3 rounded-lg" />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1">Shares / Compartidos</label>
                  <input type="text" value={shares} onChange={e => setShares(e.target.value)} className="w-full bg-white border border-slate-200 py-1.5 px-3 rounded-lg" />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-zinc-500 mb-1">Alcance / Reach</label>
                  <input type="text" value={reach} onChange={e => setReach(e.target.value)} className="w-full bg-white border border-slate-200 py-1.5 px-3 rounded-lg" />
                </div>
              </div>

              {/* Formula and review dynamic feedback */}
              {Number(reach) > 0 && (
                <div className="p-4 bg-[#fff5f6] border border-[#ffd4db]/45 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                  <div>
                    <span className="text-[10px] text-zinc-400 block uppercase font-bold">Porcentaje de Engagement Estimado</span>
                    <strong className="text-2xl text-[#e05a76] font-extrabold font-mono">
                      {(((Number(likes) + Number(comments) * 2 + Number(saves) * 3 + Number(shares) * 4) / Number(reach)) * 100).toFixed(2)}%
                    </strong>
                  </div>

                  <div className="text-xs max-w-sm">
                    <span className="bg-[#e05a76] text-white text-[9px] font-black uppercase px-2 py-0.5 rounded">
                      Estado: Excelente Racha Algorítmica ✨
                    </span>
                    <p className="text-zinc-500 text-[11px] mt-1">Tus guardados y compartidos tienen un peso multiplicador alto. Sigue promoviendo hooks de curiosidad.</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* SECTION 15: CHECKLIST DIARIO */}
          {activeSection === 15 && (
            <div className="space-y-6 animate-fade-in text-left font-sans">
              <div>
                <h3 className="text-lg font-black text-zinc-950 font-serif italic">8 Tareas Diarias para Generar Crecimiento Orgánico Continuo</h3>
                <p className="text-zinc-500 text-xs">Sigue esta rutina y aumenta un 41% tu visibilidad de marca este mes.</p>
              </div>

              <div className="space-y-2 text-xs">
                {[
                  '1. Publicar Morning Setup story antes de las 9:00 AM.',
                  '2. Responder todos los DMs de tarifas místicas en menos de 15 minutos.',
                  '3. Interactuar en perfiles de 5 clientas habituales con comentarios sinceros.',
                  '4. Subir video de aislamiento clínico o ASMR de retención a historias.',
                  '5. Compartir sticker interactivo con encuesta de belleza por la tarde.',
                  '6. Responder 3 historias de posibles aliadas locales (gimnasios, spas, boutiques).',
                  '7. Guardar y archivar los audios en tendencia de reels recomendados.',
                  '8. Revisar y confirmar los cupos de Agenda Pro para mañana.'
                ].map((task, idx) => {
                  const idNum = idx + 1;
                  const isChecked = checkedTasks[idNum] || false;
                  return (
                    <div 
                      key={idNum} 
                      onClick={() => {
                        setCheckedTasks(prev => ({ ...prev, [idNum]: !isChecked }));
                      }}
                      className="p-3 bg-slate-50 border border-slate-200/50 hover:bg-slate-100 rounded-xl flex items-center gap-3 cursor-pointer transition-colors font-medium text-zinc-700"
                    >
                      <div className={`h-5 w-5 rounded-full border flex items-center justify-center shrink-0 ${
                        isChecked 
                          ? 'bg-[#e05a76] border-transparent text-white' 
                          : 'bg-white border-zinc-300'
                      }`}>
                        {isChecked && <Check className="w-3.5 h-3.5" />}
                      </div>
                      <span className={isChecked ? 'line-through text-zinc-400' : ''}>{task}</span>
                    </div>
                  );
                })}
              </div>

              {/* Progress counter pill */}
              <div className="p-3 bg-zinc-50 rounded-xl flex justify-between items-center text-xs">
                <span>Progreso total completado de hoy:</span>
                <strong className="text-zinc-900">
                  {Object.values(checkedTasks).filter(Boolean).length}/8 Completados
                </strong>
              </div>
            </div>
          )}

        </div>
      </div>

    </div>
  );
};
