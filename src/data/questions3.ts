import { qb } from './qb';

/* ---------- Unidad 9 ---------- */
const u9 = qb(9)
  .topic('Diferencias entre SE y CAE')
  .mc(1, '¿Quién es la persona encargada de coordinar, apoyar y supervisar las actividades de los CAE y de efectuar verificaciones en campo y en gabinete?', ['Supervisor/a Electoral (SE)', 'Capacitador/a-Asistente Electoral (CAE)', 'Vocal Ejecutivo Distrital', 'Consejero/a distrital'], 'Definición de SE de la guía 3.1.')
  .mc(1, '¿Quién visita, notifica y capacita (sensibiliza) a la ciudadanía sorteada y entrega los nombramientos?', ['La o el CAE', 'La o el SE', 'La o el SEL', 'El consejo distrital'], 'Definición de CAE de la guía 3.1.')
  .match(2, 'Relaciona cada figura con quien la contrata o su función.', [
    ['SE', 'Coordina y verifica a las y los CAE (INE)'],
    ['CAE', 'Visita, notifica, capacita y entrega nombramientos (INE)'],
    ['SEL', 'Supervisa a CAEL; recolección, PREP-Casilla, cómputos locales (OPL)'],
    ['CAEL', 'Asistencia electoral local: materiales, boletas, paquetes (OPL)'],
  ], 'Guía 3.1.')
  .tf(2, 'Las y los SEL y CAEL son personal temporal contratado por el INE.', false, 'Son contratados por los OPL para tareas locales.')
  .mc(1, '¿Cuántas personas SE y CAE convocará el INE a nivel federal en 2026-2027?', ['7,414 SE y 44,300 CAE', '44,300 SE y 7,414 CAE', '5,000 SE y 30,000 CAE', '7,414 en total'], 'Presentación de la guía.')
  .multi(2, 'Según la LGIPE (art. 303.2), SE y CAE auxilian a juntas y consejos distritales en… (selecciona todas)', ['Visita, notificación y capacitación', 'Identificación de lugares para ubicar casillas', 'Traslado de paquetes electorales', 'Cómputos distritales, sobre todo en recuentos'], ['Registro de candidaturas', 'Fiscalización de partidos'], 'LGIPE art. 303.2.')
  .fill(1, 'Es la figura que coordina, apoya y supervisa las actividades de las y los CAE: ___.', ['Supervisor Electoral', 'Capacitador Local', 'Vocal Secretario', 'Observador Electoral'], 'Respuesta del crucigrama del bloque 3.')
  .topic('Competencias y habilidades')
  .mc(1, '¿Qué es una competencia?', ['Conjunto de conocimientos, habilidades y actitudes para desempeñar adecuadamente una tarea', 'Un examen de selección', 'Un requisito legal', 'Una calificación mínima'], 'Guía 3.2.')
  .multi(2, 'Selecciona las competencias de la o el SE.', ['Liderazgo', 'Trabajo bajo presión', 'Orientación al servicio', 'Manejo y resolución de problemas'], ['Proactividad', 'Adaptabilidad y resiliencia'], 'Proactividad y adaptabilidad son del CAE.')
  .multi(2, 'Selecciona las competencias de la o el CAE.', ['Comunicación asertiva y persuasiva', 'Adaptabilidad y resiliencia', 'Proactividad'], ['Liderazgo', 'Trabajo bajo presión'], 'Liderazgo y trabajo bajo presión son del SE.')
  .fill(2, 'Competencia de la o el SE que le permite coordinar y comunicarse con su equipo y definir rutas de acción: ___.', ['Liderazgo', 'Proactividad', 'Resiliencia', 'Persuasión'], 'Respuesta del crucigrama.')
  .fill(2, 'Competencia de la o el CAE para actuar con anticipación ante dificultades en campo al recorrer largas distancias: ___.', ['Proactividad', 'Liderazgo', 'Habilidad instruccional', 'Orientación al servicio'], 'Respuesta del crucigrama.')
  .mc(2, '¿Qué competencias comparten SE y CAE?', ['Habilidad instruccional y autogestión del tiempo', 'Liderazgo y proactividad', 'Trabajo bajo presión y resiliencia', 'Comunicación persuasiva y liderazgo'], 'Ambas figuras tienen habilidad instruccional y autogestión del tiempo.')
  .case(3, 'Un ciudadano sorteado dice: “No tengo tiempo y además no me interesa”. La CAE le explica con calma por qué su participación es valiosa, escucha sus objeciones y logra que acepte capacitarse.', '¿Qué competencia demostró principalmente?', ['Comunicación asertiva y persuasiva', 'Liderazgo', 'Trabajo bajo presión', 'Autogestión del tiempo'], 'Sensibilizar, influir y convencer para establecer acuerdos es comunicación asertiva y persuasiva.')
  .case(3, 'A un SE le cancelan dos simulacros el mismo día y tiene tres CAE con retraso. Reorganiza la agenda y redistribuye tareas para cumplir el plazo.', '¿Qué competencias muestra?', ['Trabajo bajo presión y liderazgo', 'Proactividad y adaptabilidad', 'Comunicación persuasiva', 'Habilidad instruccional únicamente'], 'Cumplir objetivos en situaciones adversas y coordinar al equipo son trabajo bajo presión y liderazgo (competencias del SE).')
  .tf(1, 'Las y los aspirantes deben contar con competencias digitales básicas para usar dispositivos móviles y aplicaciones institucionales.', true, 'Recuadro IMPORTANTE de la guía 3.2.')
  .topic('Capacitación vs. asistencia electoral')
  .match(2, 'Clasifica cada actividad.', [
    ['Simulacros de la Jornada Electoral', 'Capacitación electoral'],
    ['Generación de información para el SIJE', 'Asistencia electoral'],
    ['Entrega de nombramientos', 'Capacitación electoral'],
    ['Apoyo en los cómputos', 'Asistencia electoral'],
  ], 'Guía 3.3.')
  .fill(1, 'El tipo de actividades enfocadas en asegurar la instalación y funcionamiento de las casillas y el flujo oportuno de información se llama ___ electoral.', ['asistencia', 'capacitación', 'educación cívica', 'fiscalización'], 'Respuesta del crucigrama.')
  .mc(2, '¿Cómo se organizan en el tiempo las actividades de capacitación y asistencia electoral?', ['Antes, durante y después de la Jornada Electoral', 'Sólo antes de la Jornada', 'En una sola etapa', 'Sólo el día de la elección'], 'Guía 3.3.')
  .topic('Modalidades de capacitación')
  .match(2, 'Relaciona la modalidad con su característica.', [
    ['Presencial', 'Espacio físico compartido; interacción directa'],
    ['A distancia', 'Herramientas digitales en tiempo real, sin coincidir en un lugar'],
    ['Virtual', 'Autogestiva, a tu ritmo, en una plataforma estandarizada'],
  ], 'Guía 3.4.')
  .fill(1, 'Modalidad que privilegia la interacción directa y se desarrolla en dos etapas: ___.', ['Presencial', 'Virtual', 'A distancia', 'Autodidacta'], 'Respuesta del crucigrama.')
  .fill(1, 'Modalidad que facilita el acceso autónomo a contenidos estandarizados: ___.', ['Virtual', 'Presencial', 'A distancia', 'Grupal'], 'Respuesta del crucigrama.')
  .mc(2, '¿Para qué es especialmente útil la capacitación a distancia?', ['Para sesiones de reforzamiento después de la capacitación presencial', 'Para sustituir el simulacro', 'Para entregar nombramientos', 'Para la primera insaculación'], 'Guía 3.4.2.')
  .tf(2, 'La capacitación presencial puede ser grupal o individual, según la disposición de la ciudadanía.', true, 'Guía 3.4.1.')
  .mc(3, '¿Qué capacitación reciben SE y CAE para prepararse?', ['Presencial (talleres) y virtual (cursos en línea); a distancia si la VCEyEC lo considera pertinente', 'Sólo virtual', 'Sólo a distancia', 'Ninguna, sólo el examen'], 'Guía 3.4.');

