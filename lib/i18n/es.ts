import { licensedStatesText, siteConfig } from "@/lib/site";
import type { Dictionary } from "./en";

// Todo el texto en español. Same keys as en.ts: when English wording changes
// (including lib/site.ts and lib/contact.ts), update it here too.
// Never translated: names, companies, NMLS numbers, addresses, URLs, the
// D Magazine award title, and the STOP / HELP text-message keywords.
export const es: Dictionary = {
  common: {
    language: "Idioma",
    logoAlt: "One Nine Homes, Ray Corado, asesor hipotecario",
    ogAlt: "One Nine Homes – Ray Corado, asesor hipotecario",
    applyNow: "Solicitar ahora",
    viewLoanPrograms: "Ver programas de préstamos",
    learnMore: "Más información",
    call: "Llamar al",
    office: "Oficina",
    licensedIn: "Con licencia en",
    poweredBy: "Con el respaldo de",
    privacyPolicy: "Política de privacidad",
    termsOfUse: "Términos de uso",
    equalHousing: "Igualdad de Oportunidades en la Vivienda",
    lastUpdated: "Última actualización:",
    tagline: "Soluciones hipotecarias diseñadas en torno a sus metas.",
    hours: ["Lun – Vie: 8 AM – 5 PM", "Sáb: 8 AM – 2 PM", "Dom: Cerrado"],
    // Same terms as SMS_CONSENT_TEXT in lib/site.ts. STOP and HELP stay in
    // English: they are the keywords the messaging system recognizes.
    smsConsent:
      "Acepto recibir mensajes de texto SMS de One Nine Homes sobre mi consulta. La frecuencia de los mensajes varía. Pueden aplicarse tarifas de mensajes y datos. Responda STOP para dejar de recibirlos o HELP para obtener ayuda. El consentimiento no es una condición de compra.",
    rateDisclaimer:
      "Las tasas y los pagos que se muestran son solo ejemplos, no constituyen una oferta de crédito y pueden cambiar o no estar disponibles al momento del compromiso o del cierre. Todos los préstamos están sujetos a aprobación de crédito, evaluación de riesgo y disponibilidad del programa.",
    award: {
      alt: "D Magazine Best Mortgage Professional 2026",
      barShort: "D Magazine Best Mortgage Professional 2026",
      bar: "Reconocido como D Magazine Best Mortgage Professional 2026",
      footer:
        "Ray Corado fue reconocido como D Magazine Best Mortgage Professional en 2026.",
      footnote:
        "Premio otorgado por D Magazine, 2026. Basado en encuestas a suscriptores de D Magazine y a compradores recientes de vivienda.",
    },
  },

  meta: {
    home: {
      title: "One Nine Homes | Préstamos hipotecarios en español",
      description:
        "Soluciones hipotecarias diseñadas en torno a sus metas. Préstamos convencionales, FHA, VA, jumbo, refinanciamiento, DSCR y con estados de cuenta bancarios con Ray Corado, con el respaldo de West Capital Lending.",
    },
    about: {
      title: "Acerca de Ray Corado",
      description:
        "Conozca a Ray Corado, gerente de sucursal y originador de préstamos en One Nine Homes, con el respaldo de West Capital Lending. Más de 20 años en hipotecas y banca, servicio bilingüe y acceso a múltiples prestamistas mayoristas.",
    },
    contact: {
      title: "Contacte a One Nine Homes",
      description:
        "Hable con Ray Corado sobre comprar, refinanciar o invertir. Llame al +1 (972) 608-3563 o envíe un mensaje para una consulta gratuita.",
    },
    loanPrograms: {
      title: "Programas de préstamos",
      description:
        "Explore programas hipotecarios diseñados en torno a sus metas: préstamos convencionales, FHA, VA, jumbo, refinanciamiento, sobre el valor líquido de la vivienda, DSCR, con estados de cuenta bancarios, ITIN, Non-QM, para propiedades de inversión, de construcción y de rehabilitación.",
    },
    privacy: {
      title: "Política de privacidad",
      description:
        "Conozca cómo One Nine Homes recopila, usa y protege su información personal, incluidas las divulgaciones sobre mensajes SMS.",
    },
    terms: {
      title: "Términos de uso",
      description:
        "Términos de uso del sitio web de One Nine Homes, incluidos los términos de mensajería SMS.",
    },
    disclosures: {
      title: "Divulgaciones",
      description:
        "Divulgaciones sobre licencias y aviso de Texas sobre quejas de consumidores y fondo de recuperación de One Nine Homes.",
    },
    notFound: { title: "Página no encontrada" },
  },

  nav: {
    home: "Inicio",
    about: "Nosotros",
    loanPrograms: "Préstamos",
    contact: "Contacto",
    mortgageOptions: "Opciones hipotecarias",
    viewAll: "Ver todos los programas de préstamos →",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    mobileNav: "Navegación móvil",
  },

  footer: {
    quickLinks: "Enlaces rápidos",
    disclosures: "Divulgaciones y aviso de Texas",
    connect: "Conéctese con nosotros",
    verify:
      "Verifique las licencias en <nmls>NMLS Consumer Access (nmlsconsumeraccess.org)</nmls>. Consumidores de Texas: consulten nuestro <texas>aviso de Texas sobre quejas y fondo de recuperación</texas>.",
    poweredBy: "con el respaldo de",
    equalHousingAlt:
      "Logotipo de Igualdad de Oportunidades en la Vivienda (Equal Housing Opportunity)",
    rights: "Todos los derechos reservados.",
  },

  notFound: {
    eyebrow: "Error 404",
    title: "No encontramos esa página.",
    body: "Es posible que el enlace sea antiguo o esté mal escrito. Estos enlaces le ayudarán a continuar:",
  },

  home: {
    hero: {
      imageAlt: "Agente hipotecario y cliente revisando opciones de préstamos para vivienda",
      portraitAlt: "Ray Corado, asesor hipotecario",
      freeConsultation: "Consulta gratuita",
      title: "Soluciones hipotecarias diseñadas en torno a sus metas",
      body: "Desde su primera casa hasta su próxima propiedad de inversión, Ray Corado le ayuda a comparar opciones de financiamiento con orientación clara, una estructuración creativa del préstamo y más de 20 años de experiencia hipotecaria y bancaria.",
      points: [
        "¿Va a comprar su primera casa? Podemos trabajar con su agente inmobiliario o recomendarle uno.",
        "¿Quiere pagar deudas o mejorar su casa? Podemos ayudarle a evaluar opciones para usar de manera responsable el valor líquido de su vivienda.",
        "Desde la primera casa hasta propiedades de inversión, le ayudamos a comparar opciones de financiamiento con orientación clara.",
      ],
      talk: "Hable con Ray",
      disclaimer:
        "Todos los préstamos están sujetos a aprobación de crédito, evaluación de riesgo y disponibilidad del programa. Igualdad de Oportunidades en la Vivienda.",
    },
    offer: {
      title: "Devolvemos la esperanza de <hl>tener casa propia</hl>",
      body: "Permítanos acompañarle en la compra de su primera casa. Podemos trabajar con su agente inmobiliario o recomendarle uno.",
      carousel: "Lo que ofrecemos",
      carouselRole: "carrusel",
      slideRole: "diapositiva",
      slideOf: "{n} de {total}",
      previous: "Diapositiva anterior",
      next: "Diapositiva siguiente",
      select: "Seleccionar diapositiva",
      goTo: "Ir a la diapositiva {n}: {title}",
      slides: [
        {
          title: "Financiamiento de vivienda sin complicaciones",
          description:
            "Con más de 20 años de experiencia, Ray Corado y su equipo le ayudan a desenvolverse en el complejo mundo del financiamiento hipotecario, tanto si compra su primera casa como si es un inversionista inmobiliario experimentado.",
          details: [
            "Orientación experta pensada en sus necesidades",
            "Tasas competitivas y condiciones favorables",
            "Formación en análisis financiero y contabilidad",
            "Consulta gratuita: +1 (972) 608-3563",
          ],
          imageAlt: "Casa en miniatura y llaves sobre una mesa mientras dos personas se dan la mano",
        },
        {
          title: "Programas de préstamos a su medida",
          description:
            "Le acompañamos en cada paso para encontrar las mejores opciones de préstamo, ya sea que compre su primera casa o que aproveche el valor líquido de su propiedad como inversionista.",
          details: [
            "Préstamos convencionales: Freddie Mac, Fannie Mae",
            "Préstamos del gobierno: FHA y VA",
            "Tasas competitivas: tasa fija y tasa ajustable (ARM)",
            "Plazos claros y actualizaciones periódicas",
          ],
          imageAlt: "Casas modernas blancas de dos pisos con ventanas grandes",
        },
        {
          title: "Un proceso de compra sencillo",
          description:
            "Comprar una casa debe sentirse manejable. Le guiamos por un proceso claro y organizado, desde la primera conversación hasta la entrega de llaves.",
          details: [
            "01: Obtenga una carta de precalificación y conozca su presupuesto",
            "02: Elija su casa con su agente inmobiliario o con el nuestro",
            "03: Haga la oferta; nosotros le apoyamos con el financiamiento",
            "04: Cierre la compra y reciba sus llaves",
          ],
          imageAlt: "Familia sonriente de cuatro personas sentada en un sofá",
        },
        {
          title: "Aproveche el valor líquido de su vivienda",
          description:
            "Ya sea para pagar deudas o hacer mejoras en el hogar, aproveche el valor líquido de su vivienda para lograr sus objetivos: su próxima meta financiera comienza aquí.",
          details: [
            "Mejoras del hogar: piscina, cocina o baño",
            "Estudios en el extranjero: financie la universidad o su maestría",
            "Viajes y vacaciones: tómese un merecido descanso",
            "Pequeño negocio, bebé y adopción: haga crecer su familia",
          ],
          imageAlt: "Oficina abierta y luminosa con escritorios y sillas",
        },
      ],
      trust: [
        "Tasas competitivas",
        "Plazos claros",
        "Proceso seguro",
        "Con licencia en 11 estados",
      ],
      cta: "Obtenga su consulta gratuita",
      orCall: "O llame al",
    },
    programs: {
      eyebrow: "Nuestros programas de préstamos",
      title: "Encuentre la hipoteca adecuada para usted",
      body: "Con más de 20 años de experiencia, ayudamos a compradores de primera vivienda y a inversionistas experimentados a encontrar el préstamo adecuado, con orientación experta, tasas competitivas y un compromiso con su éxito.",
      learnMoreAbout: "Más información sobre {name}",
    },
    programCards: {
      frm: "Hipotecas convencionales de tasa fija (FRM)",
      arm: "Hipotecas de tasa ajustable (ARM)",
      "dscr-loans": "Préstamos DSCR",
      "bank-statement-loans": "Préstamos con estados de cuenta bancarios (BSL)",
      refinance: "Préstamos de refinanciamiento hipotecario",
      "fha-loans": "Préstamos hipotecarios FHA",
      "va-home-loans": "Préstamos hipotecarios VA",
      "jumbo-loans": "Préstamos jumbo",
      "home-equity-loans": "Préstamos sobre el valor líquido de la vivienda",
      "rehab-loans": "Préstamos hipotecarios de rehabilitación",
    },
    whatWeDo: {
      eyebrow: "Lo que hacemos",
      title: "Claridad para lo complicado.",
      items: [
        {
          title: "Préstamos estructurados a su medida",
          description:
            "Convertimos productos hipotecarios complejos en opciones sencillas, una al lado de la otra, para que compare las condiciones con confianza.",
          imageAlt: "Computadora portátil con gráficas sobre una mesa de conferencias de noche",
        },
        {
          title: "Orientación basada en el mercado",
          description:
            "Nuestros asesores siguen a diario las tendencias de las tasas y los cambios en el mercado de préstamos, y los convierten en consejos sobre el momento oportuno que realmente le ayudan.",
          imageAlt: "Dos personas revisando documentos hipotecarios junto a una casa en miniatura y una calculadora",
        },
        {
          title: "Aprobaciones simplificadas",
          description:
            "Desde la precalificación hasta el cierre, simplificamos el papeleo y mantenemos su solicitud en marcha sin vueltas innecesarias.",
          imageAlt: "Apretón de manos entre una casa en miniatura y un contrato firmado",
        },
      ],
    },
    journey: {
      title: "¿Damos el primer paso?",
      body: "Permítanos ayudarle a avanzar con confianza en el proceso hipotecario.",
    },
    faq: {
      eyebrow: "Las buenas preguntas son bienvenidas",
      title: "Aclaremos sus dudas.",
      body: "¿Todavía tiene preguntas? Para eso estamos. Comuníquese con nosotros y lo conversamos.",
      items: [
        {
          q: "¿Cuánto puedo pagar por una casa?",
          a: "La cantidad con la que se sienta cómodo depende de sus ingresos, deudas, pago inicial, crédito, impuestos, seguro y metas. Analizamos el panorama completo antes de recomendarle un camino.",
        },
        {
          q: "¿Cuánto debo dar de pago inicial?",
          a: "No hay una respuesta única para todos. Algunos programas permiten un pago inicial más bajo, mientras que dar un pago inicial mayor puede reducir su pago mensual o el seguro hipotecario.",
        },
        {
          q: "¿Consultar las tasas afectará mi crédito?",
          a: "Una conversación y un cálculo aproximado no requieren una consulta formal de crédito (hard inquiry). Si decide seguir adelante, le explicaremos cada paso antes de darlo.",
        },
        {
          q: "¿Cuánto tarda el proceso?",
          a: "Cada préstamo es diferente, pero nuestro equipo mantiene el proceso organizado, con etapas claras y comunicación proactiva desde la solicitud hasta el cierre.",
        },
      ],
    },
  },

  calculator: {
    badge: "Cálculo rápido",
    title: "Vea su panorama mensual.",
    intro:
      "Ajuste las cifras para explorar un pago estimado de capital e intereses, y cómo evolucionan su saldo y el valor líquido de su vivienda con el tiempo.",
    homePrice: "Precio de la vivienda",
    downPayment: "Pago inicial",
    interestRate: "Tasa de interés (%)",
    sampleRate: "Ejemplo, no es oferta",
    loanTerm: "Plazo del préstamo",
    years: "{n} años",
    rateHelp: "Ingrese una tasa entre {min}% y {max}%.",
    rateInvalid: "El cálculo sigue usando {rate}%.",
    veteran: "Soy veterano o miembro del servicio militar",
    vaNote:
      "Los préstamos VA normalmente permiten un pago inicial de 0% y no tienen seguro hipotecario mensual, por lo que este cálculo lo elimina. La tarifa de financiamiento del VA, que se paga una sola vez, no está incluida.",
    vaFeeSame:
      "Tarifa estimada con este pago inicial: {fee} ({pct}% del préstamo). Algunos veteranos están exentos.",
    vaFeeSplit:
      "Tarifa estimada con este pago inicial: {fee} ({pct}%) para el primer uso, o {fee2} ({pct2}%) después del primer uso. Algunos veteranos están exentos.",
    estimatedPayment: "Pago mensual estimado",
    withPmi: "Capital, intereses y PMI estimado",
    withoutPmi: "Capital e intereses, antes de impuestos y seguro",
    principalInterest: "Capital e intereses",
    estPmi: "PMI est.",
    loanAmount: "Monto del préstamo",
    balanceTitle: "Saldo e intereses totales a lo largo del tiempo",
    yearShort: "Año {n}",
    remainingBalance: "Saldo restante",
    cumulativeInterest: "Intereses acumulados",
    lifetimeTitle: "Lo que realmente pagará durante la vida del préstamo",
    principalLower: "capital",
    principal: "Capital",
    totalInterest: "Intereses totales",
    cta: "Obtenga una cotización personalizada",
    disclaimer:
      "Los cálculos son solo ilustrativos y no incluyen impuestos sobre la propiedad, seguro de vivienda, cuotas de la asociación de propietarios (HOA) ni la tarifa de financiamiento del VA. Las tasas que se muestran son ejemplos, no constituyen una oferta de crédito y pueden cambiar o no estar disponibles al momento del compromiso o del cierre. Todos los préstamos están sujetos a aprobación de crédito.",
  },

  about: {
    heroPortraitAlt:
      "Ray Corado, gerente de sucursal y originador de préstamos en One Nine Homes",
    heroTitle: "Su socio de confianza en el <hl>financiamiento de vivienda.</hl>",
    eyebrow: "Acerca de One Nine Homes",
    title: "El equipo ideal para su préstamo",
    body: "Le damos la bienvenida a One Nine Homes, con el respaldo de West Capital Lending, donde su éxito financiero es nuestra máxima prioridad. Como equipo experimentado de profesionales en préstamos, nos apasiona ayudar a las personas a alcanzar sus metas financieras mediante soluciones de préstamo personalizadas.",
    whyEyebrow: "Por qué elegirnos",
    whyTitle: "Financiamiento de vivienda sin complicaciones, pensado en sus necesidades.",
    why: [
      { title: "Soluciones de préstamo a su medida", body: "Trabajamos de cerca con usted para identificar el producto de préstamo adecuado que cumpla con sus objetivos financieros." },
      { title: "Tasas competitivas", body: "Nos esforzamos por ofrecer tasas de interés competitivas para mantener sus pagos mensuales manejables." },
      { title: "Proceso de aprobación organizado", body: "Mantenemos su solicitud organizada y en marcha, con próximos pasos claros en cada etapa." },
      { title: "Comunicación transparente", body: "Le mantenemos informado durante todo el proceso del préstamo, respondemos sus preguntas y le damos actualizaciones periódicas." },
      { title: "Servicio al cliente excepcional", body: "Nuestro amable equipo siempre está disponible para brindarle apoyo y orientación, incluso después del desembolso de su préstamo." },
    ],
    getStarted: "Comience hoy",
    licensedStates: "Estados con licencia",
    contactUs: "Contáctenos",
    numbersEyebrow: "En cifras",
    numbersTitle: "Por qué nos eligen",
    values: [
      { title: "D Magazine Best 2026", description: "Ray Corado fue reconocido como D Magazine Best Mortgage Professional en 2026." },
      { title: "Más de 20 años", description: "Más de dos décadas de experiencia bancaria e hipotecaria." },
      { title: "Licencia en 11 estados", description: "Con licencia en AZ, CA, CO, FL, MD, MI, PA, TN, TX, VA y WA. NMLS #1848722." },
      { title: "Múltiples prestamistas mayoristas", description: "Acceso a una variedad de prestamistas y programas a través de West Capital Lending, NMLS #1566096." },
    ],
    programsBody: "Ya sea que compre su primera casa o que refinancie, tenemos una solución.",
    teamEyebrow: "Conozca a su asesor de préstamos",
    teamTitle: "Expertos en quienes puede confiar",
    memberTitle: "Gerente de sucursal y originador de préstamos",
    memberBio:
      "Ray Corado aporta más de 20 años de experiencia bancaria e hipotecaria a One Nine Homes, con el respaldo de West Capital Lending. Como gerente de sucursal y originador de préstamos, ayuda a compradores, a quienes refinancian y a inversionistas inmobiliarios a encontrar financiamiento gracias al acceso a múltiples prestamistas mayoristas. Ray es bilingüe y trabaja de cerca con sus clientes en préstamos para propiedades de inversión y casos de préstamos especializados. Reconocido como D Magazine Best Mortgage Professional en 2026. Con licencia en: AZ, CA, CO, FL, MD, MI, PA, TN, TX, VA, WA.",
    ctaBody:
      "Permita que One Nine Homes le ayude a avanzar con confianza en el proceso hipotecario. Contáctenos hoy y descubra cómo podemos ayudarle a alcanzar sus metas financieras.",
  },

  loanPrograms: {
    eyebrow: "Explore sus opciones",
    title: "Programas de préstamos con un <hl>camino claro.</hl>",
    all: "Todos los programas de préstamos",
    talk: "Hable con Ray",
    guidanceTitle: "Orientación cuidadosa.",
    guidanceBody:
      "Le explicaremos los detalles antes de que tome una decisión y trabajamos para que su cierre se mantenga dentro del calendario previsto.",
    closerLook: "Más de cerca",
    madeClear: "{title}, explicado con claridad.",
    fitEyebrow: "Puede ser para usted si es uno de estos casos",
    fitTitle: "Pensado para la vida real.",
    processEyebrow: "Un proceso más sencillo",
    processTitle: "De la primera pregunta a las llaves.",
    steps: [
      {
        title: "Hable con Ray",
        description:
          "Una consulta gratuita para entender sus metas, presupuesto y plazos: en línea, por teléfono o por correo electrónico.",
      },
      {
        title: "Obtenga su precalificación",
        description:
          "Le ayudamos a determinar cuánto puede pagar y a encontrar un programa de préstamo que se ajuste a su perfil y a sus metas.",
      },
      {
        title: "Cierre con confianza",
        description:
          "Le guiamos en cada detalle, desde la solicitud hasta el cierre.",
      },
    ],
    testimonialDisclosure:
      "Los testimonios reflejan la experiencia de clientes individuales y no garantizan resultados futuros. Su experiencia puede ser diferente.",
    testimonialTranslated: "Testimonios traducidos del inglés.",
    startConversation: "Inicie una conversación",
  },

  contact: {
    eyebrow: "Comuníquese con nosotros",
    title: "Devolvemos la esperanza de",
    titleHighlight: "tener casa propia.",
    body: "Permítanos acompañarle en la compra de su primera casa, o aproveche el valor líquido de su vivienda para lograr sus metas. Hacemos que parezca fácil.",
    startEyebrow: "Inicie una conversación",
    startTitle: "Cuéntenos cuál es su <hl>próximo paso.</hl>",
    startBody:
      "Con más de 20 años de experiencia, le acompañaremos en cada paso para encontrar las mejores opciones de préstamo y obtener las condiciones más favorables.",
    call: "Llamar",
    text: "Mensaje",
    email: "Correo",
    schedule: "Cita",
    followUs: "Síganos",
    sent: {
      eyebrow: "Mensaje enviado",
      title: "Gracias por comunicarse con nosotros.",
      body: "Recibimos su mensaje y nos comunicaremos pronto con usted para continuar la conversación.",
      appEyebrow: "Un paso más",
      appTitle: "Presione enviar en su aplicación de correo.",
      appBody:
        "Abrimos su aplicación de correo con su mensaje ya escrito. No se envía hasta que usted presione enviar. Si no se abrió nada, llame al <phone></phone> o escriba a <email></email>.",
      again: "Enviar otro mensaje",
    },
    form: {
      firstName: "Nombre *",
      firstNameHint: "Juan",
      lastName: "Apellido *",
      lastNameHint: "Pérez",
      email: "Correo electrónico *",
      emailHint: "juan@example.com",
      phone: "Número de teléfono *",
      intent: "¿Qué está explorando? *",
      selectOne: "Seleccione una opción",
      intents: {
        Purchase: "Comprar una casa",
        Refinance: "Refinanciar",
        "Home Equity": "Valor líquido de la vivienda / retiro de efectivo",
        "FHA Loan": "Préstamo FHA",
        "VA Loan": "Préstamo VA",
        "Jumbo Loan": "Préstamo jumbo",
        "Investment Property": "Propiedad de inversión",
        "Rehab Loan": "Préstamo de rehabilitación / renovación",
        "General Questions": "Todavía no lo sé",
      },
      message: "Cuéntenos un poco más *",
      messageHint: "Cuéntenos sobre sus necesidades hipotecarias...",
      sensitive:
        "No incluya en este formulario su número de Seguro Social, datos de cuentas bancarias ni detalles de documentos; se los solicitaremos de forma segura después de comunicarnos con usted.",
      seeOur:
        "Consulte nuestra <privacy>Política de privacidad</privacy> y nuestros <terms>Términos de uso</terms>.",
      send: "Enviar mi mensaje",
      sending: "Enviando...",
      secure: "Su información se transmite de forma segura.",
    },
    errors: {
      required: "Complete todos los campos obligatorios.",
      email: "Ingrese una dirección de correo electrónico válida.",
      phone: "Ingrese un número de teléfono válido, incluido el código de área.",
    },
    sendFailed:
      "No pudimos enviar su mensaje. Llame al {phone} o escriba a {email}.",
    fieldErrors: {
      required: "Complete este campo.",
      select: "Seleccione una opción de la lista.",
      email: "Ingrese una dirección de correo electrónico válida.",
    },
    mail: {
      subject: "Consulta desde el sitio web:",
      name: "Nombre",
      email: "Correo electrónico",
      phone: "Teléfono",
      exploring: "Interés",
      smsConsent: "Consentimiento para SMS",
      yes: "Sí",
      no: "No",
    },
  },

  legal: {
    eyebrow: "Información legal",
    questions: "¿Preguntas? Contáctenos",
    licensing: "Licencias",
  },

  terms: {
    smsTitle: "Términos de mensajería SMS",
    smsIntro:
      "La casilla de consentimiento para SMS de nuestro formulario de contacto dice, textualmente:",
    seePrivacy: "Consulte nuestra <a>Política de privacidad</a>.",
  },

  disclosures: {
    verify:
      "Verifique las licencias en <a>www.nmlsconsumeraccess.org</a>. Igualdad de Oportunidades en la Vivienda.",
    texasTitle: "Aviso de Texas sobre quejas de consumidores y fondo de recuperación",
    texas1:
      "Los consumidores que deseen presentar una queja contra una compañía o un originador de préstamos hipotecarios residenciales deben completar y enviar un formulario de queja al Departamento de Ahorros y Préstamos Hipotecarios de Texas (Texas Department of Savings and Mortgage Lending), 2601 North Lamar, Suite 201, Austin, Texas 78705. Los formularios de queja y las instrucciones pueden obtenerse en el sitio web del departamento en <a>www.sml.texas.gov</a>. Hay una línea gratuita de atención al consumidor disponible en el 1-877-276-5550.",
    texas2:
      "El departamento mantiene un fondo de recuperación para efectuar pagos por ciertos daños reales de gastos de su propio bolsillo sufridos por prestatarios y causados por actos de originadores de préstamos hipotecarios residenciales con licencia. Una solicitud escrita de reembolso del fondo de recuperación debe presentarse ante el departamento y ser investigada por este antes del pago de una reclamación. Para obtener más información sobre el fondo de recuperación, consulte el sitio web del departamento en www.sml.texas.gov.",
  },

  privacy: {
    title: "Su privacidad <hl>es importante</hl>",
    body: "Conozca cómo One Nine Homes recopila, usa y protege su información personal.",
    updated: "15 de diciembre de 2026",
    readTerms: "Lea nuestros <a>Términos de uso</a>.",
    questionsTitle: "¿Tiene preguntas?",
    questionsBody:
      "Estamos aquí para ayudarle. Contáctenos en cualquier momento si tiene inquietudes relacionadas con la privacidad.",
    contactUs: "Contáctenos",
    sections: {
      introduction: {
        title: "Introducción",
        content: "En One Nine Homes, su privacidad es importante para nosotros. Esta Política de privacidad describe cómo recopilamos, usamos y protegemos su información personal, incluidas las divulgaciones sobre SMS que exige la ley. Al usar nuestro sitio web o nuestros servicios, usted acepta las prácticas descritas en esta política.",
      },
      collect: {
        title: "Información que recopilamos",
        content: "Podemos recopilar información personal cuando usted visita nuestro sitio web, completa formularios o se comunica con nosotros. Esto puede incluir:",
        list: [
          "Nombre",
          "Dirección de correo electrónico",
          "Número de teléfono",
          "Cualquier información adicional proporcionada mediante formularios web",
        ],
      },
      use: {
        title: "Cómo usamos su información",
        content: "Su información se usa para los siguientes fines:",
        list: [
          "Para prestar y mejorar nuestros servicios",
          "Para comunicarnos con usted sobre sus consultas o transacciones",
          "Para enviar mensajes SMS sobre su consulta, solo si marca la casilla de consentimiento para SMS",
        ],
        note: "Los mensajes SMS se envían solo si usted marca la casilla de consentimiento para SMS en nuestro formulario de contacto. El consentimiento no es una condición de compra. La frecuencia de los mensajes puede variar.",
      },
      sms: {
        title: "Divulgación sobre SMS",
        content: "Los mensajes SMS se envían solo a las personas que marcan la casilla de consentimiento para SMS en nuestro formulario de contacto y hacen clic en “Enviar mi mensaje”. Esa casilla dice, textualmente:",
      },
      sharing: {
        title: "Divulgación a terceros",
        content: "No compartimos sus datos con terceros para fines de marketing o promocionales. Si se comparte algún dato con terceros, se excluirán los datos de aceptación y el consentimiento para mensajes de texto. Los datos de aceptación de mensajes de texto no se comparten con terceros bajo ninguna circunstancia.",
      },
      rights: {
        title: "Sus derechos",
        content: "Usted tiene derecho a:",
        list: [
          "Acceder a sus datos personales y solicitar una copia de ellos.",
          "Dejar de recibir mensajes SMS en cualquier momento.",
          "Solicitar correcciones de su información personal.",
          "Solicitar la eliminación de sus datos personales cuando la ley lo permita.",
        ],
      },
      security: {
        title: "Seguridad de los datos",
        content: "Implementamos medidas de seguridad sólidas para proteger su información personal contra el acceso, la alteración, la divulgación o la destrucción no autorizados. Nos enorgullecen los controles y protocolos de seguridad de nuestros sistemas internos.",
      },
      updates: {
        title: "Actualizaciones de la Política de privacidad",
        content: "Esta política puede actualizarse periódicamente para reflejar cambios en nuestras prácticas o en los requisitos legales. La versión más reciente estará siempre disponible en nuestro sitio web.",
      },
      contact: {
        title: "Información de contacto",
        content: "Si tiene preguntas o inquietudes sobre esta Política de privacidad, comuníquese con nosotros:",
      },
      consent: {
        title: "Consentimiento",
        content: "Al usar nuestro sitio web y nuestros servicios, usted reconoce que ha leído y entendido esta Política de privacidad y que acepta sus términos.",
      },
      accessibility: {
        title: "Acceso a la Política de privacidad",
        content: "Puede acceder a nuestra Política de privacidad mediante el enlace que aparece en todo formulario que requiera información personal o un número de teléfono.",
      },
      licensing: {
        title: "Licencias y NMLS",
        content: `One Nine Homes está comprometida con préstamos transparentes y que cumplen con las normas. Ray Corado, NMLS #${siteConfig.nmls}. Con licencia en: ${licensedStatesText}. Con el respaldo de West Capital Lending, NMLS #${siteConfig.companyNmls}. Igualdad de Oportunidades en la Vivienda.`,
      },
    },
  },
};
