// app/data/loanPrograms.es.ts
// Spanish text for app/data/loanPrograms.ts, matched by slug. Percentages,
// requirements and program names must always say the same as the English file.

export type LoanProgramText = {
  title: string;
  accent: string;
  description: string;
  overview: string;
  benefits: string[];
  idealFor: string[];
};

export const loanProgramsEs: Record<string, LoanProgramText> = {
  // ============================================================
  // COMPRA
  // ============================================================
  "conventional-loans": {
    title: "Préstamos convencionales",
    accent: "Sin seguro del gobierno",
    description:
      "Hipotecas convencionales de tasa fija y de tasa ajustable para compradores con buen crédito e ingresos documentados. Sin seguro del gobierno.",
    overview:
      "Los préstamos convencionales son hipotecas que no están aseguradas ni garantizadas por una agencia del gobierno. Muchos préstamos convencionales se venden a Fannie Mae o Freddie Mac después del cierre; esas agencias compran o garantizan los préstamos que reúnen los requisitos, pero no todos los préstamos convencionales cumplen con sus pautas. Hay opciones de tasa fija y de tasa ajustable. Los requisitos de pago inicial mínimo y de seguro hipotecario dependen del programa específico y de su perfil de crédito, y se los explicaremos antes de que presente su solicitud.",
    benefits: [
      "Opciones de tasa fija y de tasa ajustable disponibles",
      "Las opciones de pago inicial varían según el programa y el perfil de crédito",
      "Puede requerirse PMI cuando el pago inicial es inferior al 20%",
      "Las penalidades por pago anticipado varían según el prestamista y el programa",
      "Sin seguro del gobierno",
    ],
    idealFor: [
      "Compradores con ingresos estables y documentados",
      "Compradores con distintos montos de pago inicial",
      "Propietarios que refinancian un préstamo convencional",
      "Prestatarios que desean opciones de tasa fija o ajustable",
    ],
  },
  "fha-loans": {
    title: "Préstamos FHA",
    accent: "Con seguro del gobierno",
    description:
      "Hipotecas aseguradas por la FHA para compradores que reúnen los requisitos. Hay una opción de pago inicial del 3.5% para prestatarios que cumplen con las pautas de la FHA; se aplica seguro hipotecario.",
    overview:
      "Los préstamos FHA están asegurados por la Administración Federal de Vivienda (Federal Housing Administration). Los prestatarios que reúnan los requisitos pueden calificar con un pago inicial desde el 3.5%, sujeto a las pautas de crédito y de evaluación de riesgo de la FHA. Se aplican primas de seguro hipotecario de la FHA, tanto una prima inicial como una prima anual, y los préstamos FHA generalmente se limitan a residencias principales ocupadas por el propietario. Los límites de préstamo varían según el condado y HUD los fija cada año. Revisaremos su elegibilidad y los límites vigentes antes de que presente su solicitud.",
    benefits: [
      "Pago inicial del 3.5% disponible para prestatarios que reúnan los requisitos",
      "Se aplican primas de seguro hipotecario de la FHA (inicial y anual)",
      "Pautas de crédito establecidas por la FHA; la elegibilidad varía según el prestatario",
      "Generalmente limitado a residencias principales ocupadas por el propietario",
      "Los límites de préstamo varían según el condado",
    ],
    idealFor: [
      "Compradores de primera vivienda que cumplen con las pautas de la FHA",
      "Prestatarios con un pago inicial limitado",
      "Compradores que vivirán en su residencia principal",
      "Prestatarios cuyo perfil de crédito se ajusta a la evaluación de riesgo de la FHA",
    ],
  },
  "va-home-loans": {
    title: "Préstamos hipotecarios VA",
    accent: "Para veteranos elegibles",
    description:
      "Hipotecas respaldadas por el VA para veteranos, miembros del servicio activo y cónyuges sobrevivientes que reúnan los requisitos. Es posible que haya opción sin pago inicial; puede aplicarse una tarifa de financiamiento.",
    overview:
      "Los préstamos VA están garantizados por el Departamento de Asuntos de los Veteranos de EE. UU. (U.S. Department of Veterans Affairs) y están disponibles para veteranos, miembros del servicio activo, miembros de la Guardia Nacional y de la Reserva que reúnan los requisitos, y para algunos cónyuges sobrevivientes. Es posible que los prestatarios con suficiente derecho al beneficio (entitlement) puedan comprar sin pago inicial, sujeto a las condiciones del prestamista y del VA. Puede aplicarse una tarifa de financiamiento del VA (ciertos veteranos están exentos) y, aunque los préstamos VA no requieren seguro hipotecario mensual, se siguen aplicando otros costos, como impuestos y seguro de vivienda. Le ayudaremos a obtener su Certificado de Elegibilidad y a confirmar su derecho al beneficio.",
    benefits: [
      "Es posible que haya opción sin pago inicial con suficiente derecho al beneficio",
      "No se requiere seguro hipotecario mensual",
      "Puede aplicarse la tarifa de financiamiento del VA; algunos veteranos están exentos",
      "Garantizado por el Departamento de Asuntos de los Veteranos de EE. UU.",
      "Se requiere Certificado de Elegibilidad",
    ],
    idealFor: [
      "Veteranos y miembros del servicio activo que reúnan los requisitos",
      "Miembros de la Guardia Nacional y de la Reserva",
      "Algunos cónyuges sobrevivientes de miembros del servicio elegibles",
      "Prestatarios con suficiente derecho al beneficio del VA",
    ],
  },
  "jumbo-loans": {
    title: "Préstamos jumbo",
    accent: "Por encima de los límites conformes",
    description:
      "Financiamiento por encima de los límites de préstamos conformes para viviendas de mayor valor. La elegibilidad, las reservas y la documentación varían según el programa.",
    overview:
      "Los préstamos jumbo son hipotecas que superan los límites de préstamos conformes fijados por Fannie Mae y Freddie Mac. Como no se venden a esas agencias, cada prestamista establece sus propias pautas para préstamos jumbo, lo que significa que el pago inicial, los requisitos de reservas, el tipo de propiedad y la documentación varían considerablemente según el programa. Algunos programas jumbo permiten el financiamiento para inversionistas y otros no. Compararemos las opciones jumbo y le ayudaremos a confirmar qué programa se ajusta a su situación financiera.",
    benefits: [
      "Financiamiento por encima de los límites de préstamos conformes",
      "Opciones de tasa fija y ajustable (varían según el prestamista)",
      "La elegibilidad y el tipo de propiedad varían según el programa",
      "Los requisitos de reservas y documentación varían según el prestamista",
      "El financiamiento para inversionistas no está disponible en todos los programas jumbo",
    ],
    idealFor: [
      "Compradores de residencias principales de mayor valor",
      "Prestatarios con reservas y documentación sólidas",
      "Propietarios que refinancian una propiedad de mayor valor",
      "Compradores cuyo monto de préstamo supera los límites conformes",
    ],
  },

  // ============================================================
  // REFINANCIAMIENTO
  // ============================================================
  refinance: {
    title: "Préstamos de refinanciamiento hipotecario",
    accent: "Tasa · Plazo · Retiro de efectivo",
    description:
      "Refinancie para cambiar su tasa o plazo, o para acceder al valor líquido de su vivienda. Se aplican costos de cierre y el costo total durante la vida del préstamo puede aumentar.",
    overview:
      "Refinanciar reemplaza su hipoteca actual por una nueva. Entre los motivos comunes están reducir la tasa, cambiar el plazo o acceder al valor líquido de la vivienda mediante un refinanciamiento con retiro de efectivo (cash-out). Todo refinanciamiento tiene costos de cierre, y que le ahorre dinero depende de cuánto tiempo permanezca en la casa; antes de que decida, revisaremos con usted un análisis del punto de equilibrio. Los refinanciamientos con retiro de efectivo pueden estar sujetos a normas específicas de cada estado (incluido Texas). Las penalidades por pago anticipado, cuando existen, varían según el prestamista y el programa.",
    benefits: [
      "Cambie su tasa de interés o el plazo del préstamo",
      "Opciones con retiro de efectivo para acceder al valor líquido",
      "Análisis del punto de equilibrio antes de seguir adelante",
      "Se aplican costos de cierre; el costo total durante la vida del préstamo puede aumentar",
      "Pueden aplicarse normas específicas de cada estado (incluido Texas)",
    ],
    idealFor: [
      "Propietarios que evalúan una tasa más baja",
      "Prestatarios que desean cambiar el plazo",
      "Propietarios que consideran un refinanciamiento con retiro de efectivo",
      "Prestatarios que planean quedarse el tiempo suficiente para alcanzar el punto de equilibrio",
    ],
  },
  "home-equity-loans": {
    title: "Préstamos sobre el valor líquido de la vivienda",
    accent: "Garantizados con su casa",
    description:
      "Préstamos de tasa fija sobre el valor líquido de la vivienda, HELOC y refinanciamientos con retiro de efectivo, garantizados con su casa. La disponibilidad de productos varía.",
    overview:
      "Este tipo de financiamiento le permite pedir prestado con el respaldo del valor líquido de su vivienda. Las opciones principales son un préstamo de tasa fija sobre el valor líquido (una suma global con tasa y plazo fijos), una línea de crédito sobre el valor líquido de la vivienda (HELOC, que es una línea renovable) y un refinanciamiento con retiro de efectivo (que reemplaza su primera hipoteca por una mayor). Las tres están garantizadas con su casa, lo que significa que su casa está en riesgo si no puede pagar. Texas tiene normas específicas para este tipo de préstamos. Confirmaremos qué productos están disponibles para usted y le explicaremos las ventajas y desventajas.",
    benefits: [
      "Opción de préstamo de tasa fija sobre el valor líquido (suma global)",
      "Opción de HELOC (línea renovable) donde esté disponible",
      "Opción de refinanciamiento con retiro de efectivo (reemplaza la primera hipoteca)",
      "Garantizado con su casa; la casa está en riesgo si no se paga",
      "Pueden aplicarse normas específicas de Texas",
    ],
    idealFor: [
      "Propietarios con un valor líquido considerable",
      "Prestatarios que entienden el riesgo de una deuda garantizada",
      "Propietarios que comparan préstamo, HELOC y retiro de efectivo",
      "Prestatarios cuyas metas justifican el riesgo",
    ],
  },

  // ============================================================
  // INVERSIONISTAS / TRABAJADORES POR CUENTA PROPIA
  // ============================================================
  "dscr-loans": {
    title: "Préstamos DSCR",
    accent: "Califique con el flujo de efectivo",
    description:
      "Financiamiento para propiedades de inversión que califica según el flujo de efectivo de la renta de la propiedad en lugar de sus ingresos personales. Non-QM.",
    overview:
      "Un préstamo DSCR califica una propiedad de inversión según su índice de cobertura del servicio de la deuda (DSCR), es decir, los ingresos de renta de la propiedad en relación con su pago hipotecario. Son productos Non-QM (hipotecas no calificadas), sin seguro del gobierno, y las pautas varían según el prestamista. Los préstamos DSCR pueden ser adecuados para inversionistas inmobiliarios que desean crecer sin depender de documentación de ingresos W-2, pero las tasas, las reservas y las condiciones de pago anticipado deben revisarse con cuidado en cada programa.",
    benefits: [
      "Califica según el flujo de efectivo de la propiedad, no según los ingresos personales",
      "Producto Non-QM; sin seguro del gobierno",
      "Las pautas, tasas y condiciones varían según el prestamista",
      "Pueden aplicarse penalidades por pago anticipado según el programa",
      "Disponible para ciertos tipos de propiedades de inversión",
    ],
    idealFor: [
      "Inversionistas inmobiliarios con propiedades que generan flujo de efectivo",
      "Prestatarios que trabajan por cuenta propia con ingresos sólidos de sus propiedades",
      "Inversionistas que compran propiedades de renta",
      "Prestatarios cuya documentación de ingresos no se ajusta a las pautas convencionales",
    ],
  },
  "bank-statement-loans": {
    title: "Préstamos con estados de cuenta bancarios",
    accent: "Para quienes trabajan por cuenta propia",
    description:
      "Califique con estados de cuenta bancarios en lugar de declaraciones de impuestos: una opción Non-QM para prestatarios que trabajan por cuenta propia y dueños de negocios.",
    overview:
      "Los préstamos con estados de cuenta bancarios son productos Non-QM (hipotecas no calificadas) que permiten a los prestatarios que trabajan por cuenta propia documentar sus ingresos con estados de cuenta en lugar de declaraciones de impuestos. Los períodos de los estados de cuenta (comúnmente 12 o 24 meses), los tipos de cuenta aceptados y los métodos de cálculo varían según el prestamista. No tienen seguro del gobierno, y las tasas y condiciones varían; le ayudaremos a comparar programas y a reunir los estados de cuenta que exige cada prestamista.",
    benefits: [
      "Ingresos documentados con estados de cuenta bancarios",
      "Producto Non-QM; sin seguro del gobierno",
      "Los períodos de los estados de cuenta y los métodos de cálculo varían según el prestamista",
      "Las tasas y condiciones varían según el prestamista",
      "Disponible para compra y refinanciamiento",
    ],
    idealFor: [
      "Prestatarios que trabajan por cuenta propia",
      "Dueños de negocios cuyas declaraciones de impuestos no reflejan todos sus ingresos",
      "Contratistas con formulario 1099 y trabajadores independientes",
      "Prestatarios que califican para programas Non-QM",
    ],
  },
  "itin-loans": {
    title: "Préstamos ITIN",
    accent: "Declare con un ITIN",
    description:
      "Financiamiento hipotecario Non-QM para prestatarios que declaran impuestos con un Número de Identificación Personal del Contribuyente (ITIN).",
    overview:
      "Los préstamos ITIN son productos Non-QM (hipotecas no calificadas) diseñados para prestatarios que declaran impuestos con un ITIN en lugar de un número de Seguro Social. Los requisitos de pago inicial, documentación y verificación de ingresos varían según el prestamista; normalmente se exigen pagos iniciales más altos y documentación adicional. Le explicaremos lo que requiere cada programa para que sepa exactamente qué esperar.",
    benefits: [
      "Financiamiento para prestatarios que declaran con un ITIN",
      "Producto Non-QM; sin seguro del gobierno",
      "La documentación y el pago inicial varían según el prestamista",
      "Disponible para compra y refinanciamiento",
      "Acceso a prestamistas mayoristas que aceptan ITIN",
    ],
    idealFor: [
      "Prestatarios que declaran impuestos con un ITIN",
      "Familias con distintos estatus migratorios que compran una casa",
      "Prestatarios con ITIN que trabajan por cuenta propia",
      "Inversionistas que usan documentación con ITIN",
    ],
  },
  "non-qm-loans": {
    title: "Préstamos Non-QM",
    accent: "Fuera de las pautas QM",
    description:
      "Hipotecas con documentación flexible que quedan fuera de la norma de Hipoteca Calificada (Qualified Mortgage). Se aplican protecciones al consumidor diferentes.",
    overview:
      "Los préstamos Non-QM son hipotecas que quedan fuera de la norma de Hipoteca Calificada (Qualified Mortgage, QM), lo que significa que pueden considerar situaciones de ingresos que los préstamos convencionales no pueden: trabajo por cuenta propia, inversión y calificación basada en activos. Como no son QM, pueden tener tasas más altas y protecciones al consumidor diferentes, y las condiciones varían según el prestamista. Revise con cuidado cada condición del préstamo y compare programas antes de seguir adelante.",
    benefits: [
      "Opciones flexibles de documentación de ingresos",
      "No son Hipotecas Calificadas; se aplican protecciones al consumidor diferentes",
      "Las tasas y condiciones varían según el prestamista",
      "Programas basados en activos y con documentación alternativa disponibles",
      "Disponible para compra y refinanciamiento",
    ],
    idealFor: [
      "Prestatarios que trabajan por cuenta propia",
      "Inversionistas con ingresos complejos",
      "Prestatarios con eventos de crédito recientes",
      "Prestatarios cuyos ingresos no se ajustan a las pautas convencionales",
    ],
  },
  "investment-property-loans": {
    title: "Préstamos para propiedades de inversión",
    accent: "Para propiedades de renta",
    description:
      "Financiamiento para propiedades de renta, rentas a corto plazo y crecimiento de cartera. Opciones convencionales y Non-QM disponibles.",
    overview:
      "Los préstamos para propiedades de inversión financian propiedades residenciales de renta: rentas a largo plazo, rentas a corto plazo y crecimiento de cartera. Las pautas varían considerablemente entre los préstamos convencionales para inversionistas y los programas Non-QM, como el DSCR. Los requisitos de pago inicial, reservas y documentación suelen ser más altos que para una residencia principal. Compararemos opciones para que elija la estructura que se ajuste a su estrategia.",
    benefits: [
      "Opciones convencionales y Non-QM disponibles",
      "Financiamiento para rentas a largo y a corto plazo",
      "Los requisitos de pago inicial y reservas varían según el programa",
      "Orientación para el crecimiento de cartera",
      "Las tasas y condiciones varían según el prestamista",
    ],
    idealFor: [
      "Inversionistas inmobiliarios",
      "Propietarios que amplían una cartera de propiedades de renta",
      "Anfitriones de rentas a corto plazo",
      "Compradores que adquieren una segunda propiedad",
    ],
  },

  // ============================================================
  // ESPECIALIZADOS
  // ============================================================
  "construction-loans": {
    title: "Préstamos de construcción",
    accent: "Construya desde cero",
    description:
      "Financiamiento de construcción por desembolsos para obras nuevas y renovaciones mayores.",
    overview:
      "Un préstamo de construcción financia la construcción de una casa por etapas y libera el dinero a medida que el trabajo se termina y se inspecciona. Los calendarios de desembolsos, los requisitos de inspección y los plazos varían según el prestamista y el programa. Algunos préstamos de construcción se convierten en financiamiento permanente al terminar la obra; otros requieren un refinanciamiento aparte. Le ayudaremos a organizar el calendario de desembolsos y a entender los requisitos antes de comenzar la obra.",
    benefits: [
      "Financiamiento por desembolsos para construcción nueva",
      "Solo intereses durante la construcción en algunos casos",
      "Puede convertirse en financiamiento permanente al terminar la obra",
      "Se aplican requisitos para el constructor y de inspección",
      "Opciones de un solo cierre y de dos cierres (varían según el prestamista)",
    ],
    idealFor: [
      "Compradores que construyen una casa personalizada",
      "Inversionistas que desarrollan una propiedad nueva",
      "Propietarios que reconstruyen después de una pérdida",
      "Compradores que desean controlar el proceso de construcción",
    ],
  },
  "rehab-loans": {
    title: "Préstamos hipotecarios de rehabilitación",
    accent: "Compra + renovación",
    description:
      "Compre o refinancie e incluya los costos de renovación en un solo préstamo. La elegibilidad y las mejoras permitidas varían según el programa.",
    overview:
      "Los préstamos de rehabilitación combinan el precio de compra (o el saldo del préstamo actual) y un presupuesto de renovación en una sola hipoteca. Hay varios tipos: FHA 203(k), préstamos convencionales de renovación y programas de rehabilitación para inversionistas, y cada uno tiene sus propias reglas sobre las mejoras permitidas, el valor después de las mejoras, los calendarios de desembolsos y los requisitos para contratistas. No todas las renovaciones ni todas las propiedades califican, y la elegibilidad de los inversionistas varía según el programa. Confirmaremos qué programa se ajusta a su proyecto antes de que presente su solicitud.",
    benefits: [
      "Un solo préstamo para la compra o el refinanciamiento más la renovación",
      "Varios tipos de programas (FHA 203(k), convencional, para inversionistas)",
      "Se aplican el valor después de las mejoras y los calendarios de desembolsos",
      "Los requisitos para contratistas varían según el programa",
      "No todas las propiedades ni renovaciones califican",
    ],
    idealFor: [
      "Compradores de casas que necesitan reparaciones",
      "Inversionistas que agregan valor antes de rentar o vender",
      "Propietarios que planean una remodelación importante",
      "Prestatarios cuyo proyecto se ajusta a un programa de rehabilitación",
    ],
  },
};

// Client quotes, by the exact name used in loanPrograms.ts. A quote with no
// entry here is shown in its original English.
export const testimonialsEs: Record<string, { name: string; text: string }> = {
  "Lauren R. Law — Business Woman": {
    name: "Lauren R. Law, empresaria",
    text: "El Sr. Corado y su equipo, con quienes trabajé en mi refinanciamiento, fueron muy serviciales y conocedores cuando tuve alguna pregunta. Hicieron que la experiencia fuera fluida y con el menor estrés posible.",
  },
  "Maureen Ringenoldus — IT Programmer": {
    name: "Maureen Ringenoldus, programadora informática",
    text: "Quiero agradecerle personalmente a usted y a las demás personas que trabajaron para facilitar el cierre de nuestro refinanciamiento. Estuvo al tanto de cada detalle.",
  },
};