/* ---------- Unidad 10 ---------- */
const u10 = qb(10)
  .topic('Primera insaculación')
  .mc(1, '¿Qué porcentaje de la ciudadanía de la Lista Nominal se sortea en la primera insaculación?', ['13%', '10%', '15%', '50%'], 'Guía 4.1.')
  .case(2, 'El Consejo General sorteó el mes de agosto.', '¿A quiénes se insacula en cada sección?', ['Al 13% de la ciudadanía nacida en agosto y en septiembre', 'A todas las personas nacidas en agosto', 'Al 13% de las nacidas en julio y agosto', 'A todas las personas cuyo apellido empiece con A'], 'Se toma el mes sorteado y el siguiente.')
  .match(1, 'Relaciona la actividad con quién y cuándo.', [
    ['Sorteo del mes', 'Consejo General, diciembre de 2026'],
    ['Primera insaculación (13%)', 'Juntas distritales ejecutivas, febrero de 2027'],
    ['Sorteo de la letra', 'Consejo General, febrero de 2027'],
  ], 'Guía 4.1 y 5.1.')
  .tf(2, 'La ECAE 2026-2027 excluyó los meses de febrero y mayo del sorteo del mes.', true, 'Acuerdo INE/CG489/2026 (extracto en el DOF).')
  .mc(1, '¿Qué documento informa a la persona que fue sorteada?', ['La carta-notificación', 'El nombramiento', 'La credencial para votar', 'El talón de verificación'], 'Guía 4.1.')
  .tf(1, 'La primera insaculación ocurre antes de que SE y CAE estén en campo.', true, 'Guía, recuadro IMPORTANTE del bloque 4.')
  .topic('Visita, revisita y notificación')
  .match(1, 'Relaciona cada actividad con su definición.', [
    ['Visita', 'Primera vez que el CAE acude al domicilio'],
    ['Revisita', 'Regresar a localizar a quien no se encontró'],
    ['Notificación', 'Entregar la carta-notificación e informar que fue seleccionada'],
  ], 'Guía 4.2.')
  .mc(2, '¿Por dónde se inicia la ruta de visita en una sección?', ['Por la manzana o localidad ubicada más al noroeste', 'Por la casa más cercana a la Junta', 'Por la manzana más al sureste', 'Por donde decida el CAE'], 'Guía 4.2.')
  .fill(2, 'Dentro de cada manzana hay un ciudadano o ciudadana ___ que marca el inicio de la ruta de visita.', ['semilla', 'guía', 'líder', 'testigo'], 'Guía 4.2.')
  .tf(1, 'La visita al 100% de la ciudadanía sorteada es obligatoria.', true, 'Guía 4.2.')
  .tf(2, 'Si no se localiza a la persona, no es necesario llenar el “Talón comprobante de la visita”.', false, 'Se llena aunque no se haya localizado a la persona.')
  .mc(2, '¿Qué secciones NO se visitan?', ['Las que tienen menos de 100 personas en la Lista Nominal', 'Las rurales', 'Las de más de 3,000 electores', 'Las que tienen casilla especial'], 'Guía 4.2.')
  .mc(2, 'Si durante la visita no se localiza a la persona, ¿qué se deja en su domicilio?', ['El tríptico “Información básica para la ciudadanía sorteada” con datos de contacto', 'El nombramiento', 'La carta-notificación sin firma', 'Nada'], 'Guía 4.2.')
  .match(2, 'Clasifica cada caso en su categoría de notificación.', [
    ['Cumple requisitos pero se niega a participar', 'Rechazo'],
    ['Se mudó y nadie la conoce', 'Imposible de localizar'],
    ['Su hermana recibe la carta y es posible que acepte', 'Notificación efectiva'],
    ['Es dirigente de un partido político', 'No cumple con los requisitos de ley'],
  ], 'Las cuatro categorías de la guía 4.2.')
  .mc(2, '¿Qué es el número óptimo?', ['Estimación de la ciudadanía mínima que cumple requisitos para cubrir los cargos y una lista de reserva suficiente', 'El número máximo de visitas permitidas', 'El total de secciones de un ARE', 'El 13% de la lista nominal'], 'Guía 4.2.')
  .mc(1, '¿En qué aplicación registran las y los CAE la información de visita y notificación?', ['ELEC Móvil', 'SIJE', 'PREP', 'Sistema de Reclutamiento en línea'], 'Guía 4.2.')
  .case(3, 'Un CAE ya visitó a todas las personas sorteadas de una sección pero no ha alcanzado el número óptimo.', '¿Qué debe hacer?', ['Revisitar las veces necesarias hasta alcanzar como mínimo el número óptimo', 'Elegir a vecinos que no fueron sorteados', 'Reportar la sección como imposible', 'Esperar a la segunda insaculación'], 'Guía 4.2: se revisita las veces necesarias.')
  .topic('Capacitación (sensibilización) y verificaciones del SE')
  .multi(2, 'Selecciona los objetivos de la primera capacitación (sensibilización).', ['Comunicar las actividades de las y los FMDC', 'Sensibilizar sobre la importancia de su participación', 'Explicar las medidas de inclusión', 'Informar cómo fue sorteada la persona'], ['Entregar el nombramiento', 'Practicar el llenado de actas'], 'El nombramiento y el llenado de actas son de la segunda etapa.')
  .mc(1, '¿Cuántas verificaciones mínimas por CAE hace el SE en cada actividad de la primera etapa?', ['Dos', 'Tres', 'Una', 'Cinco'], 'Guía 4.3.1.')
  .match(2, 'Relaciona la actividad verificada con el documento que se coteja.', [
    ['Visita', 'Talón comprobante de la visita'],
    ['Notificación', 'Talón acuse de recibo de la carta-notificación'],
    ['Capacitación', 'ELEC Móvil u Hoja de datos para la capacitación'],
  ], 'Guía 4.3.1.');

