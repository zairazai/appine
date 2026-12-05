import { qb } from './qb';

/* ---------- Unidad 5 ---------- */
const u5 = qb(5)
  .topic('La Mesa Directiva de Casilla')
  .mc(1, '¿Cuántas personas integran la mesa directiva de casilla única en el Proceso Electoral Concurrente 2026-2027?', ['Nueve', 'Siete', 'Seis', 'Diez'], 'Presidente, 2 secretarios, 3 escrutadores y 3 suplentes generales.')
  .match(1, 'Relaciona cada cargo con el número de personas en la casilla única.', [['Presidencia', '1'], ['Secretarías', '2'], ['Escrutadoras/es', '3 escrutadores'], ['Suplentes generales', '3 suplentes']], 'Total: 9.')
  .multi(1, 'Selecciona las atribuciones de la mesa directiva de casilla.', ['Instalar la casilla', 'Recibir la votación', 'Efectuar el escrutinio y cómputo', 'Clausurar la casilla'], ['Ubicar la casilla', 'Realizar el cómputo distrital'], 'Ubicar casillas es del Consejo Distrital; el cómputo distrital, también.')
  .tf(1, 'Las y los FMDC deben permanecer en la casilla desde su instalación hasta su clausura.', true, 'Recuadro IMPORTANTE de la guía y LGIPE art. 84.')
  .mc(2, '¿Por qué en 2026-2027 la mesa tiene un secretario y un escrutador adicionales?', ['Porque al haber elecciones federales y locales concurrentes se instala una casilla única', 'Porque hay consulta popular', 'Porque aumentó la Lista Nominal', 'Porque lo pidieron los partidos'], 'LGIPE art. 82.2: casilla única con un secretario y un escrutador adicionales para el ámbito local.')
  .tf(2, 'Las mesas directivas de casilla son una autoridad electoral.', true, 'Son la autoridad electoral facultada para recibir la votación y realizar el escrutinio y cómputo.')
  .mc(3, '¿Quién puede suspender temporal o definitivamente la votación si se altera el orden?', ['La Presidencia de la casilla', 'El 1.er Secretario', 'La o el CAE', 'El representante de partido'], 'LGIPE art. 85.1 e).')
  .topic('Tipos de casilla y dónde no se instalan')
  .match(1, 'Relaciona el tipo de casilla con su descripción.', [
    ['Básica', 'Una en cada sección; hasta 750 electores'],
    ['Contigua', 'Se instala cuando la sección supera 750 electores'],
    ['Extraordinaria', 'Sección de difícil acceso'],
    ['Especial', 'Electores en tránsito'],
  ], 'Tipos de casilla de la guía.')
  .case(3, 'Una sección tiene 2,100 electores en la Lista Nominal.', '¿Cuántas casillas corresponden y de qué tipo?', ['3: una básica y dos contiguas', '2: una básica y una contigua', '3 básicas', '1 básica y 1 especial'], 'Una casilla por cada 750 electores o fracción: 2,100/750 = 2.8 → 3.')
  .mc(2, 'En las casillas contiguas, ¿qué determina en cuál vota cada persona?', ['El orden alfabético', 'La edad', 'La colonia', 'La hora de llegada'], 'La lista nominal se divide en orden alfabético.')
  .multi(2, '¿En qué lugares NO puede instalarse una casilla?', ['Domicilio de una servidora pública', 'Local de un partido político', 'Una cantina', 'Un templo'], ['Una escuela pública', 'Una oficina pública'], 'Las escuelas y oficinas públicas son preferidas si cumplen requisitos.')
  .case(3, 'Unos vecinos viajan a otra ciudad el día de la Jornada y quieren votar.', '¿En qué tipo de casilla pueden hacerlo?', ['Especial', 'Contigua', 'Extraordinaria', 'Básica de su domicilio de destino'], 'La casilla especial recibe a electores en tránsito.')
  .tf(2, 'La casilla extraordinaria se instala para recibir el voto de electores en tránsito.', false, 'Eso es la especial; la extraordinaria se instala en secciones de difícil acceso.')
  .mc(2, '¿Cuántas casillas especiales pueden instalarse como máximo por distrito?', ['Hasta 10', 'Hasta 5', 'Una por sección', 'Sin límite'], 'LGIPE art. 258.3.')
  .topic('Representantes de partido y de candidatura independiente')
  .mc(1, '¿Cuántos representantes puede acreditar cada partido ante cada MDC en este proceso?', ['Un propietario y un suplente por cada elección (federal y local)', 'Dos propietarios y un suplente en total', 'Uno solo para ambas elecciones', 'Tres por casilla'], 'Guía 2.5.')
  .multi(1, 'Selecciona los DERECHOS de las y los representantes.', ['Presentar escritos de incidentes o de protesta', 'Firmar las actas bajo protesta, señalando los motivos', 'Recibir copia legible de las actas'], ['Ayudar a contar los votos', 'Sustituir a un funcionario ausente'], 'No pueden asumir funciones del funcionariado.')
  .multi(1, 'Selecciona las OBLIGACIONES de las y los representantes.', ['Portar un distintivo de hasta 2.5 × 2.5 cm', 'No asumir las funciones de las y los FMDC', 'Entregar la copia de la Lista Nominal a la Presidencia al final'], ['Firmar todas las actas sin observaciones', 'Revisar el dedo de los votantes'], 'Guía 2.5.')
  .fill(1, 'Presentar escritos de incidentes o de protesta es ___ de las y los representantes de partido.', ['un derecho', 'una obligación', 'una prohibición', 'un delito'], 'Respuesta del ejercicio de retroalimentación del bloque 2.')
  .fill(1, 'No alterar el desarrollo normal de la Jornada Electoral es ___ de las y los representantes.', ['una obligación', 'un derecho', 'una facultad opcional', 'una atribución del CAE'], 'Respuesta del ejercicio de retroalimentación del bloque 2.')
  .case(3, 'Durante el escrutinio, la representante de un partido insiste en tomar las boletas para “ayudar a separar” los votos.', '¿Qué debe hacer la mesa?', ['Impedirlo: los representantes no pueden asumir funciones del funcionariado; puede presentar un escrito de protesta', 'Permitirlo si los demás representantes están de acuerdo', 'Permitirlo sólo con la elección local', 'Suspender definitivamente el escrutinio'], 'Por ningún motivo los representantes pueden intervenir o asumir funciones durante el conteo.');

