import type { CategoryId } from "./categories";
import type { Localized } from "./types";
import type { Locale } from "@/lib/i18n";

/**
 * Landing page /lp-v2 (and /es/lp-v2): copy, settlements and review excerpts,
 * word for word from the V2 demo (injury-payout-v2-demo). Spanish is typed
 * against English, so a missing key fails the build.
 */

export type LpSettlement = {
  amount: number;
  caseType: Localized;
  /** Photo pair: /lp-v2/pairs/{image}a.webp and {image}b.webp. */
  image: number;
};

export const lpSettlements: LpSettlement[] = [
  { amount: 1_800_000, caseType: { en: "Motor vehicle accident", es: "Accidente de tránsito" }, image: 0 },
  { amount: 1_100_000, caseType: { en: "Medical malpractice", es: "Negligencia médica" }, image: 1 },
  { amount: 200_000, caseType: { en: "Product liability", es: "Producto defectuoso" }, image: 2 },
  { amount: 850_000, caseType: { en: "Workplace injury", es: "Lesión en el trabajo" }, image: 5 },
  { amount: 425_000, caseType: { en: "Slip and fall", es: "Resbalón y caída" }, image: 4 },
  { amount: 1_200_000, caseType: { en: "Car accident", es: "Accidente de auto" }, image: 9 },
  { amount: 650_000, caseType: { en: "Dog bite", es: "Mordedura de perro" }, image: 8 },
  { amount: 2_800_000, caseType: { en: "Medical malpractice", es: "Negligencia médica" }, image: 10 },
];

const en = {
  title: "Injury Payout | Personal injury",
  /** Accessible name of every phone link. */
  callLabel: "Call {phone}",
  /** Language switch: the other language's name. */
  langName: "Español",
  getStarted: "Get started",
  startFree: "Get Started for Free",
  callPrompt: "Prefer to talk?",
  nav: { label: "Main", results: "Results", reviews: "Reviews", how: "How it works", faq: "FAQs" },
  hero: {
    kicker: "Free personal injury inquiry",
    titleLines: ["Injured? Find out", "if you could get"],
    titleHighlight: "a payout.",
    lead: "Medical bills and missed paychecks can add up fast. Tell us what happened to explore your options for compensation.",
    explore: "Explore past settlements",
  },
  trust: [
    { title: "Free to start", body: "No charge to inquire" },
    { title: "No obligation", body: "You decide what’s next" },
    { title: "Just a few minutes", body: "Three short steps" },
    { title: "English & Spanish", body: "Choose your language" },
  ],
  results: {
    kicker: "Past settlements",
    title: "What did these injury cases settle for?",
    sub: "Past settlements from our partner firm, Whyte Law, PLLC.",
    carousel: "carousel",
    group: "Settlements",
    keys: "Use the left and right arrow keys to browse",
    previous: "Previous settlement",
    next: "Next settlement",
    show: "Show",
    amountLabel: "Settlement amount",
    disclaimer: "Past results do not guarantee a similar outcome.",
    cta: "Could I Have a Case?",
  },
  reviews: {
    kicker: "Whyte Law, PLLC · Client reviews",
    title: "In their own words",
    count: "2,134 reviews · June 2026",
    items: [
      { name: "Michael Rodriguez", place: "Los Angeles, CA", caseType: "Car accident", quote: "They treated me like family from day one." },
      { name: "James Davis", place: "Phoenix, AZ", caseType: "Truck accident", quote: "…they handled everything while I focused on recovery." },
      { name: "Sarah Thompson", place: "Houston, TX", caseType: "Workplace injury", quote: "The attorneys here genuinely care about their clients…" },
    ],
    /** Note under the quotes; Spanish only, where the excerpts are translations. */
    origin: null as string | null,
  },
  injuries: {
    kicker: "Injury types",
    title: "What happened to you?",
    body: "Choose the closest match to start your free inquiry.",
    types: {
      car: "Car accident",
      truck: "Truck accident",
      work: "Injured at work",
      fall: "Slip, trip or fall",
      dog: "Dog bite",
      medical: "Medical mistake",
      other: "Something else",
    } satisfies Record<CategoryId, string>,
  },
  how: {
    kicker: "How it works",
    title: "From your first answer to a conversation.",
    steps: [
      { title: "Tell us what happened", body: "Choose the type of injury, when it happened and how to reach you." },
      { title: "Your inquiry is considered", body: "We may share your information with Whyte Law, PLLC for an independent review." },
      { title: "Discuss your options", body: "The firm may call to learn more. You decide whether to move forward." },
    ],
  },
  attorney: {
    kicker: "Our participating law firm",
    role: "Trial Attorney",
    bio: "Pierré represents people who have suffered serious injuries. His experience includes car accidents, medical malpractice and catastrophic injury cases.",
    credential: "Admitted to practice in Arizona",
  },
  faq: {
    kicker: "FAQs",
    title: "Straight answers before you start.",
    items: [
      { q: "How much does it cost?", a: "It’s free to submit an inquiry. You don’t have to hire an attorney. Before you decide to hire one, ask them to explain their fees and how case expenses are handled." },
      { q: "Who will contact me?", a: "Injury Payout may share your request with Whyte Law, PLLC. Someone from the firm may call to discuss what happened and whether they can help. Sending an inquiry does not mean the firm has accepted your case." },
      { q: "What could my case be worth?", a: "Medical bills, missed income and the impact on your daily life can all matter. Evidence, responsibility, insurance coverage and local law also play a part. The form does not give an instant estimate." },
      { q: "Is there a deadline to file a claim?", a: "Deadlines vary by state and type of case. Ask an attorney about the time limit that applies to you. Submitting an inquiry does not file a claim or stop a deadline." },
      { q: "How long could it take?", a: "Timing depends on your recovery, the evidence, negotiations and whether a lawsuit is needed. There’s no guaranteed timeline." },
      { q: "What if I already have an insurance offer?", a: "You can mention it in your inquiry, including whether you’ve signed or accepted anything. An attorney can explain what a release would mean for your options." },
      { q: "Can I submit my inquiry in Spanish?", a: "Yes. Select Español at the top of the page. You can switch languages at any step without losing your answers." },
      { q: "What if I already have an attorney?", a: "Let the team know if you already have an attorney for this matter. The firm’s ability to consider your inquiry depends on its policies and your circumstances." },
    ],
  },
  closing: {
    title: "Find out if you could get a payout.",
    body: "It’s free to start. There’s no obligation to hire an attorney.",
  },
  footer: {
    legal: "Attorney advertising. Injury Payout is a marketing service of Above All Enterprises, LLC, not a law firm. Submitting an inquiry does not create an attorney-client relationship.",
    addresses: [
      "Above All Enterprises, LLC · 1712 Pioneer Ave. Ste. 7000, Cheyenne, WY 82001",
      "Whyte Law, PLLC · 20987 N John Wayne Pkwy, Unit B104-108, Maricopa, AZ 85139",
    ],
    policies: { privacy: "Privacy", terms: "Terms of use", disclaimer: "Attorney advertising & disclosures" },
  },
};