/* ---------- Unidad 11 ---------- */
const u11 = qb(11)
  .topic('Segunda insaculación y lista de reserva')
  .mc(1, '¿Quién realiza la segunda insaculación?', ['Los consejos distritales', 'El Consejo General', 'Las juntas locales', 'Los OPL'], 'Guía 5.1.')
  .tf(1, 'Por tratarse de elecciones concurrentes, en la segunda insaculación se seleccionan nueve ciudadanas o ciudadanos por casilla.', true, 'Respuesta del ejercicio de bloques 4 y 5.')
  .tf(2, 'La designación de cargos se efectúa mediante dos criterios: alfabético y experiencia previa.', false, 'Los criterios son alfabético y de escolaridad (ejercicio de retroalimentación).')
  .order(2, 'Ordena la asignación horizontal de cargos por escolaridad.', ['Presidente/a', '1.º y 2.º Secretario/a', '1.º, 2.º y 3.er Escrutador/a', 'Tres suplentes generales'], 'Guía 5.1.')
  .mc(2, '¿Para qué se usa la lista de reserva?', ['Para sustituir a la ciudadanía designada que renuncie o no pueda participar', 'Para designar observadores', 'Para contratar SE y CAE', 'Para integrar casillas especiales únicamente'], 'Guía 5.1.1.')
  .mc(2, 'En el criterio alfabético, ¿con base en qué se selecciona a la ciudadanía?', ['En la letra sorteada, a partir del primer apellido', 'En la letra sorteada, a partir del nombre', 'Por orden de nacimiento', 'Por escolaridad'], 'Guía 5.1.')
  .topic('Entrega de nombramientos y sustituciones')
  .tf(1, 'Las y los CAE entregan personalmente los nombramientos a la ciudadanía.', true, 'Respuesta del ejercicio de bloques 4 y 5.')
  .mc(1, '¿Qué incluye el nombramiento?', ['La protesta de ley', 'El pago por participar', 'La credencial para votar', 'La lista nominal'], 'Guía 5.2.1.')
  .mc(2, '¿Qué conserva el CAE al entregar el nombramiento?', ['Una copia fotostática como acuse de recibo', 'El original', 'La credencial del funcionario', 'Nada'], 'La persona conserva el original.')
  .order(2, 'Ordena la entrega de nombramientos.', ['Presidentas y presidentes', 'Secretarias y secretarios', 'Escrutadoras y escrutadores', 'Suplentes generales'], 'Guía 5.2.1.')
  .mc(3, '¿Por qué se sigue un orden en la entrega de nombramientos?', ['Porque si hay sustituciones se usa la lista de reserva y se procura que la Presidencia tenga la mayor escolaridad', 'Para terminar más rápido', 'Porque lo pide el OPL', 'Para que los suplentes no se enteren'], 'Guía 5.2.1.')
  .mc(2, '¿Qué busca la “Declaratoria bajo protesta de decir verdad” para FMDC?', ['Que no integren las mesas personas servidoras públicas vinculadas con programas sociales u operadoras de programas', 'Que la persona sepa leer', 'Que la persona viva en la sección', 'Que no tenga antecedentes penales'], 'Guía 5.2.1.')
  .case(3, 'Una secretaria designada llama a su CAE para decirle que ya no quiere participar.', '¿Qué debe hacer primero la o el CAE?', ['Intentar persuadirla con argumentos, sensibilización y manejo de objeciones; si persiste, sustituirla con la lista de reserva', 'Sustituirla de inmediato con cualquier vecino', 'Dejar el cargo vacío', 'Pedirle al SE que la obligue'], 'Guía 5.2.1, recuadro IMPORTANTE.')
  .topic('Segunda capacitación y simulacros')
  .tf(2, 'La segunda capacitación tiene como objetivo sensibilizar a la ciudadanía sobre la importancia de participar.', false, 'Eso es de la primera; la segunda explica las funciones de cada cargo, materiales, conteo y llenado de actas (ejercicio de retroalimentación).')
  .multi(2, 'Selecciona objetivos de la segunda capacitación.', ['Explicar las actividades de la Jornada según el cargo', 'Familiarizar con materiales y documentación', 'Explicar el correcto llenado de actas'], ['Informar cómo fue sorteada la persona', 'Entregar la carta-notificación'], 'Guía 5.2.2.')
  .mc(1, '¿Cuántas personas se necesitan como mínimo para un simulacro?', ['Seis', 'Nueve', 'Tres', 'Cuatro'], 'Con menos de seis se hace una práctica.')
  .case(3, 'Al simulacro programado sólo llegaron cuatro funcionarios.', '¿Qué procede?', ['Realizar una práctica enfocada en clasificación de votos, actas e integración del paquete', 'Cancelar la actividad', 'Hacer el simulacro con representantes de partido', 'Hacer el simulacro igual'], 'Guía 5.2.3.')
  .tf(2, 'Los simulacros permiten familiarizarse con materiales y documentos, practicar el llenado de actas, el conteo y la integración del paquete, y anticipar situaciones.', true, 'Respuesta del ejercicio de bloques 4 y 5.')
  .mc(2, '¿Cuántas verificaciones mínimas por CAE hace el SE en sustituciones y en simulacros (2.ª etapa)?', ['Tres', 'Dos', 'Una', 'Seis'], 'Guía 5.2.3.')
  .topic('Asistencia electoral: antes, durante y después')
  .tf(1, 'En la segunda etapa únicamente se desarrollan actividades de capacitación.', false, 'Se realizan capacitación y asistencia de forma simultánea.')
  .match(2, 'Clasifica cada actividad de asistencia electoral según su momento.', [
    ['Conteo, sellado y agrupamiento de boletas', 'Antes de la Jornada'],
    ['Reporte al SIJE', 'Durante la Jornada'],
    ['Apoyo en recuentos del cómputo distrital', 'Después de la Jornada'],
    ['Ubicación de casillas', 'Antes de la Jornada'],
  ], 'Guía 5.3.')
  .tf(2, 'Las actividades de asistencia electoral antes de la Jornada incluyen el traslado de paquetes y la participación en los cómputos distritales.', false, 'Esas son posteriores a la Jornada (ejercicio de retroalimentación).')
  .order(3, 'Ordena el cotejo de actas en el cómputo distrital.', ['Voto Anticipado', 'Voto de Personas en Prisión Preventiva', 'Casillas básicas', 'Casillas contiguas', 'Casillas extraordinarias', 'Casillas especiales'], 'Guía 5.3 c.')
  .mc(2, '¿Qué es el cómputo distrital?', ['La suma de los resultados de las actas de escrutinio y cómputo de las casillas de un distrito', 'El conteo de votos en la casilla', 'El sorteo de la letra', 'El reporte del SIJE'], 'Guía 5.3 c.')
  .case(3, 'En un distrito, la diferencia entre el primer y el segundo lugar es de 0.8 puntos porcentuales y la representación del segundo lugar lo solicita expresamente.', '¿Qué procede?', ['Recuento total', 'Recuento parcial de una casilla', 'Nulidad de la elección', 'Nada; el resultado es definitivo'], 'Recuento total: diferencia ≤ 1 punto y solicitud expresa.')
  .mc(2, '¿Qué es el SIJE?', ['Sistema de Información sobre el desarrollo de la Jornada Electoral', 'Sistema Integral de Juntas Ejecutivas', 'Servicio de Información del Jurado Electoral', 'Sistema de Inscripción de Jóvenes Electores'], 'Guía 3.3 y 5.3.')
  .mc(2, 'Para la asistencia electoral, ¿las indicaciones de quién atienden las y los CAE?', ['De la o el Vocal de Organización Electoral', 'De la o el Vocal del Registro Federal de Electores', 'Del consejo local', 'Del OPL'], 'Guía 5.3.');

