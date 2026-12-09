/* Aplicaciones Informáticas I · UD4 · ORION */
registrarTema({
  id: "ai1-ud4",
  numero: 4,
  titulo: "UD4 · Orion",
  asignatura: "Aplicaciones Informáticas I",
  preguntas: [
    {
      id: "ai1-ud4-001",
      pregunta: "ORION es:",
      opciones: [
        "La aplicación de gestión de señalamientos sobre objetos de interés policial, basada en software libre.",
        "Un sistema de investigación policial, de software libre, que explota a la vez la información de los Sistemas Policiales.",
        "La aplicación para la confección de atestados y la gestión de los libros registro de detenidos."
      ],
      correcta: 1,
      explicacion: "Orion busca y visualiza los documentos policiales indexados en su motor de búsqueda desde varias perspectivas (pestañas, tablas, grafos…).",
      fuente: "UD4 · 1.1 Introducción"
    },
    {
      id: "ai1-ud4-002",
      pregunta: "ORION está basado en:",
      opciones: [
        "Software propietario.",
        "Software libre.",
        "Inteligencia artificial generativa."
      ],
      correcta: 1,
      explicacion: "Es un sistema informático de investigación policial basado en software libre.",
      fuente: "UD4 · 1.1 Introducción"
    },
    {
      id: "ai1-ud4-003",
      pregunta: "¿Qué información aporta SIDENPOL a ORION?",
      opciones: [
        "Los atestados y los libros registro (Detenidos, Identificados…).",
        "Los hechos policiales grabados para la estadística y sus calificaciones.",
        "Los partes de viajeros de hospederías y las API de vuelos y barcos."
      ],
      correcta: 0,
      explicacion: "SIDENPOL aporta atestados y libros registro (pestañas SIDENPOL y LIBROS). Los hechos para estadística son de HIPEST; los partes de viajeros, de ARGOS.",
      fuente: "UD4 · 1.1 Introducción"
    },
    {
      id: "ai1-ud4-004",
      pregunta: "Los usuarios de ORION son gestionados por:",
      opciones: [
        "La Secretaría de Estado de Seguridad, con un único nivel de acceso.",
        "Los delegados de informática, existiendo diferentes niveles de acceso.",
        "El propio usuario, que se habilita las aplicaciones desde el menú «Aplicaciones»."
      ],
      correcta: 1,
      explicacion: "Los usuarios los gestionan los delegados de informática, con distintos niveles de acceso.",
      fuente: "UD4 · 1.2 Acceso"
    },
    {
      id: "ai1-ud4-005",
      pregunta: "Un usuario de ORION que no tiene acceso a HIPEST realiza una consulta con todas las aplicaciones marcadas. ¿Qué ocurrirá?",
      opciones: [
        "Obtendrá resultados de HIPEST, pero sin poder ver el detalle.",
        "La consulta dará error y no devolverá ningún resultado.",
        "No le devolverá resultados obtenidos de HIPEST."
      ],
      correcta: 2,
      explicacion: "El usuario solo obtiene resultados de las aplicaciones en las que está autorizado.",
      fuente: "UD4 · 1.2 Acceso"
    },
    {
      id: "ai1-ud4-006",
      pregunta: "El tiempo máximo de trabajo permitido en una sesión de ORION es de:",
      opciones: [
        "30 minutos.",
        "Una hora.",
        "Dos horas."
      ],
      correcta: 1,
      explicacion: "Transcurrida una hora el usuario se desconecta automáticamente y debe volver a iniciar sesión. (En Argos, la sesión caduca tras 30 minutos de inactividad.)",
      fuente: "UD4 · 1.2 Acceso"
    },
    {
      id: "ai1-ud4-007",
      pregunta: "A la aplicación ORION de formación se accede:",
      opciones: [
        "A través del enlace situado en la plataforma de teleformación (Moodle), con sus credenciales.",
        "A través de WEBPOL, con certificado digital en WebpolPass y «Mis Aplicaciones».",
        "Desde el menú «Investigación» de Argos, con nivel 6 de formación."
      ],
      correcta: 0,
      explicacion: "Real: WEBPOL con certificado digital en WebpolPass («Mis Aplicaciones»). Formación: enlace en Moodle.",
      fuente: "UD4 · 1.2 Acceso"
    },
    {
      id: "ai1-ud4-008",
      pregunta: "Las tres funcionalidades básicas que aparecen en la barra de menús de ORION son:",
      opciones: [
        "Investigación, Grafos y Relación de Entidades.",
        "Consultas, Altas y Ceses.",
        "Filtro global, Filtro específico y Grafos."
      ],
      correcta: 0,
      explicacion: "De izquierda a derecha: Investigación, Grafos y Relación de Entidades.",
      fuente: "UD4 · 1.2 Pantalla principal"
    },
    {
      id: "ai1-ud4-009",
      pregunta: "En el menú «Aplicaciones» de la parte superior derecha de ORION, una aplicación con un aspa roja indica:",
      opciones: [
        "Que la aplicación está temporalmente fuera de servicio.",
        "Que la aplicación tiene resultados no leídos.",
        "Que el usuario no tiene acceso a esa aplicación."
      ],
      correcta: 2,
      explicacion: "Marca verde (visto) = con acceso; aspa roja = sin acceso.",
      fuente: "UD4 · 1.2 Pantalla principal"
    },
    {
      id: "ai1-ud4-010",
      pregunta: "Según el panel de novedades de ORION, la información de hospederías está indexada:",
      opciones: [
        "Hasta el 1 de diciembre de 2024; desde el 2 de diciembre de 2024 hay que consultarla en ARGOS.",
        "Desde el 1 de diciembre de 2024; la anterior solo puede consultarse en ARGOS.",
        "Sin límite temporal, al estar integrada la aplicación ARGOS en ORION."
      ],
      correcta: 0,
      explicacion: "Por protección de datos y asignación de niveles, ORION solo muestra hospederías hasta el 1-12-2024; después, solo en ARGOS.",
      fuente: "UD4 · Panel de novedades"
    },
    {
      id: "ai1-ud4-011",
      pregunta: "Según la novedad v2.1 de ORION, pueden acceder a la información de la aplicación GATI:",
      opciones: [
        "Todos los investigadores con al menos nivel 6 en ARGOS.",
        "Todos los usuarios de ORION, con independencia de su nivel en otras aplicaciones.",
        "Solo las Unidades de Inteligencia, con usuarios gestionados por la DAO-UPEC."
      ],
      correcta: 0,
      explicacion: "v2.1: acceso a GATI para investigadores con al menos nivel 6 en ARGOS. Se devuelve la información pasiva libre de investigaciones cerradas y los Archivos coincidentes.",
      fuente: "UD4 · Novedades v2.1"
    },
    {
      id: "ai1-ud4-012",
      pregunta: "Si un dato consultado en ORION con GATI seleccionada está grabado en una investigación activa o pasiva catalogada:",
      opciones: [
        "El titular de esa investigación recibe una comunicación automática del hit.",
        "Se muestra íntegramente al consultante, siempre que tenga nivel 6 en ARGOS.",
        "La consulta queda bloqueada hasta que el titular de la investigación la autorice."
      ],
      correcta: 0,
      explicacion: "El titular recibe una comunicación automática del hit para, si lo desea, contactar con la unidad consultante.",
      fuente: "UD4 · Novedades v2.1"
    },
    {
      id: "ai1-ud4-013",
      pregunta: "Según la novedad v2.0, en «Relación de entidades» se añadieron a las entidades de interés policial extraídas de los documentos:",
      opciones: [
        "Fotografías, huellas y perfiles de ADN.",
        "Números de vuelo y establecimientos hoteleros.",
        "Matrículas, criptomonedas e IPs."
      ],
      correcta: 2,
      explicacion: "v2.0: integración de la Estructura de Inteligencia (GATI y ARCHIVA), filtro «Descripciones Físicas» en Investigación y matrículas, criptomonedas e IPs en Relación de entidades.",
      fuente: "UD4 · Novedades v2.0"
    },
    {
      id: "ai1-ud4-014",
      pregunta: "En la versión v2.0 de ORION se integró la Estructura de Inteligencia mediante las aplicaciones:",
      opciones: [
        "SIDENPOL y HIPEST.",
        "VERIFICA y ABC.",
        "GATI y ARCHIVA."
      ],
      correcta: 2,
      explicacion: "GATI y ARCHIVA, accesibles a las Unidades de Inteligencia, con gestión de usuarios de la DAO-UPEC.",
      fuente: "UD4 · Novedades v2.0"
    },
    {
      id: "ai1-ud4-015",
      pregunta: "Indique qué característica posee el «Filtro Global» en ORION:",
      opciones: [
        "Realiza las búsquedas de forma literal.",
        "Puede utilizar comodines como «*» y «?».",
        "Puede realizar búsquedas invertidas."
      ],
      correcta: 0,
      explicacion: "El filtro global hace búsqueda literal (mismos caracteres y mismo orden). Los comodines y la búsqueda invertida son de los filtros específicos.",
      fuente: "UD4 · Evaluación, pregunta 1"
    },
    {
      id: "ai1-ud4-016",
      pregunta: "En el filtro global de ORION, consultar «Bruce Banner»:",
      opciones: [
        "Devuelve también los documentos donde aparezca «Brucee Baner», porque suena igual.",
        "No es lo mismo que consultar «Banner Bruce», ya que la búsqueda es literal y en el mismo orden.",
        "Devuelve los mismos resultados que «Banner Bruce»."
      ],
      correcta: 1,
      explicacion: "Búsqueda literal y en el mismo orden: «Bruce Banner» ≠ «Brucee Baner» ≠ «Banner Bruce».",
      fuente: "UD4 · 2.1 Filtro global"
    },
    {
      id: "ai1-ud4-017",
      pregunta: "Para consultar en el filtro global un número de teléfono, cuenta bancaria, tarjeta de crédito, DNI o NIE, el usuario deberá:",
      opciones: [
        "Escribir el término todo junto, sin espacios, ni puntos, ni guiones.",
        "Escribirlo tal como figura en el documento original, con sus espacios y guiones.",
        "Utilizar el comodín «*» al final."
      ],
      correcta: 0,
      explicacion: "Excepción alfanumérica: se escribe todo junto y ORION devuelve todas las coincidencias, independientemente de cómo estén grabadas.",
      fuente: "UD4 · 2.1 Excepción alfanumérica"
    },
    {
      id: "ai1-ud4-018",
      pregunta: "Si busca la matrícula 7038ZUZ en el filtro global, obtendrá resultado positivo si estuviera grabada como:",
      opciones: [
        "7038ZUZ, 7038-ZUZ o 7038 ZUZ.",
        "Solo 7038ZUZ, sin espacios ni guiones.",
        "Solo 7038-ZUZ, el formato de la DGT."
      ],
      correcta: 0,
      explicacion: "Para entidades alfanuméricas ORION devuelve las coincidencias independientemente del formato de grabación.",
      fuente: "UD4 · 2.1 Excepción alfanumérica"
    },
    {
      id: "ai1-ud4-019",
      pregunta: "El filtro global de ORION busca los términos introducidos en:",
      opciones: [
        "Solo los campos estructurados, introducidos mediante desplegables o cajas de texto.",
        "Solo los textos libres, como la declaración de un atestado o un parte de intervención.",
        "Los campos estructurados y no estructurados (texto libre) de los sistemas seleccionados."
      ],
      correcta: 2,
      explicacion: "Busca en campos estructurados (desplegables, cajas de texto) y no estructurados (texto libre de una declaración, un parte de intervención…).",
      fuente: "UD4 · 2.1 Dónde busca"
    },
    {
      id: "ai1-ud4-020",
      pregunta: "En el filtro global se introducen los términos «Madrid», «Robo», «Vehículo» y «Hulk» como filtros separados. ORION mostrará:",
      opciones: [
        "Los documentos que contengan al menos uno de los cuatro términos, ordenados por coincidencias.",
        "Los documentos que contengan los cuatro términos a la vez, en cualquier parte del documento.",
        "Solo los documentos donde aparezcan los cuatro términos seguidos y en ese mismo orden."
      ],
      correcta: 1,
      explicacion: "Cada término es un filtro (burbuja). Cuantos más filtros, más se acota: el documento debe contenerlos todos al unísono.",
      fuente: "UD4 · 2.1 Burbujas"
    },
    {
      id: "ai1-ud4-021",
      pregunta: "Tras una búsqueda en ORION, el número sobre fondo amarillo indica:",
      opciones: [
        "El número de coincidencias encontradas.",
        "El número de consultas realizadas.",
        "El número de filtros aplicados."
      ],
      correcta: 0,
      explicacion: "Número sobre fondo amarillo = coincidencias. Superíndice azul junto a «Investigación» = número de consultas realizadas.",
      fuente: "UD4 · 2.1 Indicadores"
    },
    {
      id: "ai1-ud4-022",
      pregunta: "En el panel «Parámetros de la búsqueda», la opción que realiza una nueva búsqueda copiando todos los criterios ya establecidos y manteniendo la anterior consulta es:",
      opciones: [
        "Editar filtros.",
        "Copiar filtros.",
        "Nueva búsqueda."
      ],
      correcta: 1,
      explicacion: "Copiar filtros: nueva búsqueda con los mismos criterios, manteniendo la anterior. Editar filtros: modifica la consulta actual. Nueva búsqueda: formulario vacío, manteniendo la anterior.",
      fuente: "UD4 · 2.1 Parámetros de la búsqueda"
    },
    {
      id: "ai1-ud4-023",
      pregunta: "La opción «Editar filtros» de ORION:",
      opciones: [
        "Modifica la consulta actual editando sus parámetros.",
        "Abre un formulario vacío manteniendo la consulta anterior.",
        "Borra todas las consultas realizadas."
      ],
      correcta: 0,
      explicacion: "Editar filtros modifica la consulta actual. Para borrar todas las consultas está el botón rojo «Limpiar búsquedas».",
      fuente: "UD4 · 2.1 Parámetros de la búsqueda"
    },
    {
      id: "ai1-ud4-024",
      pregunta: "El botón rojo «Limpiar búsquedas» de ORION:",
      opciones: [
        "Elimina únicamente los filtros de la búsqueda actual, manteniendo las anteriores.",
        "Desmarca todas las aplicaciones del desplegable y el rango de fechas.",
        "Borra todas las consultas realizadas hasta el momento en la aplicación."
      ],
      correcta: 2,
      explicacion: "«Limpiar búsquedas» borra todas las consultas realizadas hasta el momento.",
      fuente: "UD4 · 2.1 Parámetros de la búsqueda"
    },
    {
      id: "ai1-ud4-025",
      pregunta: "Introduce en el filtro global «Robert Bruce Banner» y pulsa intro (un único filtro). ORION devolverá:",
      opciones: [
        "Documentos donde aparezcan las tres palabras en cualquier orden.",
        "Documentos donde conste esa frase exacta y en ese orden.",
        "También documentos con «Robert Manuel Bruce Banner»."
      ],
      correcta: 1,
      explicacion: "Como frase literal es más restrictiva: no devolvería «Robert Manuel Bruce Banner» ni «Robert Banner Bruce».",
      fuente: "UD4 · 2.1 Consultar a una persona"
    },
    {
      id: "ai1-ud4-026",
      pregunta: "Si introduce «Robert», «Bruce» y «Banner» como tres filtros separados en el filtro global:",
      opciones: [
        "Puede devolver más resultados de los deseados, aunque los términos sean de personas distintas.",
        "La búsqueda es más restrictiva que la frase literal, porque cada filtro acota los resultados.",
        "Solo devuelve documentos con las tres palabras seguidas, aunque estén en distinto orden."
      ],
      correcta: 0,
      explicacion: "Con tres filtros devolvería, por ejemplo, un documento con «Robert Pérez», «Antonio Bruce» y «Juan Banner».",
      fuente: "UD4 · 2.1 Consultar a una persona"
    },
    {
      id: "ai1-ud4-027",
      pregunta: "En los resultados de una investigación en ORION, cada pestaña corresponde a:",
      opciones: [
        "Un tipo de entidad de interés policial (documentos, teléfonos, emails…).",
        "Un año de grabación de los documentos, en orden cronológico.",
        "Un sistema policial de los seleccionados donde existen resultados coincidentes."
      ],
      correcta: 2,
      explicacion: "Cada pestaña es un sistema policial con resultados, con una tabla ordenada cronológicamente. Las pestañas por tipo de entidad son de «Relación de entidades».",
      fuente: "UD4 · 2.1 Interpretar resultados"
    },
    {
      id: "ai1-ud4-028",
      pregunta: "En los resultados de ORION, al pulsar el icono de la estrella en un registro:",
      opciones: [
        "Queda marcado como leído, con fondo gris.",
        "Se abre la pantalla de detalle.",
        "Queda marcado en amarillo como relevante."
      ],
      correcta: 2,
      explicacion: "Estrella → relevante (amarillo). Ojo → amplía el detalle y marca como leído (fondo gris).",
      fuente: "UD4 · 2.1 Relevante y leído"
    },
    {
      id: "ai1-ud4-029",
      pregunta: "Respecto a las marcas «relevante» y «leído» de ORION, señale la correcta:",
      opciones: [
        "Son marcas independientes: un resultado relevante puede aparecer en «No leídos».",
        "Un registro marcado como relevante pasa automáticamente a leído.",
        "Solo se puede filtrar por «Relevantes»."
      ],
      correcta: 0,
      explicacion: "Son marcas independientes. En «Mostrar» se puede filtrar por Relevantes, Leídos y No leídos.",
      fuente: "UD4 · 2.1 Relevante y leído"
    },
    {
      id: "ai1-ud4-030",
      pregunta: "En la pestaña SIDENPOL, el número de atestado se muestra en un formato de 10 dígitos. El registro 2020015026 corresponde a:",
      opciones: [
        "El atestado número 2020 del año 15026.",
        "El atestado número 15026 del año 2020.",
        "El atestado número 015026 de la plantilla 2020."
      ],
      correcta: 1,
      explicacion: "Los 4 primeros dígitos son el año y los restantes el número, rellenando con ceros hasta 10 caracteres (2020 + 0 + 15026).",
      fuente: "UD4 · Pestaña SIDENPOL"
    },
    {
      id: "ai1-ud4-031",
      pregunta: "Quiere buscar en el filtro global el atestado número 345 del año 2023. ¿Qué debe introducir?",
      opciones: [
        "2023000345.",
        "345/2023.",
        "20230345."
      ],
      correcta: 0,
      explicacion: "Año (4 dígitos) + ceros de relleno + número, hasta completar 10 caracteres: 2023 + 000 + 345.",
      fuente: "UD4 · Pestaña SIDENPOL"
    },
    {
      id: "ai1-ud4-032",
      pregunta: "En el detalle de SIDENPOL, la zona «Personas en las diligencias» solo será visible si:",
      opciones: [
        "Se han rellenado las pestañas de denunciantes, detenidos, declarantes, etc. desde PROMETEO.",
        "Las diligencias se han copiado desde un fichero de texto tipo Word al final de la investigación.",
        "El usuario tiene al menos nivel 6 en ARGOS y acceso a SIDENPOL."
      ],
      correcta: 0,
      explicacion: "Si la unidad copia las diligencias desde un fichero de texto tipo Word sin rellenar esas pestañas, la persona no aparecerá en ORION.",
      fuente: "UD4 · Pestaña SIDENPOL"
    },
    {
      id: "ai1-ud4-033",
      pregunta: "Si el atestado consultado está protegido mediante clave en SIDENPOL, el detalle que muestra ORION:",
      opciones: [
        "Permite acceder al atestado introduciendo la clave facilitada por la unidad propietaria.",
        "No permite el acceso e indica que se contacte con la unidad propietaria.",
        "Muestra el atestado completo solo a los usuarios con nivel 6 en ARGOS."
      ],
      correcta: 1,
      explicacion: "Mensaje: «Atestado con clave. Si desea acceder a este atestado, póngase en contacto con la unidad propietaria.»",
      fuente: "UD4 · Pestaña SIDENPOL"
    },
    {
      id: "ai1-ud4-034",
      pregunta: "Al pulsar el icono de grafo junto a una persona en los resultados de una investigación, ORION genera:",
      opciones: [
        "El grafo más completo, con fuerza y profundidad máximas.",
        "El grafo más básico, con los valores mínimos de fuerza y de nivel.",
        "Un listado de documentos asociados."
      ],
      correcta: 1,
      explicacion: "Desde los resultados de Investigación se obtiene el grafo más básico (fuerza y nivel mínimos).",
      fuente: "UD4 · Pestaña SIDENPOL"
    },
    {
      id: "ai1-ud4-035",
      pregunta: "El icono de la lupa (consulta de investigación) junto a una persona en los resultados de ORION:",
      opciones: [
        "Lanza una consulta de esa persona a todos los sistemas policiales.",
        "Abre la ficha policial de esa persona en la aplicación PERSONAS.",
        "Genera el grafo de la persona con los valores mínimos de fuerza y nivel."
      ],
      correcta: 0,
      explicacion: "Equivale al filtro específico Persona estándar con NOMBRE APELLIDOS AÑO y, en su caso, DNI.",
      fuente: "UD4 · Pestaña SIDENPOL"
    },
    {
      id: "ai1-ud4-036",
      pregunta: "La pestaña VUELOS de ORION muestra la información avanzada de pasajeros (API) de:",
      opciones: [
        "Todos los vuelos nacionales e internacionales que operan en aeropuertos españoles.",
        "Los vuelos con origen fuera del espacio Schengen que aterrizan en España.",
        "Los vuelos que salen de territorio nacional con destino fuera del espacio Schengen."
      ],
      correcta: 1,
      explicacion: "API de compañías aéreas: vuelos internacionales con origen fuera de Schengen que aterrizan en España. Los datos se envían al cerrarse la lista de embarque.",
      fuente: "UD4 · Pestaña VUELOS"
    },
    {
      id: "ai1-ud4-037",
      pregunta: "La pestaña SEÑALAMIENTOS de ORION informa sobre:",
      opciones: [
        "Los señalamientos de objetos sustraídos relacionados con la persona, como vehículos robados.",
        "Los controles realizados sobre la persona desde las consultas operativas de ARGOS.",
        "Las órdenes de búsqueda de las personas consultadas, obtenidas de la ficha policial de PERSONAS."
      ],
      correcta: 2,
      explicacion: "Trampa típica: «Señalamientos» en ORION = órdenes de búsqueda de personas. Los señalamientos de objetos están en la pestaña OBJETOS.",
      fuente: "UD4 · Pestaña SEÑALAMIENTOS"
    },
    {
      id: "ai1-ud4-038",
      pregunta: "Desde ORION, si interesa conocer si una orden de búsqueda está vigente o cesada, hay que:",
      opciones: [
        "Mirar el color de la fila en la pestaña SEÑALAMIENTOS.",
        "Generar el grafo de la persona.",
        "Consultar en ARGOS o pulsar el botón «Ver en Personas»."
      ],
      correcta: 2,
      explicacion: "ORION no indica si está vigente o cesada: hay que consultar ARGOS o «Ver en Personas» (no operativo en formación). Igual en objetos con «Ver en Objetos».",
      fuente: "UD4 · Pestaña SEÑALAMIENTOS"
    },
    {
      id: "ai1-ud4-039",
      pregunta: "La pestaña CONTROLES de ORION muestra:",
      opciones: [
        "Los controles de alcoholemia y drogas grabados por las unidades de tráfico.",
        "Los pasos fronterizos registrados manualmente o mediante sistemas automáticos.",
        "Los controles policiales a personas y objetos realizados desde las consultas operativas de ARGOS."
      ],
      correcta: 2,
      explicacion: "Fecha, plantilla, tipo de control, indicativo, observaciones y número de personas, vehículos, documentos y objetos controlados.",
      fuente: "UD4 · Pestaña CONTROLES"
    },
    {
      id: "ai1-ud4-040",
      pregunta: "La pestaña FRONTERAS de ORION obtiene sus datos de:",
      opciones: [
        "ARGOS y de los sistemas automáticos VERIFICA y ABC.",
        "Solo de las API de vuelos y barcos facilitadas por las compañías.",
        "La base de datos SIS, con los cruces del espacio Schengen."
      ],
      correcta: 0,
      explicacion: "Personas consultadas en paso fronterizo mediante ARGOS, VERIFICA o ABC: fecha, frontera, tipo (aérea, terrestre, marítima), sentido (entrada/salida)…",
      fuente: "UD4 · Pestaña FRONTERAS"
    },
    {
      id: "ai1-ud4-041",
      pregunta: "La pestaña HIPEST de ORION muestra:",
      opciones: [
        "Los atestados completos en PDF, con acceso desde «Ver Atestado».",
        "Los hechos policiales que quedan grabados en la aplicación HIPEST (estadística).",
        "Los partes de intervención y los filiados en cada actuación."
      ],
      correcta: 1,
      explicacion: "HIPEST: fecha del hecho, tipo de hecho, calificación, plantilla y atestado.",
      fuente: "UD4 · Pestaña HIPEST"
    },
    {
      id: "ai1-ud4-042",
      pregunta: "¿Cuál de los siguientes libros registro de SIDENPOL NO aparece en la pestaña LIBROS de ORION?",
      opciones: [
        "Libro de Identificados.",
        "Libro de Objetos Intervenidos.",
        "Libro de Menores e Incapaces en situación de Riesgo."
      ],
      correcta: 1,
      explicacion: "Libros: Detenidos, Menores Detenidos, Identificados y Menores e Incapaces en situación de Riesgo.",
      fuente: "UD4 · Pestaña LIBROS"
    },
    {
      id: "ai1-ud4-043",
      pregunta: "En el detalle del Libro de Detenidos, la zona que muestra las incidencias (ingreso en calabozos, cacheo, salida para puesta a disposición judicial) es:",
      opciones: [
        "Zona Información de la detención.",
        "Zona Custodia.",
        "Zona Identificación de la persona."
      ],
      correcta: 1,
      explicacion: "Zona Custodia: un registro por incidencia, con fecha y hora, responsable, tipo e incidencia.",
      fuente: "UD4 · Pestaña LIBROS"
    },
    {
      id: "ai1-ud4-044",
      pregunta: "Para optimizar las búsquedas, los resultados de ORION están limitados a:",
      opciones: [
        "500 registros.",
        "10 000 registros.",
        "1000 registros."
      ],
      correcta: 2,
      explicacion: "Aviso amarillo de «Búsqueda limitada»: conviene acotar, porque el usuario desconoce el número total de positivos.",
      fuente: "UD4 · Búsqueda limitada"
    },
    {
      id: "ai1-ud4-045",
      pregunta: "¿Cuántos filtros específicos ofrece el menú «Investigación» de ORION?",
      opciones: [
        "4.",
        "8.",
        "6."
      ],
      correcta: 1,
      explicacion: "8 filtros: Persona, Descripción física, Hecho delictivo, Plantilla, Texto libre, Alojamiento, Vuelo y Vehículo. En Relación de entidades solo hay 4.",
      fuente: "UD4 · 2.2 Filtro específico"
    },
    {
      id: "ai1-ud4-046",
      pregunta: "¿Cuáles son los tipos de búsqueda que se pueden realizar en el «Filtro Específico» de «Persona»?",
      opciones: [
        "Estándar y fonética.",
        "Difusa e invertida.",
        "Las dos respuestas anteriores son correctas."
      ],
      correcta: 2,
      explicacion: "Los cuatro tipos son estándar, fonética, difusa e invertida.",
      fuente: "UD4 · Evaluación, pregunta 2"
    },
    {
      id: "ai1-ud4-047",
      pregunta: "En la búsqueda estándar del filtro Persona, el comodín «?»:",
      opciones: [
        "Sustituye a cualquier secuencia de caracteres, incluidas las vacías.",
        "Sustituye a un único carácter.",
        "Invierte el orden de los términos."
      ],
      correcta: 1,
      explicacion: "«*» sustituye a cualquier secuencia (incluso vacía); «?» a un único carácter.",
      fuente: "UD4 · 2.2.1 Filtro Persona"
    },
    {
      id: "ai1-ud4-048",
      pregunta: "En el filtro específico Persona, si se usan comodines en la búsqueda estándar:",
      opciones: [
        "No busca en los textos libres.",
        "Busca también en los textos libres.",
        "Se convierte automáticamente en búsqueda difusa."
      ],
      correcta: 0,
      explicacion: "El filtro Persona busca también en textos libres, siempre que no se usen comodines.",
      fuente: "UD4 · 2.2.1 Filtro Persona"
    },
    {
      id: "ai1-ud4-049",
      pregunta: "La búsqueda fonética del filtro Persona:",
      opciones: [
        "Encuentra palabras que suenan igual (Helena y Elena) y además consulta en campos de texto libre.",
        "Encuentra palabras que suenan igual, pero ya no consulta en campos de texto libre.",
        "Permite el uso de comodines."
      ],
      correcta: 1,
      explicacion: "La fonética pasa un algoritmo de fonetización a nombres y apellidos, pero no busca en texto libre. Los comodines solo en estándar.",
      fuente: "UD4 · 2.2.1 Filtro Persona"
    },
    {
      id: "ai1-ud4-050",
      pregunta: "Desconoce cómo se escribe correctamente el apellido de una persona y sospecha que hay errores tipográficos. ¿Qué tipo de búsqueda del filtro Persona es la adecuada?",
      opciones: [
        "Invertida.",
        "Difusa.",
        "Estándar."
      ],
      correcta: 1,
      explicacion: "La difusa crea todas las posibles variaciones del criterio para datos con errores tipográficos.",
      fuente: "UD4 · 2.2.1 Filtro Persona"
    },
    {
      id: "ai1-ud4-051",
      pregunta: "Al consultar en «Filtro específico» con búsqueda «Difusa» una persona con nombre Sebastián, ¿a qué distancia consultará ORION?",
      opciones: [
        "Cero.",
        "Uno.",
        "Dos."
      ],
      correcta: 2,
      explicacion: "Sebastián tiene 9 caracteres (más de 5) → hasta 2 variaciones → distancia 2.",
      fuente: "UD4 · Evaluación, pregunta 4"
    },
    {
      id: "ai1-ud4-052",
      pregunta: "En la búsqueda difusa, para una palabra de entre 3 y 5 caracteres, como «Luis», ORION realiza combinaciones cambiando:",
      opciones: [
        "Ningún carácter.",
        "2 caracteres.",
        "1 carácter."
      ],
      correcta: 2,
      explicacion: "Menos de 3 caracteres: distancia 0. De 3 a 5: distancia 1. Más de 5: distancia 2.",
      fuente: "UD4 · Búsqueda difusa"
    },
    {
      id: "ai1-ud4-053",
      pregunta: "En la búsqueda difusa, para el apellido «Li» (2 caracteres), la distancia aplicada es:",
      opciones: [
        "0: no realiza variaciones.",
        "1.",
        "2."
      ],
      correcta: 0,
      explicacion: "Con menos de 3 caracteres no se realizan variaciones (distancia 0).",
      fuente: "UD4 · Búsqueda difusa"
    },
    {
      id: "ai1-ud4-054",
      pregunta: "En la búsqueda difusa, los espacios en blanco:",
      opciones: [
        "Se ignoran siempre, para no penalizar los nombres compuestos.",
        "Obligan a usar distancia 0 en las palabras que los contienen.",
        "Cuentan como un carácter más, tanto para añadirlos como para omitirlos."
      ],
      correcta: 2,
      explicacion: "Los espacios en blanco son como un carácter más.",
      fuente: "UD4 · Búsqueda difusa"
    },
    {
      id: "ai1-ud4-055",
      pregunta: "La búsqueda invertida del filtro Persona es especialmente útil cuando:",
      opciones: [
        "Se desconoce el orden de las palabras del nombre completo.",
        "El nombre puede contener errores tipográficos o letras cambiadas.",
        "Se quiere buscar el nombre solo en los textos libres de los atestados."
      ],
      correcta: 0,
      explicacion: "Busca todas las combinaciones posibles entre los términos del nombre completo.",
      fuente: "UD4 · 2.2.1 Filtro Persona"
    },
    {
      id: "ai1-ud4-056",
      pregunta: "Una búsqueda invertida de «Martín Alonso Tomás», nacido en 1986, generará:",
      opciones: [
        "6 combinaciones.",
        "3 combinaciones.",
        "9 combinaciones."
      ],
      correcta: 0,
      explicacion: "Con tres términos salen 6 combinaciones posibles de nombre y apellidos.",
      fuente: "UD4 · Búsqueda invertida"
    },
    {
      id: "ai1-ud4-057",
      pregunta: "En la burbuja de un filtro Persona aparece la letra «(F)». Esto indica que la búsqueda es de tipo:",
      opciones: [
        "Filtrada.",
        "Fuerza.",
        "Fonética."
      ],
      correcta: 2,
      explicacion: "(E) Estándar, (F) Fonética, (D) Difusa, (I) Invertida.",
      fuente: "UD4 · 2.2.1 Recuerda"
    },
    {
      id: "ai1-ud4-058",
      pregunta: "El filtro específico «Descripción física» permite acceder a rasgos físicos procedentes, entre otras, de:",
      opciones: [
        "Las API de vuelos y los controles fronterizos de VERIFICA y ABC.",
        "La base de datos del DNI y la de extranjería (Adexttra).",
        "La aplicación PERSONAS (ficha policial) y las comparecencias de PROMETEO."
      ],
      correcta: 2,
      explicacion: "PERSONAS y PROMETEO (pestaña «características autores» y descripciones de denuncias de desapariciones). Se añaden con el icono «+» azul.",
      fuente: "UD4 · 2.2.2 Descripción física"
    },
    {
      id: "ai1-ud4-059",
      pregunta: "Al buscar con el filtro «Hecho delictivo», NO aparecerán las pestañas:",
      opciones: [
        "SIDENPOL e HIPEST, al no tener campo de hecho delictivo.",
        "Hospederías, Vuelos y Navieras.",
        "Reseñas, Señalamientos y Partes de intervención."
      ],
      correcta: 1,
      explicacion: "En esos sistemas no existe el campo hecho delictivo: sirven para controlar personas, no para conocer tipos delictivos.",
      fuente: "UD4 · 2.2.3 Hecho delictivo"
    },
    {
      id: "ai1-ud4-060",
      pregunta: "El icono del escudo en una burbuja de filtros específicos corresponde al filtro:",
      opciones: [
        "Plantilla (organismo policial).",
        "Hecho delictivo.",
        "Persona (tipo estándar)."
      ],
      correcta: 1,
      explicacion: "Iconos: Persona (figura de persona), Descripción física (figura con brazos abiertos), Hecho delictivo (escudo), Plantilla (grupo de personas), Texto libre (líneas), Alojamiento (edificio), Vuelo (avión aterrizando), Vehículo (coche).",
      fuente: "UD4 · Iconos de los filtros"
    },
    {
      id: "ai1-ud4-061",
      pregunta: "El filtro específico «Plantilla»:",
      opciones: [
        "Busca en todos los sistemas, pues todos tienen plantilla.",
        "Solo busca en SIDENPOL e HIPEST, que son los que registran la plantilla.",
        "Solo está disponible en Grafos."
      ],
      correcta: 0,
      explicacion: "La entidad plantilla existe en todos los sistemas. Se acota con Organismo, Provincia, Municipio, Plantilla y el interruptor «Solo plantillas Sidenpol».",
      fuente: "UD4 · 2.2.4 Plantilla"
    },
    {
      id: "ai1-ud4-062",
      pregunta: "El filtro específico «Texto libre» busca en las aplicaciones:",
      opciones: [
        "SIDENPOL, OBJETOS, PARTES DE INTERVENCIÓN y CIMACC 091.",
        "HOSPEDERÍAS, VUELOS y FRONTERAS (campo observaciones).",
        "Todas las aplicaciones de ORION seleccionadas en el desplegable."
      ],
      correcta: 0,
      explicacion: "Son las aplicaciones con campo de texto libre. Permite comodines y búsqueda difusa de distancia 1 o 2.",
      fuente: "UD4 · 2.2.5 Texto libre"
    },
    {
      id: "ai1-ud4-063",
      pregunta: "¿En cuál de los siguientes casos NO se pueden utilizar comodines («*» y «?») en ORION?",
      opciones: [
        "En el filtro global.",
        "En el filtro específico Texto libre.",
        "En la matrícula del filtro específico Vehículo."
      ],
      correcta: 0,
      explicacion: "Comodines: filtro Persona estándar, Texto libre y matrícula de Vehículo. El filtro global es literal.",
      fuente: "UD4 · Dónde se pueden usar comodines"
    },
    {
      id: "ai1-ud4-064",
      pregunta: "El filtro específico «Texto libre» se suele utilizar especialmente en consultas de:",
      opciones: [
        "Vuelos internacionales, introduciendo el número de vuelo o la compañía.",
        "Descripciones físicas, introduciendo tatuajes, cicatrices o lunares.",
        "Delitos de fraude informático, introduciendo teléfonos, IPs, MAC, etc."
      ],
      correcta: 2,
      explicacion: "Se usa en fraudes informáticos con teléfonos, IPs, MAC… (en formación no hay documentos de esa índole).",
      fuente: "UD4 · 2.2.5 Texto libre"
    },
    {
      id: "ai1-ud4-065",
      pregunta: "Al usar el filtro específico «Alojamiento», ORION busca:",
      opciones: [
        "En todos los sistemas seleccionados en el desplegable «Aplicaciones».",
        "Únicamente en HOSPEDERÍAS, aunque estén seleccionados todos los sistemas.",
        "En HOSPEDERÍAS y en ARGOS, incluidos los datos posteriores a diciembre de 2024."
      ],
      correcta: 1,
      explicacion: "La entidad alojamiento solo existe en HOSPEDERÍAS. Además, no aporta datos posteriores al 1-12-2024.",
      fuente: "UD4 · 2.2.6 Alojamiento"
    },
    {
      id: "ai1-ud4-066",
      pregunta: "En el filtro específico «Vuelos», el campo «País destino» aparece por defecto con el valor:",
      opciones: [
        "Vacío.",
        "UNIÓN EUROPEA.",
        "ESPAÑA."
      ],
      correcta: 2,
      explicacion: "Campos: Compañía, Núm. vuelo, País origen, Aeropuerto origen, País destino (ESPAÑA por defecto) y Aeropuerto destino. Solo busca en VUELOS.",
      fuente: "UD4 · 2.2.7 Vuelos"
    },
    {
      id: "ai1-ud4-067",
      pregunta: "En el filtro específico «Vehículos», la matrícula:",
      opciones: [
        "Se puede consultar de manera parcial usando los comodines «*» y «?».",
        "Debe introducirse siempre completa, sin espacios ni guiones.",
        "Solo admite búsqueda difusa con distancia 1 o 2."
      ],
      correcta: 0,
      explicacion: "Campos: Marca, Modelo, Matrícula, Bastidor y Color. Matrícula parcial con comodines (p. ej. 7038*).",
      fuente: "UD4 · 2.2.8 Vehículos"
    },
    {
      id: "ai1-ud4-068",
      pregunta: "El módulo «Grafos» de ORION permite:",
      opciones: [
        "Obtener los documentos, teléfonos y emails asociados a una persona en los textos libres.",
        "Generar estadísticas delictivas por plantilla a partir de los hechos de HIPEST.",
        "Ver las relaciones de una persona con otras según las veces que han coincidido en las bases de datos."
      ],
      correcta: 2,
      explicacion: "Grafos: relaciones entre personas según coincidencias. Teléfonos/emails → Relación de entidades.",
      fuente: "UD4 · 3. Grafos"
    },
    {
      id: "ai1-ud4-069",
      pregunta: "Para realizar un grafo, la barra de búsqueda admite:",
      opciones: [
        "Cualquier término (nombre, teléfono, matrícula…), como en el filtro global.",
        "Solo el número de documento de identidad, sin espacios ni guiones.",
        "«Nombre apellidos año de nacimiento» o el número de documento."
      ],
      correcta: 2,
      explicacion: "Únicamente se podrá realizar un grafo por nombre-apellidos-año o por número de documento.",
      fuente: "UD4 · 3.1 Formulario"
    },
    {
      id: "ai1-ud4-070",
      pregunta: "Con la opción «Mostrar solo relaciones relevantes» activada, el grafo mostrará:",
      opciones: [
        "Solo las relaciones policiales (líneas rojas), ocultando las no policiales.",
        "Solo las personas relacionadas con un mínimo de dos personas, incluidas las del nivel 1.",
        "Las relacionadas con al menos dos personas, salvo en el nivel 1, que no se ve afectado."
      ],
      correcta: 2,
      explicacion: "No muestra personas relacionadas de forma aislada con otras distintas del investigado. No afecta al nivel 1 de profundidad.",
      fuente: "UD4 · Relaciones relevantes"
    },
    {
      id: "ai1-ud4-071",
      pregunta: "Si en la realización de un grafo selecciona profundidad 2, indique a quién visualizará:",
      opciones: [
        "Relaciones directas con la persona investigada.",
        "Relaciones con personas relacionadas con el investigado.",
        "Relaciones de las relaciones con personas relacionadas con el investigado."
      ],
      correcta: 1,
      explicacion: "Nivel 1: relaciones directas. Nivel 2: conocidos de los del nivel 1. Nivel 3: conocidos de los del nivel 2.",
      fuente: "UD4 · Evaluación, pregunta 5"
    },
    {
      id: "ai1-ud4-072",
      pregunta: "¿Cuántos niveles de profundidad permite un grafo en ORION?",
      opciones: [
        "2.",
        "4.",
        "3."
      ],
      correcta: 2,
      explicacion: "Profundidad 1, 2 o 3.",
      fuente: "UD4 · 3.2 Profundidad"
    },
    {
      id: "ai1-ud4-073",
      pregunta: "En un grafo, el nodo de la persona o documento consultado (nodo central) aparece:",
      opciones: [
        "En rojo, y sus relaciones en tonos de azul.",
        "En amarillo, para distinguirlo del resto de nodos.",
        "En el azul más oscuro del grafo."
      ],
      correcta: 2,
      explicacion: "Nodo central azul más oscuro; nivel 1 más oscuro, nivel 2 más claro, nivel 3 casi blanco. El amarillo marca los nodos hallados con «Buscar nodo».",
      fuente: "UD4 · 3.2 Profundidad"
    },
    {
      id: "ai1-ud4-074",
      pregunta: "En los grafos, la fuerza para relaciones POLICIALES puede tomar valores:",
      opciones: [
        "Del 2 al 4.",
        "Del 1 al 4.",
        "Del 1 al 3."
      ],
      correcta: 2,
      explicacion: "Policiales: 1 a 3. No policiales: 2 a 4. La fuerza se asigna para cada nivel de profundidad.",
      fuente: "UD4 · 3.3 Fuerza"
    },
    {
      id: "ai1-ud4-075",
      pregunta: "En los grafos, la fuerza para relaciones NO POLICIALES puede tomar valores:",
      opciones: [
        "Del 2 al 4.",
        "Del 1 al 3.",
        "Del 0 al 2."
      ],
      correcta: 0,
      explicacion: "No policiales: 2 a 4.",
      fuente: "UD4 · 3.3 Fuerza"
    },
    {
      id: "ai1-ud4-076",
      pregunta: "Respecto a la fuerza en los grafos, señale la correcta:",
      opciones: [
        "Cuanto mayor es la fuerza, más resultados devuelve, al ampliar las coincidencias.",
        "Cuanto mayor es la fuerza, más restrictiva es la consulta y menos resultados devuelve.",
        "La fuerza es única para todos los niveles y para ambos tipos de relación."
      ],
      correcta: 1,
      explicacion: "Si se pide al menos 4 coincidencias, no se muestran las de 3, 2 o 1. La fuerza se asigna por nivel.",
      fuente: "UD4 · 3.3 Fuerza"
    },
    {
      id: "ai1-ud4-077",
      pregunta: "En un grafo, la línea que une a dos personas que han dormido una noche en el mismo hotel será de color:",
      opciones: [
        "Rojo.",
        "Verde.",
        "Azul."
      ],
      correcta: 2,
      explicacion: "Relaciones no policiales (hospederías, API vuelos, API barcos) → azul. Policiales (SIDENPOL, PARTES, CONTROLES de ARGOS, HIPEST) → rojo.",
      fuente: "UD4 · 3.3 Fuerza"
    },
    {
      id: "ai1-ud4-078",
      pregunta: "Dos personas aparecen juntas en un atestado de SIDENPOL y además volaron en el mismo vuelo. La línea que las une en el grafo será:",
      opciones: [
        "Azul.",
        "Roja.",
        "Mitad roja, mitad azul."
      ],
      correcta: 1,
      explicacion: "Si hay relaciones policiales y no policiales, la línea se dibuja en ROJO.",
      fuente: "UD4 · 3.3 Fuerza"
    },
    {
      id: "ai1-ud4-079",
      pregunta: "¿Cuál de los siguientes orígenes genera una relación POLICIAL en un grafo?",
      opciones: [
        "Haber sido filiados juntos en un control de ARGOS.",
        "Haber embarcado en el mismo barco (API de navieras).",
        "Haberse alojado la misma noche en el mismo hotel."
      ],
      correcta: 0,
      explicacion: "Policiales: SIDENPOL, PARTES DE INTERVENCIÓN, CONTROLES DE ARGOS e HIPEST.",
      fuente: "UD4 · 3.3 Fuerza"
    },
    {
      id: "ai1-ud4-080",
      pregunta: "En un grafo, el número que aparece sobre la línea que une dos nodos indica:",
      opciones: [
        "El nivel de profundidad.",
        "Las veces que han coincidido.",
        "La fuerza mínima aplicada."
      ],
      correcta: 1,
      explicacion: "El número indica las coincidencias; la línea es más gruesa cuantas más veces han coincidido.",
      fuente: "UD4 · 3.3 Fuerza"
    },
    {
      id: "ai1-ud4-081",
      pregunta: "El título de un grafo muestra «[121 | 342]». ¿Qué significa?",
      opciones: [
        "Profundidad 3, con fuerzas policiales 1‑2‑1 y no policiales 3‑4‑2.",
        "Se han encontrado 121 relaciones policiales y 342 no policiales en total.",
        "Profundidad 2; 121 nodos policiales y 342 no policiales."
      ],
      correcta: 0,
      explicacion: "Antes de la barra, fuerzas policiales; después, no policiales; un dígito por nivel de izquierda a derecha.",
      fuente: "UD4 · 3.4 Título del grafo"
    },
    {
      id: "ai1-ud4-082",
      pregunta: "El título de un grafo es «[1 | 2]». Esto indica que:",
      opciones: [
        "Se ha elegido profundidad 2: un dígito por cada tipo de relación.",
        "Hay 1 relación policial y 2 no policiales con el investigado.",
        "Se ha elegido profundidad 1, con fuerza policial 1 y no policial 2."
      ],
      correcta: 2,
      explicacion: "Solo hay un dígito antes y otro después de la barra → solo nivel 1.",
      fuente: "UD4 · 3.4 Título del grafo"
    },
    {
      id: "ai1-ud4-083",
      pregunta: "En el resultado de un grafo, la herramienta «Buscar nodo»:",
      opciones: [
        "Elimina del grafo el nodo seleccionado con un clic.",
        "Expande el nodo localizado para ver sus relaciones con otras personas.",
        "Marca en amarillo el nodo o nodos cuya cadena de caracteres contenga lo introducido."
      ],
      correcta: 2,
      explicacion: "Buscar nodo localiza personas en el grafo; «Eliminar nodo» borra el seleccionado.",
      fuente: "UD4 · 3.5 Herramientas"
    },
    {
      id: "ai1-ud4-084",
      pregunta: "En un grafo, al hacer doble clic sobre una LÍNEA:",
      opciones: [
        "Se puede ver dónde han coincidido esas dos personas.",
        "Se elimina la relación entre ambas personas del grafo.",
        "Aparece la ventana para Investigar o Expandir el nodo."
      ],
      correcta: 0,
      explicacion: "Doble clic en línea → ver las relaciones entre ambos. Doble clic en nodo → Investigar o Expandir.",
      fuente: "UD4 · 3.5 Herramientas"
    },
    {
      id: "ai1-ud4-085",
      pregunta: "Al hacer doble clic sobre un nodo y elegir «Investigar»:",
      opciones: [
        "Se expanden sus relaciones con otras personas, añadiendo un nivel de profundidad.",
        "Se abre su ficha policial en la aplicación PERSONAS, en la pestaña Órdenes de Búsqueda.",
        "Se buscan sus registros en todas las bases de ORION, como con el filtro global."
      ],
      correcta: 2,
      explicacion: "Investigar = consulta de investigación de filtro global. Expandir = ver sus relaciones.",
      fuente: "UD4 · 3.5 Herramientas"
    },
    {
      id: "ai1-ud4-086",
      pregunta: "¿Qué opción utilizaría para realizar una búsqueda en la que le interesa obtener los resultados clasificados en pestañas de documentos, URLs, teléfonos, cuentas bancarias, etc.?",
      opciones: [
        "Investigación.",
        "Relación de Entidades.",
        "Grafos."
      ],
      correcta: 1,
      explicacion: "Relación de Entidades devuelve entidades de interés policial en pestañas. Investigación: pestañas por sistema. Grafos: relaciones entre personas.",
      fuente: "UD4 · Evaluación, pregunta 3"
    },
    {
      id: "ai1-ud4-087",
      pregunta: "En «Relación de entidades», el parámetro «Mínimo de ocurrencias»:",
      opciones: [
        "Limita el número de pestañas de entidades que se muestran en el resultado.",
        "Solo da como positivas las entidades que se repiten al menos ese número de veces.",
        "Fija la fuerza mínima de las relaciones que se dibujan en el grafo."
      ],
      correcta: 1,
      explicacion: "Con mínimo 18, en el ejemplo solo aparece el documento con 18 ocurrencias y desaparecen teléfonos y email (que sí salían con mínimo 2).",
      fuente: "UD4 · 4.1 Filtro global"
    },
    {
      id: "ai1-ud4-088",
      pregunta: "En «Relación de entidades», la búsqueda se realiza en las aplicaciones con texto libre, que por defecto vienen todas marcadas:",
      opciones: [
        "HOSPEDERÍAS, VUELOS, FRONTERAS y CONTROLES de ARGOS.",
        "RESEÑAS, SEÑALAMIENTOS e HIPEST, que son los que contienen entidades.",
        "PARTES DE INTERVENCIÓN, OBJETOS, SIDENPOL y, en un futuro, CIMACC 091."
      ],
      correcta: 2,
      explicacion: "Aplicaciones con textos libres: PARTES DE INTERVENCIÓN, OBJETOS, SIDENPOL y, en un futuro, CIMACC 091.",
      fuente: "UD4 · 4.1 Filtro global"
    },
    {
      id: "ai1-ud4-089",
      pregunta: "En «Relación de entidades», ¿en qué entidades aparece la opción de visualizar grafos?",
      opciones: [
        "Solo en personas y documentos.",
        "En todas las entidades.",
        "Solo en teléfonos y emails."
      ],
      correcta: 0,
      explicacion: "En toda la aplicación, el grafo solo aparece en personas y documentos. Los teléfonos solo tienen la lupa (consulta de investigación).",
      fuente: "UD4 · 4.1 Solapas"
    },
    {
      id: "ai1-ud4-090",
      pregunta: "¿Cuál de los siguientes filtros específicos NO está disponible en «Relación de entidades»?",
      opciones: [
        "Hecho delictivo.",
        "Vehículo.",
        "Texto libre."
      ],
      correcta: 1,
      explicacion: "En Relación de entidades solo hay 4: Persona, Hecho Delictivo, Plantilla y Texto Libre.",
      fuente: "UD4 · 4.2 Filtros específicos"
    },
    {
      id: "ai1-ud4-091",
      pregunta: "En la pestaña «Documentos» de «Relación de entidades», al pulsar la lupa y elegir «Investigar el registro»:",
      opciones: [
        "Busca ese mismo documento en todos los sistemas sin ningún filtro.",
        "Muestra solo los documentos donde aparece la entidad.",
        "Genera un grafo."
      ],
      correcta: 0,
      explicacion: "«Investigar el registro» busca en todos los sistemas sin filtros; «Ver las n ocurrencias» muestra los documentos donde aparece.",
      fuente: "UD4 · 4.1 Solapas"
    },
    {
      id: "ai1-ud4-092",
      pregunta: "¿Cuál de las siguientes funcionalidades NO está operativa en el entorno de formación de ORION?",
      opciones: [
        "El filtro global.",
        "El botón «Ver Atestado».",
        "La generación de grafos."
      ],
      correcta: 1,
      explicacion: "No operativas en formación: Ver Atestado, Ver en Personas, Ver Parte y Ver en Objetos.",
      fuente: "UD4 · Funcionalidades no operativas"
    },
    {
      id: "ai1-ud4-093",
      pregunta: "En el detalle de la pestaña OBJETOS de ORION, la zona «Señalamiento»:",
      opciones: [
        "No indica si está en vigor: hay que ir a ARGOS o a «Ver en Objetos».",
        "Indica si el señalamiento está vigente (cinta roja) o cesado (cinta verde).",
        "Solo aparece si el señalamiento está cesado, con los datos del atestado del cese."
      ],
      correcta: 0,
      explicacion: "Muestra plantilla, difusión, fecha del hecho, conducta, fecha y motivo, pero no si está en vigor.",
      fuente: "UD4 · Pestaña OBJETOS"
    },
    {
      id: "ai1-ud4-094",
      pregunta: "La pestaña PARTES de ORION muestra información de:",
      opciones: [
        "Los partes de viajeros que envían los establecimientos de hospedería.",
        "Los partes de intervención de las actuaciones policiales realizadas.",
        "Los partes médicos de los detenidos y sus incidencias de custodia."
      ],
      correcta: 1,
      explicacion: "Partes de la aplicación PARTES DE INTERVENCIÓN: fecha, hecho, motivo, plantilla y número de filiados.",
      fuente: "UD4 · Pestaña PARTES"
    },
    {
      id: "ai1-ud4-095",
      pregunta: "En la pestaña HOSPEDERÍAS de ORION, la columna «Fecha» indica:",
      opciones: [
        "La fecha de salida del huésped.",
        "La fecha de alta del establecimiento.",
        "La fecha de entrada al alojamiento."
      ],
      correcta: 2,
      explicacion: "Columnas: Fecha (de entrada), Tipo de alojamiento, Nombre, Provincia, Municipio y Núm. Huéspedes de ese día.",
      fuente: "UD4 · Pestaña HOSPEDERÍAS"
    }
  ]
});