export type LpCopy = typeof en;

const es: LpCopy = {
  title: "Injury Payout | Lesiones personales",
  callLabel: "Llamar al {phone}",
  langName: "English",
  getStarted: "Empezar",
  startFree: "Empezar gratis",
  callPrompt: "¿Prefiere hablar por teléfono?",
  nav: { label: "Principal", results: "Resultados", reviews: "Reseñas", how: "Cómo funciona", faq: "Preguntas" },
  hero: {
    kicker: "Consulta gratuita por lesiones",
    titleLines: ["¿Sufrió una lesión?", "Vea si podría recibir"],
    titleHighlight: "compensación.",
    lead: "Las facturas médicas y los días sin cobrar se acumulan rápido. Cuéntenos qué pasó para conocer sus opciones de compensación.",
    explore: "Ver acuerdos anteriores",
  },
  trust: [
    { title: "Empiece gratis", body: "Enviar la consulta es gratis" },
    { title: "Sin compromiso", body: "Usted decide cómo seguir" },
    { title: "Solo unos minutos", body: "Tres pasos sencillos" },
    { title: "Inglés y español", body: "Elija su idioma" },
  ],
  results: {
    kicker: "Acuerdos anteriores",
    title: "¿Por cuánto se resolvieron estos casos?",
    sub: "Acuerdos de nuestro bufete asociado, Whyte Law, PLLC.",
    carousel: "carrusel",
    group: "Acuerdos",
    keys: "Use las flechas izquierda y derecha para navegar",
    previous: "Acuerdo anterior",
    next: "Siguiente acuerdo",
    show: "Ver",
    amountLabel: "Monto del acuerdo",
    disclaimer: "Los resultados anteriores no garantizan un resultado similar.",
    cta: "¿Podría tener un caso?",
  },
  reviews: {
    kicker: "Whyte Law, PLLC · Reseñas de clientes",
    title: "En sus propias palabras",
    count: "2,134 reseñas · junio de 2026",
    items: [
      { name: "Michael Rodriguez", place: "Los Angeles, CA", caseType: "Accidente de auto", quote: "Me trataron como a alguien de la familia desde el primer día." },
      { name: "James Davis", place: "Phoenix, AZ", caseType: "Accidente de camión", quote: "…se encargaron de todo mientras yo me concentraba en recuperarme." },
      { name: "Sarah Thompson", place: "Houston, TX", caseType: "Lesión en el trabajo", quote: "A los abogados de aquí realmente les importan sus clientes…" },
    ],
    origin: "Extractos traducidos del inglés.",
  },
  injuries: {
    kicker: "Tipos de lesiones",
    title: "¿Qué le pasó?",
    body: "Elija la opción más cercana para empezar su consulta gratuita.",
    types: {
      car: "Accidente de auto",
      truck: "Accidente de camión",
      work: "Lesión en el trabajo",
      fall: "Resbalón o caída",
      dog: "Mordedura de perro",
      medical: "Error médico",
      other: "Otra causa",
    },
  },
  how: {
    kicker: "Cómo funciona",
    title: "De la primera respuesta a una conversación.",
    steps: [
      { title: "Cuéntenos qué pasó", body: "Indique el tipo de lesión, cuándo ocurrió y cómo podemos comunicarnos con usted." },
      { title: "Se evalúa su consulta", body: "Podemos compartir sus datos con Whyte Law, PLLC para una evaluación independiente." },
      { title: "Conozca sus opciones", body: "El bufete podría llamarle para conocer los detalles. Usted decide si quiere continuar." },
    ],
  },
  attorney: {
    kicker: "Nuestro bufete participante",
    role: "Abogado litigante",
    bio: "Pierré representa a personas que han sufrido lesiones graves. Su experiencia incluye accidentes de auto, negligencia médica y lesiones catastróficas.",
    credential: "Autorizado para ejercer en Arizona",
  },
  faq: {
    kicker: "Preguntas frecuentes",
    title: "Respuestas claras antes de empezar.",
    items: [
      { q: "¿Cuánto cuesta?", a: "Enviar su consulta es gratis. No tiene que contratar a un abogado. Antes de contratarlo, pídale que le explique sus honorarios y los gastos del caso." },
      { q: "¿Quién me va a contactar?", a: "Injury Payout puede compartir su consulta con Whyte Law, PLLC. Alguien del bufete podría llamarle para hablar de lo ocurrido y determinar si pueden ayudarle. Enviar la consulta no significa que hayan aceptado su caso." },
      { q: "¿Cuánto podría valer mi caso?", a: "Pueden influir sus gastos médicos, los ingresos perdidos y el impacto en su vida diaria. También importan las pruebas, la responsabilidad, el seguro y la ley aplicable. El formulario no calcula una cantidad." },
      { q: "¿Hay un plazo para presentar un reclamo?", a: "Los plazos varían según el estado y el tipo de caso. Consulte con un abogado sobre su plazo. Esta consulta no presenta un reclamo ni detiene ningún plazo." },
      { q: "¿Cuánto tiempo podría tomar?", a: "Depende de su recuperación, las pruebas, las negociaciones y si es necesario presentar una demanda. No hay un plazo garantizado." },
      { q: "¿Y si ya tengo una oferta del seguro?", a: "Puede indicar si recibió una oferta y si ya aceptó o firmó algo. Un abogado puede explicarle cómo una renuncia a futuros reclamos afectaría sus opciones." },
      { q: "¿Puedo enviar la consulta en español?", a: "Sí. Puede cambiar de idioma en cualquier paso sin perder las respuestas." },
      { q: "¿Y si ya tengo abogado?", a: "Avise al equipo si ya tiene representación en este asunto. La evaluación depende de sus circunstancias y las políticas del bufete." },
    ],
  },
  closing: {
    title: "Averigüe si podría recibir una compensación.",
    body: "Empezar es gratis. No tiene que contratar a un abogado.",
  },
  footer: {
    legal: "Publicidad de abogados. Injury Payout es un servicio de marketing de Above All Enterprises, LLC, no un bufete de abogados. Enviar una consulta no establece una relación abogado-cliente.",
    addresses: en.footer.addresses,
    policies: { privacy: "Privacidad", terms: "Condiciones de uso", disclaimer: "Publicidad y avisos legales" },
  },
};

export const lpCopy: Record<Locale, LpCopy> = { en, es };
