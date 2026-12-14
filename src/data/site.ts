export interface ScheduleItem {
  label: string;
  time: string;
  days: string;
  note?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE = {
  name: 'Instituto de Inmunología "Dr. Nicolás E. Bianco Colmenares"',
  shortName: "IDI - UCV",
  tagline: "Facultad de Medicina · Universidad Central de Venezuela",
  description:
    'Instituto de Inmunología "Dr. Nicolás E. Bianco Colmenares" (IDI-UCV). Centro de referencia en diagnóstico inmunológico, laboratorio especializado y consultas médicas en Caracas.',
  url: "https://idiucv.vercel.app",
  address: {
    line1: "Instituto de Inmunología, Facultad de Medicina",
    line2: "Ciudad Universitaria de Caracas (UCV), Los Chaguaramos",
    city: "Caracas",
    country: "Venezuela",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Instituto%20de%20Inmunolog%C3%ADa%20Dr.%20Nicol%C3%A1s%20E.%20Bianco%20Colmenares%20(IDI%20-%20UCV),%20Caracas,%20Venezuela&z=16&output=embed",
    mapExternalUrl:
      "https://www.google.com/maps/search/?api=1&query=Instituto+de+Inmunologia+Dr.+Nicolas+E.+Bianco+Colmenares+IDI+UCV+Caracas",
  },
  contact: {
    email: "laboratorio.idiucv@gmail.com",
    phones: [
      { label: "Línea Principal", display: "0212-6053509", href: "tel:+582126053509" },
      { label: "Línea Secundaria", display: "0212-6053429", href: "tel:+582126053429" },
    ],
    phoneNote:
      "Estas son líneas telefónicas locales y no cuentan con servicio de WhatsApp.",
    instagramUrl: "https://www.instagram.com/idiucv1989/?hl=es",
    instagramHandle: "@idiucv1989",
    ucvUrl:
      "http://www.ucv.ve/organizacion/facultades/facultad-de-medicina/institutos/instituto-de-inmunologia/quienes-somos.html",
  },
  schedules: {
    general: [
      {
        label: "Toma de Muestras",
        time: "7:00 AM – 10:00 AM",
        days: "Lunes a Viernes",
        note: "Citometría: Lunes a Jueves",
      },
      {
        label: "Citas para Triaje",
        time: "8:00 AM – 10:00 AM",
        days: "Lunes a Jueves",
      },
      {
        label: "Atención al Público",
        time: "7:00 AM – 12:00 PM",
        days: "Lunes a Viernes",
      },
      {
        label: "Retiro de Resultados",
        time: "7:00 AM – 12:00 PM",
        days: "Lunes a Viernes",
      },
    ] as ScheduleItem[],
    byLabArea: [
      { label: "Citometría de Flujo", time: "7:00 AM – 10:00 AM", days: "Lunes a Jueves" },
      { label: "Inmunodiagnóstico", time: "7:00 AM – 10:00 AM", days: "Lunes a Viernes" },
      { label: "Inmunogenética", time: "7:00 AM – 10:00 AM", days: "Lunes a Viernes" },
      { label: "Pruebas Virales", time: "7:00 AM – 10:00 AM", days: "Lunes a Viernes" },
    ] as ScheduleItem[],
    consulta: [
      { label: "Recepción de Pacientes", time: "7:30 AM – 11:00 AM", days: "Lunes a Viernes" },
      { label: "Citas para Triaje", time: "8:00 AM – 10:00 AM", days: "Lunes a Jueves" },
      { label: "Atención de Consultas", time: "Según cita asignada", days: "Lunes a Viernes" },
    ] as ScheduleItem[],
    laboratorio: [
      { label: "Toma de Muestras", time: "7:00 AM – 10:00 AM", days: "Lunes a Viernes" },
      { label: "Citometría de Flujo", time: "7:00 AM – 10:00 AM", days: "Lunes a Jueves" },
      { label: "Atención y Entrega de Resultados", time: "7:00 AM – 12:00 PM", days: "Lunes a Viernes" },
    ] as ScheduleItem[],
  },
  paymentMethods: [
    "Pago Móvil",
    "Tarjeta de Débito",
    "Tarjeta de Crédito",
    "Efectivo (Bs, USD, EUR)",
  ],
  paymentNote: "Montos calculados a la tasa oficial del Banco Central de Venezuela (BCV).",
  announcement: {
    // Cambiar a false cuando finalice el asueto navideño
    active: true,
    id: "asueto-navidad-2026",
    type: "warning" as "info" | "warning",
    title: "Asueto Navideño",
    message:
      "Laboramos hasta el 17/12/26 (solo envío de resultados online). Reintegro y servicios operativos a partir del 11/01/27.",
    ctaLabel: "Ver comunicado",
    ctaHref: "#ver-comunicado-asueto",
  },
  holidayModal: {
    // Cambiar a false para desactivar el modal al reintegrarse el 11/01/27
    active: true,
    id: "asueto-navidad-2026",
    title: "Asueto navideño",
    lastWorkingDay: "17/12/26",
    returnDate: "11/01/27",
    points: [
      {
        label: "Resultados solo online",
        text: "únicamente se están enviando por correo electrónico y WhatsApp a los pacientes.",
      },
      {
        label: "Descanso navideño",
        text: "laboramos hasta el 17/12/26 y nos reintegramos el 11/01/27.",
      },
      {
        label: "Toma de muestras y consultas",
        text: "no están disponibles por lo que resta de año; a partir del 11/01/27 todo vuelve a estar disponible y operativo.",
      },
    ],
    footerNote: "Agradecemos su comprensión. ¡Felices fiestas!",
    confirmLabel: "Entendido",
  },
  faqs: [
    {
      question: "¿Necesito cita previa para realizarme exámenes de laboratorio?",
      answer:
        "La mayoría de los exámenes se realizan por orden de llegada entre 7:00 AM y 10:00 AM. Sin embargo, algunos estudios especiales (como pruebas cruzadas pretrasplante, capacidad oxidativa o HLA) requieren solicitud previa por correo electrónico. Puedes verificar cada prueba en nuestro Catálogo de Exámenes.",
    },
    {
      question: "¿Debo acudir en ayunas para la toma de muestras?",
      answer:
        "Para la mayoría de las pruebas de Inmunodiagnóstico, Citometría y Pruebas Virales se recomienda asistir en ayunas (8 horas). Al agregar tus estudios a «Mi Lista» en el catálogo, verás un resumen automático con las indicaciones de preparación.",
    },
    {
      question: "¿Cómo y en qué horario puedo retirar mis resultados?",
      answer:
        "Puedes retirar tus resultados físicos en nuestra sede de lunes a viernes entre 7:00 AM y 12:00 PM, o recibirlos por vía digital según la modalidad indicada al momento de tu registro. El tiempo estimado es de 5 días hábiles para Citometría y 10 días hábiles para el resto de los estudios.",
    },
    {
      question: "¿Qué métodos de pago aceptan?",
      answer:
        "Aceptamos Pago Móvil, tarjeta de débito, tarjeta de crédito y efectivo (Bs, USD y EUR), calculados a la tasa oficial del Banco Central de Venezuela (BCV).",
    },
    {
      question: "¿Puedo escribir por WhatsApp para solicitar información o presupuestos?",
      answer:
        "Nuestros teléfonos (0212-6053509 y 0212-6053429) son líneas locales y no cuentan con WhatsApp. Para consultas escritas o solicitudes de citas especiales, puedes escribirnos a laboratorio.idiucv@gmail.com.",
    },
  ] as FaqItem[],
} as const;

export const LAB_AREAS = [
  {
    name: "Inmunodiagnóstico",
    shortDesc:
      "Autoanticuerpos, paneles autoinmunes, alergias específicas, inmunoglobulinas y proteínas del complemento.",
    schedule: "Lun – Vie · 7:00 – 10:00 AM",
    delivery: "10 días hábiles",
  },
  {
    name: "Citometría",
    shortDesc:
      "Subpoblaciones linfocitarias, marcadores de activación, células NK y pruebas funcionales celulares.",
    schedule: "Lun – Jue · 7:00 – 10:00 AM",
    delivery: "5 días hábiles",
  },
  {
    name: "Inmunogenética",
    shortDesc:
      "Tipificación HLA, pruebas cruzadas pretrasplante, panel PRA, quimerismo y paneles moleculares.",
    schedule: "Lun – Vie · 7:00 – 10:00 AM",
    delivery: "10 días hábiles",
  },
  {
    name: "Pruebas Virales",
    shortDesc:
      "Serologías virales, cargas virales por biología molecular y perfiles de seguimiento clínico.",
    schedule: "Lun – Vie · 7:00 – 10:00 AM",
    delivery: "10 días hábiles",
  },
] as const;

/** Limpia posibles asteriscos de Markdown crudo en descripciones del frontmatter */
export function cleanDescription(text: string): string {
  return text.replace(/\*\*/g, "").trim();
}

/** Calcula el tiempo estimado de entrega según tipo de examen o valor explícito */
export function getDeliveryTime(tipoExamen: string, entregaDias?: number): string {
  if (typeof entregaDias === "number") {
    return `${entregaDias} Días Hábiles`;
  }
  const normalized = tipoExamen
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  if (normalized.includes("citometria")) {
    return "5 Días Hábiles";
  }
  return "10 Días Hábiles";
}

/** Determina si una prueba requiere ayuno según campo explícito o categoría */
export function requiresFasting(category: string, ayuno?: boolean): boolean {
  if (typeof ayuno === "boolean") return ayuno;
  const normalized = category
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  return ["citometria", "pruebas virales", "inmunodiagnostico"].includes(normalized);
}

/** Determina los días de toma de muestra según categoría */
export function getSampleDays(category: string): string {
  const normalized = category
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  if (normalized === "citometria") {
    return "Lunes a Jueves · 7:00 AM – 10:00 AM";
  }
  return "Lunes a Viernes · 7:00 AM – 10:00 AM";
}