/* ---------- Unidad 12 ---------- */
const u12 = qb(12)
  .topic('Protocolos para personas con discapacidad')
  .tf(1, 'El INE implementa protocolos para la inclusión de PcD como FMDC, para el voto de PcD y para el voto libre y sin discriminación de las personas trans.', true, 'Respuesta del ejercicio del bloque 6.')
  .mc(2, '¿Quién puede acompañar a una persona con discapacidad que participa como FMDC?', ['Una o un integrante de la casilla, una o un CAE o una persona de su confianza', 'Sólo un familiar directo', 'Sólo personal del OPL', 'Nadie'], 'Guía 6.1.')
  .multi(2, 'Selecciona medidas para PcD que acuden a votar.', ['Preferencia para votar sin hacer fila, si están de acuerdo', 'Ingresar con animales de asistencia física o emocional', 'Uso de mampara especial, sello X o plantilla braille'], ['Votar por internet desde la casilla', 'Que un representante marque la boleta por ellas'], 'Guía 6.2.')
  .case(3, 'Un elector en silla de ruedas llega en auto y no puede ingresar al inmueble por las escaleras.', '¿Qué prevé el protocolo?', ['Usar el sobre para trasladar las boletas e integrar una Comisión de apoyo para que vote desde el exterior o su vehículo', 'Que vote en otra casilla', 'Que no vote', 'Que un FMDC vote por él'], 'Guía 6.2.')
  .tf(2, 'La preferencia para votar sin hacer fila se aplica a las PcD aunque no estén de acuerdo.', false, 'Se aplica si las PcD están de acuerdo.')
  .topic('Protocolo para personas trans')
  .mc(1, '¿Cómo se nombra a una persona trans en la casilla?', ['Por sus apellidos', 'Por el nombre de la credencial', 'Por su número de folio', 'No se le nombra'], 'Guía 6.3.')
  .case(3, 'Una persona trans presenta su credencial vigente y aparece en la Lista Nominal, pero su expresión de género no coincide con la foto ni el nombre.', '¿Qué debe hacer la mesa?', ['Permitirle votar sin pedir procedimientos adicionales', 'Pedirle otra identificación', 'Enviarla a una casilla especial', 'Consultar al representante de partido'], 'Guía 6.3.')
  .topic('Violencia política contra las mujeres en razón de género (VPMRG)')
  .tf(1, 'La VPMRG es toda acción u omisión basada en elementos de género que limite o anule el ejercicio de los derechos político-electorales de las mujeres.', true, 'Respuesta del ejercicio del bloque 6.')
  .multi(2, 'Selecciona los criterios para identificar el componente de género.', ['Se dirige a una mujer por ser mujer', 'Tiene un impacto diferenciado en las mujeres'], ['Ocurre en horario laboral', 'La ejerce un partido político'], 'Guía 6.4.')
  .mc(2, '¿Quién puede ejercer la VPMRG?', ['Cualquier persona o grupo, el Estado o sus agentes', 'Sólo servidores públicos', 'Sólo partidos políticos', 'Sólo candidatos'], 'Guía 6.4.')
  .match(2, 'Relaciona la conducta con su categoría.', [
    ['Difundir rumores basados en estereotipos de género', 'Violencia simbólica y discursiva'],
    ['Presionarla para que renuncie a su candidatura', 'Violencia en el ejercicio de derechos político-electorales'],
    ['Excluirla de reuniones y decisiones de su cargo', 'Violencia en el ámbito institucional'],
  ], 'Guía 6.4.1.')
  .match(2, 'Relaciona la instancia con lo que atiende.', [
    ['INE', 'Infracciones a la normativa electoral federal'],
    ['OPL', 'Infracciones a la normativa electoral local'],
    ['FISEL', 'Delitos electorales'],
    ['Partido político', 'Asuntos de justicia intrapartidaria'],
  ], 'Guía 6.4.1.')
  .tf(3, 'Toda crítica política dirigida a una mujer candidata constituye VPMRG.', false, 'No toda violencia política tiene elementos de género; se requiere que sea por ser mujer o con impacto diferenciado.')
  .multi(2, '¿Cómo puede manifestarse la VPMRG? (selecciona todas)', ['Psicológica', 'Física', 'Patrimonial', 'Simbólica'], ['Fiscal', 'Electrónica únicamente'], 'También económica, sexual y feminicida.');