/* ---------- Unidad 6 ---------- */
const u6 = qb(6)
  .topic('Los cinco momentos')
  .order(1, 'Ordena los cinco momentos de la Jornada Electoral.', [
    'Preparación e instalación de la casilla', 'Votación (inicio, desarrollo y cierre)', 'Conteo de los votos y llenado de las actas', 'Integración de expedientes y paquetes electorales', 'Publicación de resultados y clausura de la casilla',
  ], 'Son los cinco momentos de la guía, en ese orden.')
  .mc(1, '¿Cuándo se llevará a cabo la Jornada Electoral?', ['Domingo 6 de junio de 2027', 'Domingo 2 de junio de 2027', 'Domingo 7 de junio de 2026', 'Domingo 4 de junio de 2028'], 'Guía 2.6.')
  .fill(1, 'La Jornada Electoral se divide en cinco momentos; el segundo es: ___.', ['Votación (inicio, desarrollo y cierre)', 'Cómputo distrital', 'Entrega de nombramientos', 'Simulacro'], 'Respuesta del ejercicio de retroalimentación.')
  .topic('Momento 1: preparación e instalación')
  .mc(1, '¿A qué hora comienza la instalación de la casilla?', ['7:30 a.m.', '8:00 a.m.', '7:00 a.m.', '8:15 a.m.'], 'Siempre que estén presentes las y los propietarios.')
  .mc(1, 'Si falta un funcionario propietario, ¿hasta qué hora se espera para hacer el procedimiento de suplencias?', ['8:15 a.m.', '8:00 a.m.', '9:00 a.m.', '7:45 a.m.'], 'Guía, momento 1.')
  .multi(2, '¿Qué se hace durante la instalación?', ['Armar la urna y el cancel', 'Contar las boletas recibidas de cada elección', 'Llenar el apartado “Instalación de la casilla”'], ['Cancelar las boletas sobrantes', 'Llenar el cartel de resultados'], 'Cancelar boletas sobrantes es del escrutinio; el cartel, de la clausura.')
  .topic('Momento 2: votación')
  .tf(1, 'Si la casilla queda instalada a las 7:50 a.m., puede comenzar a recibir votos de inmediato.', false, 'Por ningún motivo la votación puede iniciar antes de las 8:00 a.m.')
  .order(2, 'Ordena los pasos para votar.', [
    'Verificar la credencial y que la persona aparezca en la Lista Nominal', 'Revisar el dedo para corroborar que no ha votado', 'Entregar una boleta por cada elección', 'Marcar “VOTÓ” en la lista nominal', 'La persona marca sus boletas y las deposita en las urnas', 'Marcar la credencial y aplicar líquido indeleble',
  ], 'Pasos de la guía (LGIPE art. 279).')
  .mc(1, '¿En qué dedo se aplica el líquido indeleble?', ['Pulgar derecho', 'Índice derecho', 'Pulgar izquierdo', 'Meñique derecho'], 'Guía 2.6.')
  .match(2, 'Relaciona cada escenario de cierre con su condición.', [
    ['Antes de las 6:00 p.m.', 'Ya votó todo el electorado de la lista nominal'],
    ['A las 6:00 p.m.', 'No hay nadie formado'],
    ['Después de las 6:00 p.m.', 'Hay personas formadas a las 6:00 p.m.'],
  ], 'LGIPE art. 285.')
  .case(3, 'A las 6:00 p.m. hay ocho personas formadas. A las 6:10 p.m. llega una persona más.', '¿Qué debe hacer la mesa?', ['Recibir el voto sólo de las ocho personas formadas a las 6:00 p.m. y luego cerrar', 'Recibir el voto de las nueve personas', 'Cerrar a las 6:00 p.m. sin que voten los formados', 'Esperar hasta las 7:00 p.m.'], 'Se cierra cuando hayan votado quienes estaban formados a las 6:00 p.m.')
  .case(3, 'A las 4:30 p.m. ya votaron todas las personas de la lista nominal de una casilla básica.', '¿Qué procede?', ['Se puede cerrar la votación antes de las 6:00 p.m.', 'Debe esperarse hasta las 6:00 p.m. obligatoriamente', 'Se cierra y se abre la casilla especial', 'Se pide autorización al OPL'], 'Primer escenario de cierre: antes de las 6:00 p.m. sólo si votó todo el electorado.')
  .topic('Momento 3: escrutinio y cómputo')
  .mc(1, '¿Cómo se cancelan las boletas sobrantes?', ['Con dos rayas diagonales hechas con tinta', 'Rompiéndolas por la mitad', 'Con una X con lápiz', 'Sellándolas con “VOTÓ”'], 'Guía, momento 3 (LGIPE art. 290).')
  .order(2, 'Ordena el procedimiento de escrutinio y cómputo.', [
    'Cancelar las boletas sobrantes y anotar su cantidad', 'Contar las marcas “VOTÓ” y a los representantes que votaron', 'Clasificar los votos', 'Anotar en la hoja de operaciones y copiar al Acta de Escrutinio y Cómputo', 'Firmar el Acta de Escrutinio y Cómputo',
  ], 'Secuencia simplificada de la guía.')
  .match(2, 'En la casilla única, ¿quién cuenta cada elección?', [['Elección federal', '1.er Secretario/a y 1.er Escrutador/a'], ['Elección local', '2.º Secretario/a y 2.º Escrutador/a'], ['Apoyo para agilizar', '3.er Escrutador/a']], 'Supervisa la Presidencia de la MDC.')
  .order(2, 'Ordena el cómputo de la elección local.', ['Gubernatura', 'Diputaciones locales', 'Ayuntamientos o alcaldías', 'Otra figura a elegir'], 'Orden de la guía.')
  .tf(2, 'Los escritos de protesta se reciben sin discutir su admisión.', true, 'Guía, momento 3, inciso e.')
  .tf(2, 'En la elección concurrente, primero se cuenta la elección federal y al terminar se inicia la local.', false, 'Los conteos federal y local se realizan de manera simultánea.')
  .multi(2, '¿Cómo se agrupan los votos al clasificarlos?', ['Votos para partido político', 'Votos para coalición o candidaturas comunes', 'Votos para candidatura independiente', 'Votos para candidaturas no registradas', 'Votos nulos'], ['Votos por sección', 'Votos de representantes'], 'Clasificación de la guía.')
  .topic('Momentos 4 y 5: paquetes, resultados y clausura')
  .tf(1, 'El Acta PREP se guarda dentro del paquete electoral.', false, 'El Acta PREP y el AEC van por fuera del paquete correspondiente.')
  .mc(2, '¿Cuántos paquetes electorales habrá en la casilla única?', ['Dos: uno federal y uno local', 'Uno para todas las elecciones', 'Uno por cada cargo', 'Tres'], 'Guía 2.6 y 2.7.1.')
  .mc(2, '¿Quiénes firman los carteles de resultados?', ['La Presidencia y las y los representantes', 'Sólo el 1.er Secretario', 'La o el CAE', 'El consejo distrital'], 'Guía, momento 5.')
  .mc(3, '¿Qué hacen las y los CAE con los paquetes al terminar la Jornada?', ['Colaboran en el mecanismo de recolección aprobado por el Consejo Distrital y el del OPL', 'Los abren para verificar los votos', 'Los guardan en su domicilio hasta el lunes', 'Los entregan al representante de partido'], 'Guía, momento 5.')
  .tf(2, 'Los paquetes se cierran y sellan con cinta y los firman por fuera FMDC y representantes.', true, 'Guía, momento 5.');

