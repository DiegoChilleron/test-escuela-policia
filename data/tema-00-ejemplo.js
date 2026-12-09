/*
 * Tema de ejemplo: preguntas de muestra con el estilo de los exámenes oficiales
 * (3 opciones, una sola correcta, citas de artículos y supuestos prácticos).
 * Se sustituirá por los temas reales del temario.
 */
registrarTema({
  id: "t00",
  numero: 0,
  titulo: "Preguntas de muestra (estilo examen oficial)",
  asignatura: "Ejemplo",
  preguntas: [
    {
      id: "t00-001",
      pregunta: "Según el artículo 16.2 de la LO 4/2015, de protección de la seguridad ciudadana, el requerimiento para acompañar a los agentes a dependencias policiales a los solos efectos de identificación no podrá superar en ningún caso:",
      opciones: ["6 horas.", "8 horas.", "24 horas."],
      correcta: 0,
      explicacion: "El art. 16.2 LO 4/2015 limita la permanencia al tiempo estrictamente necesario, que en ningún caso podrá superar las seis horas.",
      fuente: "Art. 16.2 LO 4/2015"
    },
    {
      id: "t00-002",
      pregunta: "Conforme a la LO 2/1986, de Fuerzas y Cuerpos de Seguridad, en el ejercicio de sus funciones sus miembros tendrán a todos los efectos legales el carácter de:",
      opciones: ["Autoridad.", "Agentes de la autoridad.", "Funcionarios públicos sin condición especial."],
      correcta: 1,
      explicacion: "Art. 7.1 LO 2/1986: carácter de agentes de la autoridad. Solo tienen la consideración de autoridad, a efectos de su protección penal, en el atentado cometido con armas de fuego, explosivos u otros medios de agresión de análoga peligrosidad (art. 7.2).",
      fuente: "Art. 7 LO 2/1986"
    },
    {
      id: "t00-003",
      pregunta: "De acuerdo con la LO 2/1986, el Cuerpo Nacional de Policía es:",
      opciones: [
        "Un Instituto Armado de naturaleza militar, dependiente del Ministro del Interior y del Ministro de Defensa.",
        "Un Instituto Armado de naturaleza civil, dependiente del Ministro del Interior.",
        "Un cuerpo de naturaleza civil dependiente de la Secretaría de Estado de Seguridad y de las Delegaciones del Gobierno."
      ],
      correcta: 1,
      explicacion: "Art. 9.a) LO 2/1986. La naturaleza militar y la doble dependencia (Interior y Defensa) corresponden a la Guardia Civil (art. 9.b).",
      fuente: "Art. 9 LO 2/1986"
    },
    {
      id: "t00-004",
      pregunta: "Según el artículo 17.2 de la Constitución Española, en el plazo máximo de setenta y dos horas el detenido deberá ser:",
      opciones: [
        "Puesto en libertad o a disposición de la autoridad judicial.",
        "Puesto a disposición del Ministerio Fiscal.",
        "Informado de sus derechos y de las razones de su detención."
      ],
      correcta: 0,
      explicacion: "La detención preventiva no podrá durar más del tiempo estrictamente necesario y, en todo caso, en 72 horas el detenido deberá ser puesto en libertad o a disposición judicial. La información de derechos debe ser inmediata (art. 17.3).",
      fuente: "Art. 17.2 CE"
    },
    {
      id: "t00-005",
      pregunta: "El artículo 104.1 de la Constitución establece que las Fuerzas y Cuerpos de Seguridad actuarán bajo la dependencia de:",
      opciones: ["El Ministerio del Interior.", "Las Cortes Generales.", "El Gobierno."],
      correcta: 2,
      explicacion: "Art. 104.1 CE: «Las Fuerzas y Cuerpos de seguridad, bajo la dependencia del Gobierno, tendrán como misión proteger el libre ejercicio de los derechos y libertades y garantizar la seguridad ciudadana».",
      fuente: "Art. 104.1 CE"
    },
    {
      id: "t00-006",
      pregunta: "En el procedimiento de habeas corpus (LO 6/1984), el Juez deberá dictar la resolución que proceda en el plazo de:",
      opciones: ["12 horas.", "24 horas.", "72 horas."],
      correcta: 1,
      explicacion: "Art. 7 LO 6/1984: en todo caso, la resolución se dictará en el plazo de veinticuatro horas desde que sea dictado el auto de incoación.",
      fuente: "Art. 7 LO 6/1984"
    },
    {
      id: "t00-007",
      pregunta: "Un individuo sustrae de un comercio, sin fuerza ni violencia, un perfume valorado en 350 euros. No concurre ninguna circunstancia agravante. ¿Qué infracción comete?",
      opciones: ["Delito de hurto.", "Delito leve de hurto.", "Delito de robo con fuerza en las cosas."],
      correcta: 1,
      explicacion: "Art. 234.2 CP: si la cuantía de lo sustraído no excede de 400 euros y no concurren circunstancias del art. 235, es delito leve de hurto (multa de uno a tres meses).",
      fuente: "Art. 234.2 CP"
    },
    {
      id: "t00-008",
      pregunta: "Según la Constitución Española, el Defensor del Pueblo es designado por:",
      opciones: ["El Congreso de los Diputados.", "El Senado.", "Las Cortes Generales."],
      correcta: 2,
      explicacion: "Art. 54 CE: alto comisionado de las Cortes Generales, designado por éstas para la defensa de los derechos del Título I.",
      fuente: "Art. 54 CE"
    },
    {
      id: "t00-009",
      pregunta: "Dos agentes sorprenden a un varón mayor de edad consumiendo cannabis en un parque público. Conforme a la LO 4/2015, los hechos constituyen una infracción:",
      opciones: ["Leve.", "Grave.", "Muy grave."],
      correcta: 1,
      explicacion: "Art. 36.16 LO 4/2015: el consumo o la tenencia ilícitos de drogas tóxicas, estupefacientes o sustancias psicotrópicas en lugares, vías, establecimientos públicos o transportes colectivos es infracción grave.",
      fuente: "Art. 36.16 LO 4/2015"
    },
    {
      id: "t00-010",
      pregunta: "Tal y como dispone el artículo 116.4 de la Constitución, el estado de sitio será declarado:",
      opciones: [
        "Por el Gobierno mediante decreto acordado en Consejo de Ministros, previa autorización del Congreso.",
        "Por la mayoría absoluta del Congreso de los Diputados, a propuesta exclusiva del Gobierno.",
        "Por la mayoría absoluta del Congreso de los Diputados, a propuesta exclusiva del Presidente del Gobierno."
      ],
      correcta: 1,
      explicacion: "Art. 116.4 CE. La opción a) corresponde al estado de excepción (art. 116.3).",
      fuente: "Art. 116.4 CE"
    },
    {
      id: "t00-011",
      pregunta: "Según el artículo 21 de la Constitución, que reconoce el derecho de reunión:",
      opciones: [
        "El ejercicio del derecho de reunión pacífica y sin armas necesitará autorización previa.",
        "Las reuniones deberán inscribirse en un registro a los solos efectos de publicidad.",
        "En el caso de reuniones en lugares de tránsito público y manifestaciones se dará comunicación previa a la autoridad."
      ],
      correcta: 2,
      explicacion: "Art. 21 CE: el derecho de reunión no necesita autorización previa (21.1); en lugares de tránsito público y manifestaciones basta comunicación previa (21.2). El registro a efectos de publicidad es propio de las asociaciones (art. 22.3).",
      fuente: "Art. 21 CE"
    },
    {
      id: "t00-012",
      pregunta: "Según la LO 2/1986, los miembros de las Fuerzas y Cuerpos de Seguridad deberán intervenir en defensa de la Ley y de la seguridad ciudadana:",
      opciones: [
        "Solo durante su horario de servicio.",
        "Siempre, en cualquier tiempo y lugar, se hallaren o no de servicio.",
        "Fuera de servicio, únicamente si portan el arma reglamentaria."
      ],
      correcta: 1,
      explicacion: "Art. 5.4 LO 2/1986 (principio de dedicación profesional).",
      fuente: "Art. 5.4 LO 2/1986"
    },
    {
      id: "t00-013",
      pregunta: "Según el artículo 55 de la Ley 40/2015, de Régimen Jurídico del Sector Público, son órganos superiores de la organización central de la Administración General del Estado:",
      opciones: [
        "Los Ministros, los Secretarios de Estado y los Subsecretarios.",
        "Los Ministros, los Secretarios de Estado y los Directores Generales.",
        "Los Ministros y los Secretarios de Estado."
      ],
      correcta: 2,
      explicacion: "Art. 55.3 Ley 40/2015. Subsecretarios, Secretarios generales, Secretarios generales técnicos, Directores generales y Subdirectores generales son órganos directivos.",
      fuente: "Art. 55 Ley 40/2015"
    },
    {
      id: "t00-014",
      pregunta: "¿Cómo se denomina el fraude basado en la ingeniería social en el que el atacante suplanta, mediante llamadas telefónicas, la identidad de una empresa o persona de confianza para obtener información personal de la víctima?",
      opciones: ["Smishing.", "Phishing.", "Vishing."],
      correcta: 2,
      explicacion: "Vishing (voice phishing) se realiza por llamada. Smishing usa SMS y phishing, habitualmente, correo electrónico o webs falsas.",
      fuente: "Ciberdelincuencia"
    },
    {
      id: "t00-015",
      pregunta: "El Tribunal de Justicia de la Unión Europea tiene su sede en:",
      opciones: ["La Haya.", "Luxemburgo.", "Estrasburgo."],
      correcta: 1,
      explicacion: "El TJUE tiene su sede en Luxemburgo. En Estrasburgo está el Tribunal Europeo de Derechos Humanos (Consejo de Europa) y en La Haya, la Corte Penal Internacional y la Corte Internacional de Justicia.",
      fuente: "Unión Europea"
    },
    {
      id: "t00-016",
      pregunta: "El Presidente del Tribunal Constitucional es nombrado:",
      opciones: [
        "Por mayoría del Tribunal en pleno.",
        "Por el Rey, entre sus miembros, a propuesta del Tribunal en pleno.",
        "Por el Consejo General del Poder Judicial."
      ],
      correcta: 1,
      explicacion: "Art. 160 CE: nombrado entre sus miembros por el Rey, a propuesta del mismo Tribunal en pleno, por un período de tres años.",
      fuente: "Art. 160 CE"
    }
  ]
});