/* ---------- Unidad 13 ---------- */
const u13 = qb(13)
  .topic('Etapas y fechas clave', 'comp')
  .mc(1, '¿Cuándo se aplica la evaluación de conocimientos para SE y CAE 2026-2027?', ['12 y 13 de diciembre de 2026', '7 de diciembre de 2026', '20 de enero de 2027', '15 de diciembre de 2026'], 'Preguntas frecuentes del INE.')
  .mc(1, '¿Cuál es la calificación mínima aprobatoria de la evaluación de conocimientos?', ['6.000', '7.000', '8.000', '5.000'], 'Preguntas frecuentes del INE.')
  .mc(2, '¿Cómo se pondera la evaluación integral en 2026-2027?', ['50% conocimientos y 50% entrevista', '60% examen y 40% entrevista', '100% examen', '70% entrevista y 30% examen'], 'ECAE 2026-2027 (INE/CG489/2026).')
  .order(2, 'Ordena las actividades de la etapa de selección.', ['Compulsa de la clave de elector', 'Cápsula de inducción', 'Recepción y revisión documental', 'Evaluación de conocimientos', 'Entrevista'], 'Preguntas frecuentes del INE.')
  .tf(2, 'Para participar como SE y como CAE es necesario hacer dos registros distintos.', false, 'Es un solo registro; según la evaluación se asigna SE, CAE o lista de reserva.')
  .mc(2, '¿En qué periodo se realizan las entrevistas?', ['Del 15 de diciembre de 2026 al 19 de enero de 2027', 'Del 1 al 7 de febrero de 2027', 'Del 12 al 13 de diciembre de 2026', 'Del 24 de enero al 14 de junio de 2027'], 'Preguntas frecuentes del INE.')
  .topic('Requisitos y condiciones', 'comp')
  .mc(1, '¿Cuál es la escolaridad mínima para ser SE o CAE?', ['Secundaria', 'Preparatoria', 'Licenciatura', 'Primaria'], 'Convocatoria y LGIPE art. 303.3 c).')
  .tf(2, 'Se puede participar si se fue representante de partido en una elección celebrada hace dos años.', false, 'No haber sido representante en los últimos tres años.')
  .multi(2, 'Selecciona requisitos de la convocatoria 2026-2027.', ['Residir en el distrito electoral', 'No militar en ningún partido político', 'Contar con Credencial para Votar vigente o comprobante de trámite'], ['Tener licencia de manejo obligatoriamente', 'Tener licenciatura'], 'La licencia de manejo es deseable, no obligatoria.')
  .tf(2, 'Los gastos de campo forman parte de los honorarios.', false, 'Son una cantidad aparte para traslados.')
  .topic('Recomendaciones para el día del examen')
  .mc(1, '¿Cuánto tiempo dura el examen según la guía?', ['Dos horas', 'Una hora', 'Tres horas', '90 minutos'], 'Anexo 1 de la guía.')
  .mc(1, '¿Qué porcentaje del tiempo se recomienda reservar para revisar?', ['10%', '25%', '5%', '50%'], 'Anexo 1 de la guía.')
  .multi(1, '¿Qué debes llevar al examen según el Anexo 1?', ['Credencial para Votar o identificación oficial vigente con fotografía', 'Comprobante de acreditación de la cápsula de inducción', 'Bolígrafo de tinta negra o azul'], ['Tus apuntes', 'Calculadora'], 'No podrás consultar cuadernos ni anotaciones.')
  .tf(1, 'Se recomienda no dejar ninguna pregunta sin respuesta.', true, 'Anexo 1 de la guía.');

export const QUESTIONS_3 = [...u9.list, ...u10.list, ...u11.list, ...u12.list, ...u13.list];