/* ---------- Unidad 7 ---------- */
const u7 = qb(7)
  .topic('Materiales electorales')
  .match(1, 'Relaciona el material con su función.', [
    ['Cancel electoral', 'Votar en libertad y en secreto'],
    ['Urna', 'Depositar las boletas'],
    ['Líquido indeleble', 'Marca semipermanente en el pulgar'],
    ['Marcadora de credencial', 'Marcar la credencial con el año de la elección'],
  ], 'Guía 2.7.1.')
  .mc(1, '¿De qué color es la urna electoral?', ['Del mismo color que las boletas de su elección', 'Siempre blanca', 'Del color del INE', 'Transparente sin color'], 'Guía 2.7.1.')
  .mc(2, '¿Para quiénes está pensado el sello X?', ['Personas con falta total o parcial de una extremidad superior o adultas mayores que lo requieran', 'Personas con discapacidad visual', 'Personas de talla pequeña', 'Representantes de partido'], 'Guía 2.7.1.')
  .mc(2, '¿Qué material facilita votar en secreto a personas con discapacidad motriz o de talla pequeña?', ['Mampara especial', 'Plantilla braille', 'Sello X', 'Cancel electoral estándar'], 'Guía 2.7.1.')
  .tf(2, 'Los materiales que se usan en los simulacros son distintos a los de la Jornada Electoral.', false, 'Son idénticos; los documentos llevan la leyenda “simulacros”.')
  .fill(1, 'Los ___ electorales son los insumos para que la ciudadanía pueda votar y para cumplir actividades en la casilla.', ['materiales', 'documentos', 'formatos', 'nombramientos'], 'Respuesta del ejercicio de retroalimentación.')
  .topic('Documentos electorales')
  .fill(1, 'Los ___ electorales son aquellos en los que se asientan los datos oficiales de la Jornada Electoral.', ['documentos', 'materiales', 'paquetes', 'canceles'], 'Respuesta del ejercicio de retroalimentación.')
  .mc(1, '¿Con qué se llena la hoja para hacer las operaciones de escrutinio y cómputo?', ['Con lápiz', 'Con bolígrafo negro', 'Con marcador indeleble', 'En la tableta del CAE'], 'Se llena con lápiz y antes del AEC.')
  .order(2, 'Ordena el llenado de documentos durante el conteo.', ['Hoja para hacer las operaciones', 'Acta de Escrutinio y Cómputo', 'Cartel de resultados'], 'Primero la hoja (lápiz), luego el AEC y después el cartel.')
  .mc(2, '¿En qué momentos se llena el Acta de la Jornada Electoral?', ['Durante la instalación y durante el cierre de la votación', 'Sólo al final', 'Durante el escrutinio', 'En el cómputo distrital'], 'Guía 2.7.2.')
  .mc(2, '¿Quiénes firman el Registro de personas con discapacidad que acuden a votar?', ['El 1.er Secretario/a y el 2.º Escrutador/a', 'La Presidencia y el 1.er Escrutador/a', 'Todos los representantes', 'La o el CAE'], 'Guía 2.7.2.')
  .case(3, 'En una casilla no se presentó ninguna persona con discapacidad a votar.', '¿Qué se hace con el formato de Registro de PcD?', ['Se llena la identificación de la casilla, se marca NO y se firma', 'No se llena', 'Se destruye', 'Se entrega en blanco al CAE'], 'Guía 2.7.2.')
  .mc(2, '¿Quién llena el cartel de resultados y con base en qué?', ['La Presidencia y el 1.er Secretario/a, con la primera copia del AEC', 'El 2.º Escrutador, con la hoja de operaciones', 'La o el CAE, con el PREP', 'Los representantes, con sus copias'], 'Guía 2.7.2.')
  .match(2, 'Relaciona la herramienta con su uso.', [
    ['Clasificadores de votos', 'Votos con más de una marca, no registrados y nulos'],
    ['Guía de clasificación de votos', 'Votos con una sola marca'],
    ['Plantilla braille', 'Personas con discapacidad visual que conocen el braille'],
  ], 'Guía 2.7.2.')
  .mc(1, '¿Cuál es el sobre más importante?', ['El expediente de casilla', 'El sobre de boletas sobrantes', 'El sobre de la lista nominal', 'El sobre de votos nulos'], 'Guía 2.7.2.')
  .mc(2, '¿Qué documento registra hechos fuera de la normalidad que interrumpen las actividades de la casilla?', ['Hoja de incidentes', 'Constancia de clausura', 'Cartel de resultados', 'Relación de representantes'], 'Guía 2.7.2.')
  .tf(2, 'La Relación de representantes ante las MDC puede llenarse en cualquier momento de la Jornada.', true, 'Guía 2.7.2.');

