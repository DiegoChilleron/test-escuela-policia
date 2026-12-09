/* Aplicaciones Informáticas I · UD2 · ARGOS */
registrarTema({
  id: "ai1-ud2",
  numero: 2,
  titulo: "UD2 · Argos",
  asignatura: "Aplicaciones Informáticas I",
  preguntas: [
    {
      id: "ai1-ud2-001",
      pregunta: "Argos es una aplicación policial diseñada para:",
      opciones: [
        "La grabación, modificación y cese de órdenes de búsqueda y señalamientos.",
        "La realización de consultas de personas y objetos de interés policial y la posterior explotación de los controles realizados sobre ellos.",
        "La búsqueda simultánea en todos los documentos policiales indexados mediante un motor basado en software libre."
      ],
      correcta: 1,
      explicacion: "Argos consulta personas y objetos de interés policial y explota los controles realizados. La grabación, cese o modificación se hace con las aplicaciones Personas y Objetos; el motor de búsqueda de software libre es Orion.",
      fuente: "UD2 · 1. Introducción"
    },
    {
      id: "ai1-ud2-002",
      pregunta: "Una persona puede ser de interés policial:",
      opciones: [
        "Con una orden de búsqueda futura.",
        "Si ha sido reseñada por su implicación en hechos delictivos.",
        "Todas son correctas."
      ],
      correcta: 2,
      explicacion: "Es de interés policial la persona con órdenes de búsqueda (vigentes, cesadas o futuras), con antecedentes (reseña) o que ha participado en un evento de interés.",
      fuente: "UD2 · Evaluación, pregunta 7"
    },
    {
      id: "ai1-ud2-003",
      pregunta: "Según el temario, ¿cuál de los siguientes supuestos constituye un «evento de interés» que convierte a una persona en persona de interés policial?",
      opciones: [
        "La consulta de sus datos desde el menú Investigación de Argos.",
        "La identificación en la vía pública.",
        "La renovación de su Documento Nacional de Identidad."
      ],
      correcta: 1,
      explicacion: "Ejemplos de evento de interés: identificación en la vía pública, inclusión en una lista API de vuelos o barcos, alojamiento en un establecimiento hotelero o paso de una frontera exterior. Las consultas de investigación no almacenan información.",
      fuente: "UD2 · 1. Persona de interés policial"
    },
    {
      id: "ai1-ud2-004",
      pregunta: "Una orden de búsqueda o requisitoria puede ser emitida por:",
      opciones: [
        "La Autoridad Judicial, la Autoridad Policial o la Autoridad Administrativa.",
        "Únicamente la Autoridad Judicial competente, mediante auto motivado.",
        "La Autoridad Judicial o el Ministerio Fiscal, pero nunca una autoridad administrativa."
      ],
      correcta: 0,
      explicacion: "La orden de búsqueda es emitida por una Autoridad (judicial, policial o administrativa) y determina la actuación a realizar sobre la persona controlada.",
      fuente: "UD2 · 1. Persona de interés policial"
    },
    {
      id: "ai1-ud2-005",
      pregunta: "Una orden de búsqueda en la que, en el momento de su grabación, se incluyó una fecha de cese ya vencida, se considera:",
      opciones: [
        "Vigente.",
        "Futura.",
        "Cesada."
      ],
      correcta: 2,
      explicacion: "Cesada: ya se dio cumplimiento a la orden en el pasado o, al grabarla, se incluyó una fecha de cese ya vencida.",
      fuente: "UD2 · 1. Situaciones de una orden de búsqueda"
    },
    {
      id: "ai1-ud2-006",
      pregunta: "Una orden de búsqueda que entra en vigor en una fecha posterior a la actual es una orden:",
      opciones: [
        "Futura.",
        "Restringida.",
        "Pendiente de validación."
      ],
      correcta: 0,
      explicacion: "Las tres situaciones de una O.B. son vigente, cesada y futura. La futura entra en vigor en una fecha posterior a la actual.",
      fuente: "UD2 · 1. Situaciones de una orden de búsqueda"
    },
    {
      id: "ai1-ud2-007",
      pregunta: "Para que un objeto pueda constar en la aplicación como objeto de interés policial es requisito que:",
      opciones: [
        "Su valor económico supere los 400 euros y conste factura de compra.",
        "Haya sido denunciado por su propietario o por su representante legal.",
        "Posea un número de serie, código o inscripción que lo individualice."
      ],
      correcta: 2,
      explicacion: "El objeto debe poseer un número de serie, código o inscripción que lo individualice. Puede ser buscado por autoridad judicial, policial o por un particular.",
      fuente: "UD2 · 1. Objeto de interés policial"
    },
    {
      id: "ai1-ud2-008",
      pregunta: "Cuando un objeto es buscado se crea en la base de datos un registro denominado:",
      opciones: [
        "Señalamiento.",
        "Requisitoria.",
        "Reseña."
      ],
      correcta: 0,
      explicacion: "El señalamiento contiene los datos que individualizan el objeto y el motivo de su búsqueda. Requisitoria es sinónimo de orden de búsqueda (personas) y la reseña la efectúa Policía Científica al detenido.",
      fuente: "UD2 · 1. Objeto de interés policial"
    },
    {
      id: "ai1-ud2-009",
      pregunta: "Los señalamientos de objetos originados por denuncia de sustracción, extravío o apropiación indebida tienen como finalidad fundamental:",
      opciones: [
        "Obtener pruebas para el proceso penal.",
        "Recuperar el objeto.",
        "Identificar al autor del hecho."
      ],
      correcta: 1,
      explicacion: "Los «señalamientos por denuncia» buscan fundamentalmente recuperar el objeto y se cesan cuando se recupera. Los relacionados con una investigación buscan obtener pruebas.",
      fuente: "UD2 · 1. Motivos del señalamiento"
    },
    {
      id: "ai1-ud2-010",
      pregunta: "Los señalamientos de objetos relacionados con una investigación policial o judicial son ordenados y cesados por:",
      opciones: [
        "El propietario del objeto o su representante, al presentar la correspondiente denuncia.",
        "Las autoridades judiciales o policiales responsables de investigar o juzgar el hecho.",
        "La Delegación de Informática de la plantilla, a petición de la unidad que instruye."
      ],
      correcta: 1,
      explicacion: "Se graban porque el objeto es medio de comisión u objeto del hecho; su finalidad es obtener pruebas para la investigación o el proceso penal.",
      fuente: "UD2 · 1. Motivos del señalamiento"
    },
    {
      id: "ai1-ud2-011",
      pregunta: "Un objeto cuyo único señalamiento se encuentra cesado:",
      opciones: [
        "Deja de ser de interés policial y su registro se elimina automáticamente de la base de datos.",
        "Sigue considerándose objeto de interés policial, ya que fue buscado en un momento anterior.",
        "Solo conserva interés policial si se consulta con nivel 6 desde el menú Investigación."
      ],
      correcta: 1,
      explicacion: "Un objeto es de interés policial si es buscado en la actualidad (señalamiento vigente) o lo fue anteriormente (señalamiento cesado). El cesado también se considera señalamiento y aparece.",
      fuente: "UD2 · 1. Objeto de interés policial"
    },
    {
      id: "ai1-ud2-012",
      pregunta: "La grabación, cese, borrado o modificación de los registros de personas y objetos en las bases de datos policiales se realiza mediante:",
      opciones: [
        "La aplicación Argos, desde el menú «Consultas de Personas y Objetos».",
        "La aplicación Orion, mediante su módulo de relación de entidades.",
        "Las aplicaciones Personas y Objetos."
      ],
      correcta: 2,
      explicacion: "Los registros se actualizan con las aplicaciones Personas y Objetos; las CONSULTAS se hacen SIEMPRE a través de Argos.",
      fuente: "UD2 · 1.1 Tipos de consultas"
    },
    {
      id: "ai1-ud2-013",
      pregunta: "Además de las bases de datos policiales, Argos integra bases de datos no policiales como:",
      opciones: [
        "SIDENPOL, HIPEST, Partes de Intervención y los libros registro de detenidos.",
        "GATI y ARCHIVA, aplicaciones de la Estructura de Inteligencia.",
        "API (información avanzada de pasajeros), Joyas, Fronteras o Parkings."
      ],
      correcta: 2,
      explicacion: "Argos integra bases no policiales: API de pasajeros de avión y barco, Joyas, Fronteras, Parkings, etc. SIDENPOL, HIPEST, GATI o ARCHIVA son sistemas que integra Orion.",
      fuente: "UD2 · 1.1 Tipos de consultas"
    },
    {
      id: "ai1-ud2-014",
      pregunta: "¿Cuál es la principal característica de las consultas operativas o de control en Argos?",
      opciones: [
        "No requieren cumplimentar datos de control, por lo que no quedan almacenadas.",
        "Requieren siempre la presencia física de la persona u objeto controlado.",
        "Solo pueden realizarlas los usuarios de nivel 6, ya que exigen motivar la consulta."
      ],
      correcta: 1,
      explicacion: "Las consultas operativas («estar en la calle») exigen presencia física y cumplimentar los datos de control, que quedan almacenados (retroalimentación). Las pueden hacer los niveles 1, 3, 4 y 6.",
      fuente: "UD2 · 1.1 Modalidades de consulta"
    },
    {
      id: "ai1-ud2-015",
      pregunta: "Las consultas de Argos que generan retroalimentación del sistema son:",
      opciones: [
        "Las consultas de investigación.",
        "Las consultas operativas de control.",
        "Ambas modalidades por igual."
      ],
      correcta: 1,
      explicacion: "Los datos de control de las consultas operativas se almacenan para su explotación por el nivel 6 (retroalimentación). Las de investigación no almacenan información.",
      fuente: "UD2 · 1.1 Modalidades de consulta"
    },
    {
      id: "ai1-ud2-016",
      pregunta: "¿Qué nivel de acceso a Argos permite realizar consultas de investigación?",
      opciones: [
        "Nivel 6.",
        "Nivel 3.",
        "Nivel 4."
      ],
      correcta: 0,
      explicacion: "Los niveles 1, 3 y 4 solo pueden realizar consultas operativas. El nivel 6 puede realizar ambas modalidades.",
      fuente: "UD2 · 1.4 Niveles de acceso"
    },
    {
      id: "ai1-ud2-017",
      pregunta: "Respecto a Argos, señale la respuesta INCORRECTA:",
      opciones: [
        "No deja nunca retroalimentación en ninguna de sus consultas.",
        "Permite consultas de investigación según el nivel del usuario.",
        "Permite consultas combinadas de personas y objetos."
      ],
      correcta: 0,
      explicacion: "Las consultas operativas siempre retroalimentan el sistema; solo las de investigación no lo hacen.",
      fuente: "UD2 · Evaluación, pregunta 8"
    },
    {
      id: "ai1-ud2-018",
      pregunta: "La Base de Datos de la Policía (BDP) almacena, respecto a personas:",
      opciones: [
        "Solo las órdenes de búsqueda vigentes y futuras, ya que las cesadas se trasladan a la BDSN.",
        "Únicamente las reseñas de la Policía Nacional y de los demás cuerpos con competencia para reseñar.",
        "Órdenes de búsqueda vigentes, cesadas y futuras, además de las reseñas de la Policía Nacional."
      ],
      correcta: 2,
      explicacion: "BDP: personas (O.B. vigentes, cesadas y futuras + reseñas PN) y objetos (señalamientos vigentes y cesados).",
      fuente: "UD2 · 1.1 Bases de datos"
    },
    {
      id: "ai1-ud2-019",
      pregunta: "¿Cuál de las siguientes bases de datos almacena reseñas?",
      opciones: [
        "CDC.",
        "BDSN.",
        "SIS."
      ],
      correcta: 0,
      explicacion: "Solo almacenan reseñas la BDP (reseñas PN) y el CDC (reseñas de Guardia Civil, Mossos, Policía Foral y Ertzaintza). BDSN, SIS e Interpol nunca almacenan reseñas.",
      fuente: "UD2 · 1.1 Regla mnemotécnica"
    },
    {
      id: "ai1-ud2-020",
      pregunta: "Los antecedentes generados por la Guardia Civil los obtenemos en Argos desde:",
      opciones: [
        "CDC.",
        "BDP.",
        "BDSN."
      ],
      correcta: 0,
      explicacion: "El Centro de Compensación (CDC), a través de la Secretaría de Estado de Seguridad, intercambia las reseñas de GC, Mossos d'Esquadra, Policía Foral de Navarra y Ertzaintza.",
      fuente: "UD2 · Evaluación, pregunta 9"
    },
    {
      id: "ai1-ud2-021",
      pregunta: "La base de datos de la Dirección General de Tráfico, a la que accede Argos:",
      opciones: [
        "Almacena los señalamientos de vehículos sustraídos, ya que la DGT los da de baja temporal.",
        "Solo es accesible para usuarios de nivel 6 a través del menú «Consultas Especiales».",
        "Aporta datos técnicos y de titularidad del vehículo, pero no almacena señalamientos."
      ],
      correcta: 2,
      explicacion: "DGT y la Intervención de Armas de la Guardia Civil nunca almacenan señalamientos: aportan datos técnicos, administrativos y de titularidad.",
      fuente: "UD2 · 1.1 Bases de datos"
    },
    {
      id: "ai1-ud2-022",
      pregunta: "En la base de datos de INTERPOL, respecto a objetos, solo constan señalamientos vigentes de:",
      opciones: [
        "Armas y obras de arte.",
        "Vehículos y documentos de identidad.",
        "Cualquier objeto con número de serie."
      ],
      correcta: 1,
      explicacion: "Interpol: personas con O.B. en vigor en los países de la OIPC y, en objetos, solo señalamientos vigentes de vehículos y documentos de identidad.",
      fuente: "UD2 · 1.1 Bases de datos"
    },
    {
      id: "ai1-ud2-023",
      pregunta: "El acceso al CDC (Centro de Compensación) desde Argos está disponible para:",
      opciones: [
        "Únicamente los niveles 4 y 6.",
        "Todos los niveles de acceso.",
        "Los niveles 3, 4 y 6."
      ],
      correcta: 0,
      explicacion: "El CDC (reseñas de otros cuerpos) solo es accesible para los niveles 4 y 6, que son los que ven reseñas.",
      fuente: "UD2 · 1.1 Bases de datos"
    },
    {
      id: "ai1-ud2-024",
      pregunta: "La difusión «Restringida» de una orden de búsqueda o señalamiento:",
      opciones: [
        "Es accesible para todos los cuerpos policiales españoles a través de la BDSN.",
        "Se aplica obligatoriamente a las órdenes judiciales.",
        "Solo es accesible para usuarios de Policía Nacional y queda grabada únicamente en la BDP."
      ],
      correcta: 2,
      explicacion: "La difusión restringida solo es accesible para usuarios PN y se graba únicamente en la BDP. No puede aplicarse a órdenes o señalamientos judiciales ni a hechos procedentes de denuncia de particular.",
      fuente: "UD2 · 1.2 Origen y difusión"
    },
    {
      id: "ai1-ud2-025",
      pregunta: "La difusión restringida NO puede aplicarse a:",
      opciones: [
        "Órdenes de búsqueda de origen policial.",
        "Señalamientos procedentes de la denuncia de un particular.",
        "Señalamientos sobre objetos de origen Policía Nacional."
      ],
      correcta: 1,
      explicacion: "La difusión restringida no puede aplicarse a órdenes o señalamientos judiciales ni a hechos procedentes de denuncia de particular.",
      fuente: "UD2 · 1.2 Origen y difusión"
    },
    {
      id: "ai1-ud2-026",
      pregunta: "¿Cómo se graba una orden de búsqueda o señalamiento en la base de datos de INTERPOL?",
      opciones: [
        "Seleccionando manualmente la difusión «Interpol» en el desplegable de la solapa de difusión al grabarla.",
        "Mediante solicitud escrita y motivada a la Oficina Central Nacional de Interpol en Madrid.",
        "De forma automática, si al darla de alta se aplica difusión SIS y la entidad cumple determinadas condiciones."
      ],
      correcta: 2,
      explicacion: "La grabación en Interpol es automática: si se aplica difusión SIS y la entidad cumple unas condiciones, se difunde a Interpol sin selección manual.",
      fuente: "UD2 · 1.2 Origen y difusión"
    },
    {
      id: "ai1-ud2-027",
      pregunta: "Un señalamiento de origen Policía Nacional al que se aplica difusión Nacional queda grabado en:",
      opciones: [
        "Solo en la BDP.",
        "BDP y BDSN.",
        "BDP, BDSN y SIS."
      ],
      correcta: 1,
      explicacion: "Restringida → solo BDP; Nacional → BDP + BDSN; SIS → BDP + BDSN + SIS («quien puede lo más, puede lo menos»).",
      fuente: "UD2 · 1.2 Origen y difusión"
    },
    {
      id: "ai1-ud2-028",
      pregunta: "Un señalamiento sobre un objeto de origen Policía Nacional con difusión SIS queda grabado en:",
      opciones: [
        "Solo en el SIS.",
        "BDP, BDSN y SIS.",
        "BDP y SIS."
      ],
      correcta: 1,
      explicacion: "Con difusión SIS se graba en BDP + BDSN + SIS.",
      fuente: "UD2 · 1.2 Origen y difusión"
    },
    {
      id: "ai1-ud2-029",
      pregunta: "La difusión «Restringida y Otros Organismos»:",
      opciones: [
        "Es exclusiva de objetos: se graba solo en la BDP, pero la ven todos los usuarios de Argos.",
        "Es aplicable tanto a órdenes de búsqueda de personas como a objetos y se graba en la BDSN.",
        "Solo es visible para los niveles 4 y 6 de Policía Nacional, ya que se graba únicamente en la BDP."
      ],
      correcta: 0,
      explicacion: "Es exclusiva de objetos: se graba únicamente en la BDP, pero es accesible para PN (niveles 3, 4 o 6) y para usuarios de otras instituciones con permiso (nivel 1).",
      fuente: "UD2 · 1.2 Difusión exclusiva de objetos"
    },
    {
      id: "ai1-ud2-030",
      pregunta: "Los niveles de acceso a Argos los asignan:",
      opciones: [
        "La Secretaría de Estado de Seguridad, previa solicitud del propio usuario a través de Webpol.",
        "Las Delegaciones de Informática, previa solicitud escrita y justificada del superior jerárquico.",
        "El Jefe de la plantilla, mediante resolución, según el puesto de trabajo del funcionario."
      ],
      correcta: 1,
      explicacion: "Se asignan según el puesto de trabajo y el perfil de la plantilla, previa solicitud escrita y justificada del superior jerárquico.",
      fuente: "UD2 · 1.3 Acceso"
    },
    {
      id: "ai1-ud2-031",
      pregunta: "El acceso a la aplicación Argos se realiza:",
      opciones: [
        "Con usuario y contraseña genéricos de la plantilla, que deben cambiarse periódicamente.",
        "A través de WEBPOL, con login por certificado digital en WebpolPass, desde el menú «Mis Aplicaciones».",
        "Exclusivamente desde los terminales de la Sala CIMACC 091, con la tarjeta del carné profesional."
      ],
      correcta: 1,
      explicacion: "Acceso a través de WEBPOL con certificado digital en WebpolPass, menú «Mis Aplicaciones».",
      fuente: "UD2 · 1.3 Acceso"
    },
    {
      id: "ai1-ud2-032",
      pregunta: "En Argos, tras un periodo de inactividad de ____ la sesión caduca:",
      opciones: [
        "15 minutos.",
        "1 hora.",
        "30 minutos."
      ],
      correcta: 2,
      explicacion: "En Argos la sesión caduca tras 30 minutos de inactividad. (No confundir con Orion, cuyo tiempo máximo de trabajo es de 1 hora.)",
      fuente: "UD2 · 1.3 Acceso"
    },
    {
      id: "ai1-ud2-033",
      pregunta: "Respecto al uso de Argos, señale la respuesta correcta:",
      opciones: [
        "Se permiten consultas de prueba en producción siempre que se hagan sobre datos propios.",
        "Las consultas para formación se realizan en una réplica con datos de personas ficticias.",
        "El uso en provecho propio solo genera responsabilidad disciplinaria."
      ],
      correcta: 1,
      explicacion: "Prohibidas las consultas por curiosidad y las de prueba o formación en producción (se hacen en la réplica de docencia). El uso en provecho propio o de terceros genera responsabilidad disciplinaria y penal.",
      fuente: "UD2 · 1.3 Acceso"
    },
    {
      id: "ai1-ud2-034",
      pregunta: "¿Qué nivel de acceso a Argos corresponde a corporaciones y organismos ajenos a la Policía Nacional, como Policías Locales o Juzgados?",
      opciones: [
        "Nivel 1.",
        "Nivel 3.",
        "Nivel 4."
      ],
      correcta: 0,
      explicacion: "Nivel 1: corporaciones y organismos ajenos a la PN (Policías Locales, Unidades Adscritas, Juzgados, Autoridades Administrativas…).",
      fuente: "UD2 · 1.4 Niveles de acceso"
    },
    {
      id: "ai1-ud2-035",
      pregunta: "Un usuario de nivel 1 de Argos, al consultar personas, puede ver:",
      opciones: [
        "Órdenes de búsqueda vigentes y futuras de cualquier difusión.",
        "Solo órdenes de búsqueda vigentes con difusión Nacional, SIS e Interpol.",
        "Órdenes de búsqueda vigentes, cesadas y reseñas."
      ],
      correcta: 1,
      explicacion: "El nivel 1 solo ve O.B. y señalamientos vigentes con difusión Nacional, SIS e Interpol; nunca los de difusión restringida (en objetos sí ve «Restringida y Otros Organismos»).",
      fuente: "UD2 · 1.4 Niveles de acceso"
    },
    {
      id: "ai1-ud2-036",
      pregunta: "El nivel 3 de Argos, pensado para puestos que compaginan seguridad y agilidad (filtros fronterizos, trámites administrativos), permite ver:",
      opciones: [
        "Órdenes de búsqueda vigentes y futuras de cualquier difusión, sin cesadas ni reseñas.",
        "Órdenes de búsqueda vigentes, futuras y cesadas, y reseñas de la PN.",
        "Solo órdenes de búsqueda vigentes no restringidas."
      ],
      correcta: 0,
      explicacion: "Nivel 3: O.B. vigentes + futuras y señalamientos vigentes de cualquier difusión. No ve cesadas ni reseñas. Solo consultas operativas.",
      fuente: "UD2 · 1.4 Niveles de acceso"
    },
    {
      id: "ai1-ud2-037",
      pregunta: "¿Qué diferencia al nivel 4 del nivel 6 en Argos?",
      opciones: [
        "El nivel 4 no puede ver órdenes de búsqueda cesadas ni futuras; el 6 sí.",
        "El nivel 4 no puede acceder a las reseñas de otros cuerpos (CDC); el 6 sí.",
        "El 4 solo hace consultas operativas; el 6, también de investigación."
      ],
      correcta: 2,
      explicacion: "El nivel 4 ve vigentes, futuras, cesadas, reseñas PN y CDC, pero solo hace consultas operativas. El 6 ve lo mismo y además puede hacer consultas de investigación.",
      fuente: "UD2 · 1.4 Niveles de acceso"
    },
    {
      id: "ai1-ud2-038",
      pregunta: "Los menús «Investigación» y «Consultas Especiales» de Argos están disponibles para:",
      opciones: [
        "Usuarios de nivel 6.",
        "Todos los niveles.",
        "Usuarios a partir del nivel 3 de Policía Nacional."
      ],
      correcta: 0,
      explicacion: "«Consulta de Personas y Objetos»: todos los niveles. «Subsistemas de Argos»: a partir de nivel 3 según perfil. «Investigación» y «Consultas Especiales»: nivel 6.",
      fuente: "UD2 · 1.4 Menús según nivel"
    },
    {
      id: "ai1-ud2-039",
      pregunta: "Las consultas fonéticas en Argos:",
      opciones: [
        "Se aplican tanto a personas como a objetos con número de serie alfanumérico.",
        "Solo se aplican a matrículas de vehículos y a números de documentos.",
        "Se aplican solo a personas; no se usan cuando la entidad buscada es un objeto."
      ],
      correcta: 2,
      explicacion: "La búsqueda fonética localiza apellidos escritos de forma diferente según cómo suenan. Solo en Personas, nunca en objetos.",
      fuente: "UD2 · 2.1 Consultas fonéticas"
    },
    {
      id: "ai1-ud2-040",
      pregunta: "Por aplicación de las reglas fonéticas, una consulta por el apellido «Jiménez» podría devolver registros grabados como:",
      opciones: [
        "Ximénez.",
        "Giménez.",
        "Jiménes."
      ],
      correcta: 1,
      explicacion: "Reglas fonéticas del temario: B/V (Vázquez-Bázquez), G (ge, gi)/J (Jiménez-Giménez), se eliminan tildes, se simplifican dobles consonantes y se normalizan vocales.",
      fuente: "UD2 · 2.1 Reglas fonéticas"
    },
    {
      id: "ai1-ud2-041",
      pregunta: "En la Zona 1 de la pantalla de consulta, la casilla para consultar «únicamente personas con O.B. vigentes»:",
      opciones: [
        "Solo está disponible para el nivel 1.",
        "Aparece activada y sin poder modificarse para los niveles 1 y 3.",
        "Si la marca un nivel 6, obtiene también las reseñas."
      ],
      correcta: 1,
      explicacion: "Para los niveles 1 y 3 aparece activada y no modificable. Si un nivel 4 o 6 la marca, realiza una consulta similar a la de un nivel 3.",
      fuente: "UD2 · 2.1 Zonas de la pantalla"
    },
    {
      id: "ai1-ud2-042",
      pregunta: "En la pantalla de consulta de Argos, el botón «Limpiar»:",
      opciones: [
        "Borra todos los datos del formulario, incluidos los de control, para iniciar otra consulta.",
        "Cancela la consulta en curso y devuelve al usuario a la pantalla de inicio.",
        "Elimina los datos del formulario de entidades pero mantiene los datos de control."
      ],
      correcta: 2,
      explicacion: "«Limpiar» mantiene los datos de control, permitiendo consultar otra entidad con los mismos datos de control.",
      fuente: "UD2 · 2.1 Botones de la Zona 4"
    },
    {
      id: "ai1-ud2-043",
      pregunta: "Controla a una persona que viaja en un vehículo y porta su DNI. Para conocer la situación de cada una de las entidades, ¿cuántas consultas debe realizar en Argos?",
      opciones: [
        "Una, relacionando todas las entidades mediante «Añadir» y «Buscar».",
        "Dos: una de personas y otra de objetos, ya que no pueden combinarse.",
        "Tres: una por cada entidad, para que cada una genere su retroalimentación."
      ],
      correcta: 0,
      explicacion: "Con «+ Añadir» se incorporan las entidades a la tabla «Elementos a Controlar» y con «Buscar» se lanza una única consulta que las relaciona y retroalimenta.",
      fuente: "UD2 · Evaluación, pregunta 4"
    },
    {
      id: "ai1-ud2-044",
      pregunta: "En una consulta operativa de personas, además de los apellidos completos, es obligatorio aportar:",
      opciones: [
        "El nombre y/o el año de nacimiento.",
        "El número de DNI o NIE.",
        "El nombre y el año de nacimiento, ambos obligatoriamente."
      ],
      correcta: 0,
      explicacion: "Combinaciones válidas: apellidos completos + nombre (año opcional) o apellidos completos + año de nacimiento (nombre opcional).",
      fuente: "UD2 · 2.1.1 Consultas de personas"
    },
    {
      id: "ai1-ud2-045",
      pregunta: "Consulta en Argos el apellido «Vázquez» con año de nacimiento 1980, sin nombre. ¿Qué registros devolverá?",
      opciones: [
        "Solo los nacidos exactamente en 1980, con el apellido fonéticamente coincidente.",
        "Los fonéticamente coincidentes (p. ej. «Bázquez») nacidos en 1979, 1980 o 1981, con cualquier nombre.",
        "Todos los «Vázquez» y «Bázquez», con independencia del año, al no haberse aportado el nombre."
      ],
      correcta: 1,
      explicacion: "Devuelve apellidos fonéticamente coincidentes y año de nacimiento ±1 (el anterior o el posterior), sin importar el nombre si no se puso.",
      fuente: "UD2 · 2.1.1 Criterios de coincidencia"
    },
    {
      id: "ai1-ud2-046",
      pregunta: "Con los datos de una persona identificada (apellidos completos y año de nacimiento) y siendo usuario de nivel 4, ¿puede conocer si tiene antecedentes en otras policías españolas?",
      opciones: [
        "Sí, pero obligatoriamente desde el menú «Consultas en otras corporaciones».",
        "Sí, ya que se aportó el año de nacimiento; basta con pulsar «Ir a CDC».",
        "No, no está contemplado en Argos."
      ],
      correcta: 1,
      explicacion: "Con nivel 4 o superior y el año de nacimiento informado aparece «Ir a CDC» en la misma consulta. Usar el menú de otras corporaciones es opcional.",
      fuente: "UD2 · Evaluación, pregunta 3"
    },
    {
      id: "ai1-ud2-047",
      pregunta: "Tras una consulta de personas, el resultado «VER PERSONA» en color ROJO indica:",
      opciones: [
        "Que la persona tiene únicamente reseñas de la Policía Nacional, sin órdenes de búsqueda.",
        "Que el registro posee órdenes de búsqueda vigentes (o futuras): posible positivo fonético.",
        "Que no existe información en las bases consultadas, pero sí en el CDC."
      ],
      correcta: 1,
      explicacion: "VER PERSONA rojo: O.B. vigente/s (o futuras). VER PERSONA blanco: sin O.B. vigentes pero con cesadas y/o reseñas. SIN ANTECEDENTES: nada.",
      fuente: "UD2 · 2.1.1 Resultados posibles"
    },
    {
      id: "ai1-ud2-048",
      pregunta: "Un usuario de nivel 6 obtiene como resultado «VER PERSONA» en color BLANCO. Esto significa que:",
      opciones: [
        "La persona tiene órdenes de búsqueda vigentes, pero de difusión restringida a la Policía Nacional.",
        "No existe ningún tipo de información en BDP, aunque podría tenerla en BDSN o SIS.",
        "La persona no tiene O.B. vigentes ni futuras, pero puede tener O.B. cesadas y/o reseñas de la PN."
      ],
      correcta: 2,
      explicacion: "Es un positivo sin O.B. vigentes: puede tener O.B. cesadas y/o reseñas de la PN.",
      fuente: "UD2 · 2.1.1.2 Positivo sin O.B. vigentes"
    },
    {
      id: "ai1-ud2-049",
      pregunta: "Un usuario de nivel 3 obtiene el resultado «SIN ÓRDENES DE BÚSQUEDA VIGENTES». Esto implica que:",
      opciones: [
        "No tiene O.B. vigentes ni futuras, pero podría tener cesadas o reseñas que su nivel no ve.",
        "La persona no tiene ningún antecedente ni orden de búsqueda cesada en ninguna base consultada.",
        "La persona tiene una O.B. vigente de difusión restringida, que el nivel 3 no puede ver."
      ],
      correcta: 0,
      explicacion: "Para niveles 1 y 3 este resultado no implica ausencia de O.B. cesadas o reseñas de la PN; solo que el usuario no tiene nivel para verlas.",
      fuente: "UD2 · 2.1.1 Resultados niveles 1 y 3"
    },
    {
      id: "ai1-ud2-050",
      pregunta: "En el Listado de Homónimos, el número que no varía y permite saber que varias identidades pertenecen a una misma persona es:",
      opciones: [
        "El número de ordinal informático.",
        "El contador de identidades.",
        "El número de persona."
      ],
      correcta: 2,
      explicacion: "El número de persona (10 dígitos) no varía y relaciona todas las identidades. El ordinal cambia con cada identidad.",
      fuente: "UD2 · 2.1.1.1 Listado de Homónimos"
    },
    {
      id: "ai1-ud2-051",
      pregunta: "En la ficha policial, el número de ordinal informático de una identidad:",
      opciones: [
        "Es común a todas las identidades de la persona y sirve para relacionarlas entre sí.",
        "Tiene 10 dígitos, cambia con cada identidad y su primer dígito indica el cuerpo policial que efectuó la reseña.",
        "Tiene 13 dígitos, no varía entre identidades y su primer dígito indica la base de datos de origen."
      ],
      correcta: 1,
      explicacion: "Ordinal de 10 dígitos, generalmente empieza por 1 (1 = Policía Nacional). Hay tantos ordinales como identidades. Los 13 dígitos corresponden al ordinal de un señalamiento de objetos.",
      fuente: "UD2 · 2.1.1.1 Ficha policial"
    },
    {
      id: "ai1-ud2-052",
      pregunta: "Al pulsar una identidad en el Listado de Homónimos, la ficha policial se abre siempre en la pestaña:",
      opciones: [
        "Interés Policial.",
        "Órdenes de Búsqueda.",
        "Reseñas."
      ],
      correcta: 1,
      explicacion: "La ficha siempre se abre en «Órdenes de Búsqueda», aunque esté vacía.",
      fuente: "UD2 · 2.1.1.1 Ficha policial"
    },
    {
      id: "ai1-ud2-053",
      pregunta: "Si una persona tiene alguna identidad de tipo VERDADERA, COTEJADA o EXTRANJERO DOCUMENTADO, al acceder a su ficha desde el Listado de Homónimos:",
      opciones: [
        "Se accede siempre por la identidad consultada en el Listado de Homónimos.",
        "Se accede directamente por esa identidad, aunque no coincida con la consultada.",
        "Se accede por la identidad creada en primer lugar, según el contador de identidades."
      ],
      correcta: 1,
      explicacion: "Si tiene alguna identidad Verdadera, Cotejada o Extranjero Documentado se accede por ella, independientemente del orden de creación. Si solo tiene Falsa o No Comprobada, por la consultada.",
      fuente: "UD2 · 2.1.1.1 ¿Por qué identidad se entra?"
    },
    {
      id: "ai1-ud2-054",
      pregunta: "En la pestaña «Órdenes de Búsqueda» de la ficha policial, las órdenes se ordenan:",
      opciones: [
        "Primero las cesadas, después las vigentes y por último las futuras.",
        "Exclusivamente por fecha de grabación, de la más antigua a la más reciente.",
        "Primero las vigentes (rojo), después las futuras (azul) y por último las cesadas (negro)."
      ],
      correcta: 2,
      explicacion: "Vigentes (rojo) → futuras (azul) → cesadas (negro). Con igual estado, por origen (BDP, BDSN, SIS, Interpol) y luego cronológico inverso.",
      fuente: "UD2 · Pestañas de la ficha policial"
    },
    {
      id: "ai1-ud2-055",
      pregunta: "En el apartado «Identidades» de Argos, N.R.A., ciudadano libanés, figura en Personas, pero en su detención carecía de documentación que acreditara la veracidad de sus datos. ¿Qué tipo de identidad aparecerá?",
      opciones: [
        "No Comprobada.",
        "Falsa.",
        "Verdadera."
      ],
      correcta: 0,
      explicacion: "Extranjero detenido indocumentado → NO COMPROBADA (no hay cotejo posible). «Falsa» es para españoles indocumentados.",
      fuente: "UD2 · Evaluación, pregunta 1"
    },
    {
      id: "ai1-ud2-056",
      pregunta: "J.D.M., ciudadano español documentado, resulta positivo; en su detención se acreditó fehacientemente su identidad, que coincide con un registro de la base de datos del DNI. ¿Qué tipo de identidad aparecerá?",
      opciones: [
        "Verdadera.",
        "Cotejada.",
        "Comprobada."
      ],
      correcta: 1,
      explicacion: "Español con datos que coinciden plenamente con la BD del DNI → COTEJADA. «Comprobada» no es un tipo de identidad.",
      fuente: "UD2 · Evaluación, pregunta 2"
    },
    {
      id: "ai1-ud2-057",
      pregunta: "Un español detenido indocumentado facilita unos datos que coinciden plenamente con una persona de la base de datos del DNI, pero que no son los suyos. El tipo de identidad grabado será:",
      opciones: [
        "Falsa.",
        "No Comprobada.",
        "Usurpada."
      ],
      correcta: 2,
      explicacion: "USURPADA: los datos coinciden con una persona real de la BD del DNI pero no son los del detenido. FALSA: los datos no existen o no coinciden.",
      fuente: "UD2 · Tipos de identidad"
    },
    {
      id: "ai1-ud2-058",
      pregunta: "Un ciudadano extranjero es detenido portando un documento de su país de origen y sin documentos españoles. El tipo de identidad que grabará Policía Científica es:",
      opciones: [
        "Extranjero Documentado.",
        "Verdadera.",
        "No Comprobada."
      ],
      correcta: 1,
      explicacion: "Extranjero con documento de su país y sin documentos españoles → VERDADERA (no hay cotejo posible con ninguna base española). Extranjero Documentado exige que figure en Adexttra (p. ej. porta TIE).",
      fuente: "UD2 · Tipos de identidad"
    },
    {
      id: "ai1-ud2-059",
      pregunta: "En ciudadanos españoles, la identidad de tipo VERDADERA:",
      opciones: [
        "Es aquella en la que no interviene Policía Científica: no hay reseña ni huellas.",
        "Es la grabada por Policía Científica cuando los datos coinciden plenamente con la BD del DNI.",
        "Se asigna a los detenidos indocumentados cuyos datos no figuran en la base de datos del DNI."
      ],
      correcta: 0,
      explicacion: "Verdadera (españoles): no interviene PC. Es frecuente en O.B. grabadas por unidades distintas a PC, que deben incluir obligatoriamente una identidad.",
      fuente: "UD2 · Tipos de identidad"
    },
    {
      id: "ai1-ud2-060",
      pregunta: "Obtenida la reseña dactilar de un detenido, la primera consulta que realiza Policía Científica es la comprobación lofoscópica en:",
      opciones: [
        "El SAID.",
        "La base de datos del DNI.",
        "Adexttra."
      ],
      correcta: 0,
      explicacion: "El SAID (Sistema Automático de Identificación Dactilar) contiene reseñas de todos los cuerpos con competencia para reseñar. La BD del DNI y Adexttra no permiten búsquedas lofoscópicas.",
      fuente: "UD2 · Matices del temario"
    },
    {
      id: "ai1-ud2-061",
      pregunta: "En la pestaña «Domicilios» de la ficha policial, un domicilio en color AZUL indica:",
      opciones: [
        "Comprobado real.",
        "Comprobado falso.",
        "No comprobado."
      ],
      correcta: 0,
      explicacion: "Domicilios: rojo = comprobado falso; verde = no comprobado; azul = comprobado real.",
      fuente: "UD2 · Pestañas de la ficha policial"
    },
    {
      id: "ai1-ud2-062",
      pregunta: "En la pestaña «Descripción Física» de la ficha policial, el dato mínimo que debe constar es:",
      opciones: [
        "El color de ojos.",
        "La estatura.",
        "Las señas particulares."
      ],
      correcta: 1,
      explicacion: "El dato mínimo de la descripción física es la estatura.",
      fuente: "UD2 · Pestañas de la ficha policial"
    },
    {
      id: "ai1-ud2-063",
      pregunta: "Una persona tiene SEIS identidades. Estando dentro de una de ellas, el contador de la pestaña «Identidades» marcará:",
      opciones: [
        "6.",
        "7.",
        "5."
      ],
      correcta: 2,
      explicacion: "El contador muestra una menos de las que tiene la persona, porque no cuenta la identidad que se está visualizando.",
      fuente: "UD2 · Pestaña Identidades"
    },
    {
      id: "ai1-ud2-064",
      pregunta: "En la pestaña «Reseñas», el tipo de reseña «RM» significa:",
      opciones: [
        "Reseña Múltiple: más de un delito en una misma detención.",
        "Reseña de Menor: detenido menor de edad, con reseña específica.",
        "Reseña Manual: realizada sin toma de huellas dactilares."
      ],
      correcta: 0,
      explicacion: "RU: Reseña Única (un delito). RM: Reseña Múltiple. Menos frecuentes: IH (Identificación por Huellas), IA (Identificación por ADN) y FI (Fallecido Identificado).",
      fuente: "UD2 · Pestaña Reseñas"
    },
    {
      id: "ai1-ud2-065",
      pregunta: "En la pestaña «Reseñas» de la ficha policial, se muestran como máximo:",
      opciones: [
        "3 reseñas por página.",
        "10 reseñas por página.",
        "5 reseñas por página."
      ],
      correcta: 2,
      explicacion: "Máximo 5 reseñas por página, en orden cronológico inverso (la más reciente primero).",
      fuente: "UD2 · Pestaña Reseñas"
    },
    {
      id: "ai1-ud2-066",
      pregunta: "Respecto a las fotografías en la ficha policial, señale la correcta:",
      opciones: [
        "Pueden asociarse fotografías a una orden de búsqueda aunque la persona no haya sido detenida nunca.",
        "Solo hay fotografía si la persona ha sido reseñada (detenida), nunca por una mera O.B.",
        "Las fotografías solo son visibles para los niveles 1 y 3, que realizan controles con presencia física."
      ],
      correcta: 1,
      explicacion: "La fotografía solo existe si hay reseña (detención). La imagen aparece si hay al menos una reseña con reseña fotográfica.",
      fuente: "UD2 · Pestaña Reseñas"
    },
    {
      id: "ai1-ud2-067",
      pregunta: "En una orden de búsqueda, la actuación operativa «ADP» corresponde a:",
      opciones: [
        "Aviso Directo a Patrulla.",
        "Alejamiento y Detención Preventiva.",
        "Averiguación de Domicilio y Paradero."
      ],
      correcta: 2,
      explicacion: "Códigos de actuación: CE (Control Específico), ADP (Averiguación de Domicilio y Paradero), DYP (Detención y Personación)…",
      fuente: "UD2 · Pestaña Órdenes de Búsqueda"
    },
    {
      id: "ai1-ud2-068",
      pregunta: "Al interpretar una orden de alejamiento (Control Específico), el campo que es imprescindible leer para saber qué actuación hay que realizar es:",
      opciones: [
        "Observaciones.",
        "Avisar A.",
        "Nº de SIRAJ."
      ],
      correcta: 0,
      explicacion: "Las Observaciones recogen las particularidades de la orden y la forma de actuar. «Avisar A» indica la unidad a la que acudir si se vulneran las medidas.",
      fuente: "UD2 · Ejemplo orden de alejamiento"
    },
    {
      id: "ai1-ud2-069",
      pregunta: "SIRAJ es:",
      opciones: [
        "El Sistema de Registros Administrativos de apoyo a la Administración de Justicia.",
        "El Sistema Integrado de Reseñas y Antecedentes Judiciales de la Policía Nacional.",
        "La base de datos de señalamientos de difusión internacional."
      ],
      correcta: 0,
      explicacion: "SIRAJ: sistema de información único, de uso restringido principalmente para autoridades policiales y judiciales, de apoyo a órganos judiciales, Ministerio Fiscal, FCSE y otros órganos.",
      fuente: "UD2 · Ejemplo orden de alejamiento"
    },
    {
      id: "ai1-ud2-070",
      pregunta: "Un documento de identidad «en blanco» (antes de ser asignado a una persona):",
      opciones: [
        "Tiene siempre número de soporte y nunca número de identificación.",
        "Tiene siempre número de identificación pero no número de soporte.",
        "Tiene ambos números."
      ],
      correcta: 0,
      explicacion: "Los documentos en blanco solo tienen número de soporte; los expedidos tienen número de identificación además del de soporte.",
      fuente: "UD2 · 2.1.2 Documentos de identidad"
    },
    {
      id: "ai1-ud2-071",
      pregunta: "Para identificar inequívocamente un documento de identidad físico en Argos, se debe consultar por:",
      opciones: [
        "Número de identificación y tipo de documento.",
        "Nombre y apellidos del titular.",
        "Número de soporte y nacionalidad."
      ],
      correcta: 2,
      explicacion: "El número de soporte identifica ese documento físico concreto; se completa con la nacionalidad.",
      fuente: "UD2 · 2.1.2 Documentos de identidad"
    },
    {
      id: "ai1-ud2-072",
      pregunta: "Al consultar un documento, el resultado «VER DOCUMENTO» en color BLANCO indica que:",
      opciones: [
        "El documento tiene algún señalamiento vigente de difusión restringida.",
        "El documento no tiene señalamientos, pero figura en la base de datos del DNI.",
        "El documento tiene señalamiento/s cesado/s, pero ninguno vigente."
      ],
      correcta: 2,
      explicacion: "Rojo: algún señalamiento vigente. Blanco: solo cesados. SIN SEÑALAMIENTOS: ninguno.",
      fuente: "UD2 · 2.1.2 Documentos de identidad"
    },
    {
      id: "ai1-ud2-073",
      pregunta: "Desde Argos, ante un señalamiento CESADO sobre un objeto:",
      opciones: [
        "Se pueden consultar desde Argos tanto los datos del alta como los del atestado que motivó el cese.",
        "Solo se muestran los datos que motivaron el alta; para ver los del cese hay que ir a la aplicación OBJETOS.",
        "Debe realizarse igualmente la actuación indicada en la conducta del señalamiento."
      ],
      correcta: 1,
      explicacion: "La línea sale en verde y no se pueden consultar desde Argos los datos del cese, solo los del alta. Un cesado no requiere actuación operativa.",
      fuente: "UD2 · Señalamiento cesado"
    },
    {
      id: "ai1-ud2-074",
      pregunta: "En la consulta de vehículos de Argos, el filtro «solo vehículos con señalamientos vigentes» está disponible para:",
      opciones: [
        "Los niveles 4 y 6.",
        "Todos los niveles.",
        "Solo el nivel 1."
      ],
      correcta: 0,
      explicacion: "Se consulta por matrícula o bastidor completos (rellenar uno desactiva el otro). El filtro de solo vigentes es para niveles 4 y 6.",
      fuente: "UD2 · 2.1.2 Vehículos"
    },
    {
      id: "ai1-ud2-075",
      pregunta: "Consulta un vehículo marcando el botón «Ver DGT» y obtiene «Ver DATOS DGT» en blanco. Esto significa que:",
      opciones: [
        "Se marcó Ver DGT y el vehículo no tiene ningún señalamiento.",
        "El vehículo tiene todos sus señalamientos cesados.",
        "El vehículo tiene un señalamiento vigente."
      ],
      correcta: 0,
      explicacion: "VER VEHÍCULO rojo: vigente. VER VEHÍCULO blanco: todos cesados. Ver DATOS DGT: sin señalamientos y se marcó Ver DGT. SIN SEÑALAMIENTOS: sin señalamientos y sin Ver DGT.",
      fuente: "UD2 · 2.1.2 Vehículos"
    },
    {
      id: "ai1-ud2-076",
      pregunta: "El número de ordinal de un señalamiento sobre un objeto:",
      opciones: [
        "Tiene 10 dígitos, como el de la persona, y su primer dígito indica la plantilla que lo grabó.",
        "Tiene 13 dígitos, lo identifica de forma única y su primer dígito indica el cuerpo que lo grabó.",
        "Coincide con el número de bastidor (VIN) del vehículo señalado."
      ],
      correcta: 1,
      explicacion: "Ej. 1850000006846: 13 dígitos; el primero indica el cuerpo (1 = PN). Cinta superior roja si vigente, verde si cesado.",
      fuente: "UD2 · 2.1.2 Vehículos"
    },
    {
      id: "ai1-ud2-077",
      pregunta: "Un señalamiento sobre un vehículo tiene cesados el vehículo y la documentación, pero la placa sigue vigente. ¿Cuál es la situación?",
      opciones: [
        "El señalamiento continúa vigente y solo se deberá actuar sobre la placa.",
        "El señalamiento queda cesado y no hay que realizar actuación operativa.",
        "El señalamiento pasa a situación de futuro hasta que se recupere la placa."
      ],
      correcta: 0,
      explicacion: "Cese parcial: mientras quede algún elemento vigente, el señalamiento sigue vigente y se actúa sobre ese elemento.",
      fuente: "UD2 · Cese parcial"
    },
    {
      id: "ai1-ud2-078",
      pregunta: "Cuando una aseguradora indemniza al ciudadano por el valor de su vehículo sustraído, la propiedad pasa a la compañía, lo que se comunica a través de:",
      opciones: [
        "La DGT.",
        "El Consorcio de Compensación de Seguros.",
        "UNESPA."
      ],
      correcta: 2,
      explicacion: "Se comunica a través de UNESPA (asociación de aseguradoras), con la fecha de indemnización y la compañía. Al acceder al señalamiento aparece una ventana de aviso.",
      fuente: "UD2 · Indemnización por aseguradora"
    },
    {
      id: "ai1-ud2-079",
      pregunta: "La consulta de vehículos por número de bastidor (VIN) permite, a diferencia de la consulta por matrícula:",
      opciones: [
        "Consultar con datos parciales del vehículo mediante comodines.",
        "Obtener los señalamientos sin necesidad de acceder a la DGT.",
        "Localizar vehículos sin matricular."
      ],
      correcta: 2,
      explicacion: "El VIN es un código único para cada unidad fabricada; puede mostrar vehículos sin matricular.",
      fuente: "UD2 · Búsqueda por bastidor"
    },
    {
      id: "ai1-ud2-080",
      pregunta: "Le facilitan los datos de una cadena de oro sin inscripción. Respecto a su consulta en Argos:",
      opciones: [
        "No podrá consultarse.",
        "Se consulta desde la categoría Joyas.",
        "Se consulta desde Objetos Numerados."
      ],
      correcta: 0,
      explicacion: "Joyas exige la primera inscripción y Objetos Numerados el número de serie. Sin inscripción no se puede consultar.",
      fuente: "UD2 · Evaluación, pregunta 5"
    },
    {
      id: "ai1-ud2-081",
      pregunta: "Le facilitan una tarjeta de crédito con su código ISIN. Respecto a su consulta en Argos:",
      opciones: [
        "No se contempla.",
        "No se puede consultar porque no se aporta el número de tarjeta.",
        "Podrá consultarse como Medio de Pago."
      ],
      correcta: 2,
      explicacion: "Medios de Pago (tarjetas de crédito, cheques de viaje, talones…) se consultan por nº de cuenta o ISIN, excluyentes.",
      fuente: "UD2 · Evaluación, pregunta 6"
    },
    {
      id: "ai1-ud2-082",
      pregunta: "El código ISIN, utilizado en la consulta de medios de pago, es:",
      opciones: [
        "Un código de 4 letras y 7 números que identifica la entidad bancaria emisora.",
        "El número de 16 dígitos impreso en el anverso de la tarjeta de crédito.",
        "Un código alfanumérico de 12 caracteres que identifica internacionalmente productos financieros."
      ],
      correcta: 2,
      explicacion: "ISIN: 12 caracteres alfanuméricos. El formato de 4 letras + 7 números es el BIC de los contenedores.",
      fuente: "UD2 · Resto de objetos"
    },
    {
      id: "ai1-ud2-083",
      pregunta: "Para consultar un contenedor en Argos se utiliza el número BIC, cuyo formato es:",
      opciones: [
        "8 números + 1 letra.",
        "12 caracteres alfanuméricos.",
        "4 letras + 7 números."
      ],
      correcta: 2,
      explicacion: "BIC: LLLLNNNNNNN (4 letras + 7 números). Solo transporte marítimo. Si se formula mal, la aplicación muestra un error con la forma correcta.",
      fuente: "UD2 · Resto de objetos"
    },
    {
      id: "ai1-ud2-084",
      pregunta: "Para consultar un animal en la categoría «Animales» de Argos, el dato obligatorio es:",
      opciones: [
        "La raza.",
        "El número de chip.",
        "El nombre del animal."
      ],
      correcta: 1,
      explicacion: "El identificador es el nº de chip; raza, nombre y tipo de animal solo filtran respuestas.",
      fuente: "UD2 · Resto de objetos"
    },
    {
      id: "ai1-ud2-085",
      pregunta: "La consulta de un arma en la Intervención de Armas de la Guardia Civil desde Argos facilita:",
      opciones: [
        "Los señalamientos vigentes y cesados del arma, además de sus datos de titularidad.",
        "Los datos administrativos del arma y de su titular, pero no señalamientos.",
        "Las reseñas del titular en la Guardia Civil, obtenidas a través del CDC."
      ],
      correcta: 1,
      explicacion: "La Intervención de Armas de la GC aporta datos del arma y del titular; NO facilita señalamientos.",
      fuente: "UD2 · 2.2 Consultas en otras corporaciones"
    },
    {
      id: "ai1-ud2-086",
      pregunta: "En objetos, el resultado «SIN SEÑALAMIENTOS VIGENTES» en blanco indica que:",
      opciones: [
        "El objeto no tiene ningún señalamiento, ni vigente ni cesado, en ninguna de las bases.",
        "El objeto tiene un señalamiento vigente de difusión restringida que el usuario no puede ver.",
        "El objeto tiene algún señalamiento cesado, pero el usuario no tiene nivel suficiente para verlo."
      ],
      correcta: 2,
      explicacion: "«SIN SEÑALAMIENTOS» = ninguno. «SIN SEÑALAMIENTOS VIGENTES» = tiene alguno cesado que el usuario no puede ver por nivel.",
      fuente: "UD2 · Resultados en objetos"
    },
    {
      id: "ai1-ud2-087",
      pregunta: "La «Búsqueda de personas» del menú «Consultas en otras corporaciones»:",
      opciones: [
        "Da información sobre las órdenes de búsqueda y reseñas grabadas por Guardia Civil y Mossos.",
        "Permite consultar sin año de nacimiento si se aportan el nombre y los apellidos completos.",
        "Exige apellidos y año de nacimiento y da las reseñas de otros cuerpos vía CDC, pero no órdenes de búsqueda."
      ],
      correcta: 2,
      explicacion: "Es una consulta fonética que obliga a apellidos y año de nacimiento; da reseñas de GC, Mossos, Foral y Ertzaintza vía CDC, no O.B. Mismo resultado que «Ir a CDC».",
      fuente: "UD2 · 2.2 Consultas en otras corporaciones"
    },
    {
      id: "ai1-ud2-088",
      pregunta: "El criterio de búsqueda de la «Consulta Informe de Antecedentes» es:",
      opciones: [
        "El número de ordinal.",
        "El número de persona.",
        "El DNI del consultado."
      ],
      correcta: 0,
      explicacion: "Se busca por número de ordinal. Genera un PDF con las detenciones de la PN y las O.B. vigentes, cesadas y futuras de todas las identidades; equivale al icono de Acrobat de la ficha.",
      fuente: "UD2 · 2.3 Informe de antecedentes"
    },
    {
      id: "ai1-ud2-089",
      pregunta: "El informe de antecedentes que se genera desde el icono de Acrobat de la ficha policial solo está disponible para:",
      opciones: [
        "Los niveles 4 o 6.",
        "Todos los niveles.",
        "Los niveles 9 y 10."
      ],
      correcta: 0,
      explicacion: "Solo los niveles 4 o 6, que son los que ven reseñas. Los datos históricos de la ficha (usuario, alta, modificaciones) son de niveles 9 y 10.",
      fuente: "UD2 · Ficha policial"
    },
    {
      id: "ai1-ud2-090",
      pregunta: "La opción «Generación de Informes» de Argos permite consultar:",
      opciones: [
        "Las consultas con control o retroalimentación realizadas por el usuario activo o por la plantilla asociada.",
        "Las consultas de investigación realizadas por cualquier funcionario de la plantilla en una fecha concreta.",
        "Todas las consultas de la base de datos de un DNI cualquiera."
      ],
      correcta: 0,
      explicacion: "Genera informes de las consultas con control (retroalimentación) del usuario activo (solo por su DNI; basta la fecha) o de la plantilla.",
      fuente: "UD2 · 2.5 Generación de informes"
    },
    {
      id: "ai1-ud2-091",
      pregunta: "Las consultas de investigación de Argos (menú Investigación):",
      opciones: [
        "No requieren datos de control ni presencia física y no generan retroalimentación.",
        "Exigen cumplimentar el motivo de consulta y retroalimentan el sistema.",
        "Devuelven un resultado con una interpretación distinta a la de las consultas operativas."
      ],
      correcta: 0,
      explicacion: "Son la misma consulta sin «Motivo de Consulta»: no almacenan nada para no «falsear» la información. La interpretación del resultado es idéntica.",
      fuente: "UD2 · 3. Consultas de investigación"
    },
    {
      id: "ai1-ud2-092",
      pregunta: "¿Por qué es necesaria la presencia física de la entidad en las consultas operativas?",
      opciones: [
        "Porque Argos verifica la geolocalización del terminal con la localidad indicada en los datos de control.",
        "Porque solo con presencia física se permite el acceso a las bases de datos SIS e Interpol.",
        "Porque, si no, se grabarían datos de control falsos que inducirían a error a los investigadores."
      ],
      correcta: 2,
      explicacion: "Los datos de control alimentan la explotación posterior; sin presencia física serían datos falsos. Para consultar sin presencia física están las consultas de investigación (nivel 6).",
      fuente: "UD2 · 2.1 Consultas operativas"
    },
    {
      id: "ai1-ud2-093",
      pregunta: "En el Listado de Señalamientos de un vehículo, los señalamientos con el mismo estado se ordenan por origen según el siguiente orden:",
      opciones: [
        "CNP, BDSN, SIS e Interpol.",
        "Interpol, SIS, BDSN y CNP.",
        "Por orden alfabético de la marca."
      ],
      correcta: 0,
      explicacion: "Primero vigentes y luego cesados; mismo estado → por origen CNP, BDSN, SIS e Interpol; mismo origen → por fecha del documento policial descendente.",
      fuente: "UD2 · Pantalla del vehículo"
    },
    {
      id: "ai1-ud2-094",
      pregunta: "En la pantalla del vehículo, el botón «Ver Propietario» muestra, entre otros datos:",
      opciones: [
        "El resto de vehículos a nombre del titular, indicando cuáles tienen señalamientos.",
        "Únicamente el nombre, el DNI y el domicilio fiscal del titular según la DGT.",
        "Los demás vehículos del titular, sin indicar si tienen señalamientos."
      ],
      correcta: 2,
      explicacion: "«Ver Propietario» muestra los demás vehículos del titular sin indicar si tienen o no señalamientos.",
      fuente: "UD2 · Pantalla del vehículo"
    }
  ]
});