/* ---------- Unidad 8 ---------- */
const u8 = qb(8)
  .topic('Cargos por elegir')
  .mc(1, '¿Qué cargos federales se renuevan en 2027?', ['500 diputaciones', 'Presidencia y 500 diputaciones', '128 senadurías', '500 diputaciones y 128 senadurías'], 'A nivel federal sólo se renueva la Cámara de Diputados.')
  .mc(1, '¿Cuántas gubernaturas se eligen en el Proceso Electoral Concurrente 2026-2027?', ['17', '9', '31', '32'], 'Guía 2.8.')
  .mc(1, '¿Cuántos congresos locales se renuevan?', ['31', '17', '32', '16'], 'Guía 2.8.')
  .mc(2, '¿Cuántas alcaldías de la Ciudad de México se renuevan?', ['16', '17', '31', '32'], 'Guía 2.8.')
  .fill(1, 'En este proceso electoral se renovarán cargos federales (___) y cargos locales.', ['diputaciones', 'senadurías', 'gubernaturas', 'ministros'], 'Respuesta del ejercicio de retroalimentación.')
  .topic('Causales de nulidad de la votación en casilla')
  .mc(1, '¿Qué ley y artículo establecen los motivos de nulidad de la votación en casilla?', ['LGSMIME, artículo 75', 'LGIPE, artículo 303', 'LGMDE, artículo 7', 'CPEUM, artículo 41'], 'Guía 2.9.')
  .match(2, 'Relaciona la causal con el momento de la Jornada.', [
    ['Instalar sin causa justificada en lugar distinto al señalado por el Consejo Distrital', 'Instalación'],
    ['Permitir votar sin credencial (determinante)', 'Recepción de la votación'],
    ['Dolo o error en el cómputo (determinante)', 'Escrutinio y cómputo'],
  ], 'Clasificación de la guía.')
  .multi(2, 'Selecciona causales de nulidad durante la recepción de la votación.', ['Recibir la votación en fecha distinta', 'Recibir la votación por personas u órganos no facultados', 'Ejercer violencia o presión sobre FMDC o electorado (determinante)'], ['Entregar los paquetes fuera de plazo sin causa justificada', 'Llenar la hoja de operaciones con lápiz'], 'Entregar paquetes fuera de plazo corresponde al escrutinio y cómputo.')
  .tf(2, 'Permitir votar a una persona que no aparece en la Lista Nominal pero presenta una resolución favorable del TEPJF es causal de nulidad.', false, 'Las resoluciones favorables del TEPJF son una excepción prevista por la ley.')
  .fill(2, 'Una causal de nulidad es ___ (por ejemplo, dejar que vote alguien sin credencial, si es determinante).', ['permitir votar sin Credencial para Votar', 'cerrar a las 6:00 p.m.', 'usar el sello X', 'llenar la hoja con lápiz'], 'Respuesta del ejercicio de retroalimentación.')
  .case(3, 'Por lluvia, la casilla se movió al techado de la escuela de enfrente, sin aviso ni causa registrada, y la gente tuvo dificultad para encontrarla.', '¿Qué riesgo existe?', ['Causal de nulidad por instalar en lugar distinto sin causa justificada', 'Delito de proselitismo', 'Ninguno, siempre que se cuenten los votos', 'Recuento automático'], 'Instalar sin causa justificada en un lugar distinto al señalado por el Consejo Distrital es causal de nulidad; si hay causa, debe justificarse y registrarse.')
  .mc(2, '¿Qué principios constitucionales de las elecciones se protegen con las causales de nulidad?', ['Elecciones libres, auténticas y periódicas, con sufragio universal, libre, secreto y directo', 'Elecciones rápidas y económicas', 'Elecciones con alta participación', 'Elecciones con mayoría absoluta'], 'Guía 2.9 (Tesis X/2001 del TEPJF).')
  .topic('Delitos electorales')
  .mc(1, '¿Qué ley describe los delitos electorales?', ['Ley General en Materia de Delitos Electorales', 'LGSMIME', 'Ley General de Partidos Políticos', 'Código Civil Federal'], 'Guía 2.10.')
  .multi(1, 'Selecciona conductas que son delitos electorales.', ['Hacer proselitismo en la fila para votar', 'Solicitar evidencia del sentido del voto', 'Condicionar programas sociales a cambio del voto', 'Destruir boletas o urnas'], ['Presentar un escrito de protesta', 'Votar en una casilla especial'], 'Guía 2.10.')
  .fill(1, 'Se denominan ___ cuando se vulneran las características del voto, como violar su secrecía o condicionarlo.', ['delitos electorales', 'causales de nulidad', 'incidentes', 'recuentos'], 'Respuesta del ejercicio de retroalimentación.')
  .case(3, 'Una persona en la fila le pide a otra que le tome foto a su boleta marcada para “comprobar” por quién votó a cambio de una despensa.', '¿Qué conducta es?', ['Delito electoral: solicitar evidencia del voto y compra de votos', 'Causal de nulidad automática de la casilla', 'Un derecho del elector', 'Un incidente sin consecuencias'], 'Pedir evidencia del sentido del voto y ofrecer una contraprestación son delitos electorales (LGMDE).')
  .tf(2, 'Las y los FMDC cometen un delito si permiten votar a alguien sabiendo que no cumple los requisitos de ley.', true, 'Guía 2.10.')
  .multi(2, 'Características del voto que protege la LGMDE según la guía.', ['Universal', 'Libre', 'Secreto', 'Intransferible'], ['Obligatorio', 'Público'], 'Universal, libre, directo, personal, secreto e intransferible.')
  .mc(3, '¿Cuál es la diferencia principal entre una causal de nulidad y un delito electoral?', ['La nulidad deja sin validez los votos de una casilla; el delito implica una sanción penal a una persona', 'Son sinónimos', 'La nulidad la investiga la FISEL', 'El delito anula la elección completa'], 'Nulidad (LGSMIME, TEPJF) vs. delito (LGMDE, FISEL).');

export const QUESTIONS_2 = [...u5.list, ...u6.list, ...u7.list, ...u8.list];
