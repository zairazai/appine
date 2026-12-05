import { qb } from './qb';

/* ---------- Unidad 1 ---------- */
const u1 = qb(1)
  .topic('¿Qué es el sistema electoral mexicano?')
  .mc(1, '¿Cómo define la guía al sistema electoral mexicano?', [
    'Conjunto de instituciones, disposiciones normativas y procedimientos que regulan la organización y el desarrollo de las elecciones',
    'El órgano autónomo que organiza las elecciones federales',
    'El conjunto de partidos políticos con registro nacional',
    'La ley que establece los delitos electorales',
  ], 'Es el conjunto de instituciones, normas y procedimientos; el INE es sólo una de sus instituciones.')
  .match(1, 'Relaciona cada institución con su función.', [
    ['INE', 'Organiza las elecciones federales y coordina las locales con los OPL'],
    ['TEPJF', 'Resuelve controversias e impugnaciones electorales'],
    ['FISEL', 'Previene, investiga y persigue delitos electorales'],
  ], 'INE organiza, TEPJF juzga y FISEL persigue delitos.')
  .mc(1, '¿A qué institución está adscrita la Fiscalía Especializada en materia de Delitos Electorales (FISEL)?', [
    'A la Fiscalía General de la República', 'Al Instituto Nacional Electoral', 'Al Tribunal Electoral del Poder Judicial de la Federación', 'A la Secretaría de Gobernación',
  ], 'La FISEL es una instancia especializada adscrita a la FGR.')
  .mc(1, '¿Cuál es la máxima autoridad jurisdiccional en materia electoral?', [
    'El Tribunal Electoral del Poder Judicial de la Federación', 'El Consejo General del INE', 'La FISEL', 'La Suprema Corte de Justicia de la Nación',
  ], 'El TEPJF es la máxima autoridad jurisdiccional electoral y órgano especializado del Poder Judicial de la Federación.')
  .tf(1, 'Cada una de las 31 entidades y la Ciudad de México cuenta con su propio sistema electoral.', true, 'La guía lo marca como IMPORTANTE.')
  .case(3, 'Al terminar el cómputo, un partido considera que hubo irregularidades en varias casillas y quiere impugnar los resultados.', '¿Qué institución resuelve su impugnación?', [
    'El Tribunal Electoral (TEPJF)', 'La FISEL', 'La Junta Distrital Ejecutiva', 'El OPL',
  ], 'Las controversias e impugnaciones electorales las resuelve el TEPJF; la FISEL sólo atiende delitos.')
  .topic('Organización política: república y división de poderes')
  .mc(1, '¿Cuántas diputaciones federales se eligen por mayoría relativa?', ['300', '200', '500', '128'], 'Se eligen 300 por MR y 200 por RP, para un total de 500.')
  .fill(1, 'El Poder Legislativo se elige con un sistema de representación ___, que combina mayoría relativa y representación proporcional.', ['mixto', 'uninominal', 'proporcional puro', 'indirecto'], 'Es un sistema mixto para lograr mayor proporcionalidad.')
  .tf(2, 'En la elección presidencial, el segundo lugar obtiene una senaduría de primera minoría.', false, 'La elección presidencial es uninominal: el segundo lugar y los demás no ganan nada.')
  .mc(1, 'México se constituye como una república…', ['Representativa, democrática, laica y federal', 'Parlamentaria, democrática y central', 'Representativa, confesional y federal', 'Presidencial, unitaria y laica'], 'Así lo describe la guía: representativa, democrática, laica y federal.')
  .tf(2, 'En la elección del Poder Judicial participan los partidos políticos postulando candidaturas.', false, 'En la elección judicial no participan los partidos; compiten personas seleccionadas por los poderes de la Unión.')
  .topic('Organización federal, local y municipal')
  .match(1, 'Relaciona el poder con lo que hace.', [
    ['Ejecutivo', 'Gobierna y administra los recursos'],
    ['Legislativo', 'Elabora las leyes'],
    ['Judicial', 'Imparte justicia según las leyes existentes'],
  ], 'Es la división de poderes descrita en la guía.')
  .mc(1, '¿Cómo se integra el Congreso de la Unión?', ['500 diputaciones y 128 senadurías', '300 diputaciones y 128 senadurías', '500 diputaciones y 64 senadurías', '628 diputaciones'], 'El Congreso de la Unión tiene 500 diputaciones y 128 senadurías.')
  .mc(2, '¿Cada cuánto se renuevan las senadurías?', ['Cada 6 años', 'Cada 3 años', 'Cada 9 años', 'Cada 4 años'], 'Diputaciones cada 3 años; senadurías cada 6 años.')
  .mc(2, '¿Quién ejerce el Poder Judicial local?', ['El Tribunal Superior de Justicia de cada entidad', 'El TEPJF', 'El Congreso local', 'El OPL'], 'Así lo indica la tabla de organización local.')
  .mc(2, '¿Cómo se integran las alcaldías de la Ciudad de México?', ['Por una persona titular y un concejo', 'Por una presidencia municipal y regidurías', 'Por un jefe de gobierno y diputaciones', 'Por un síndico y un tesorero'], 'Las alcaldías se integran por una persona titular y un concejo.')
  .tf(1, 'Los ayuntamientos se renuevan cada 3 años.', true, 'Ayuntamientos y diputaciones locales: cada 3 años.')
  .topic('¿Quién tiene derecho a votar?')
  .multi(1, 'Selecciona TODOS los requisitos para votar.', [
    'Haber cumplido 18 años', 'Estar inscrita/o en el Registro Federal de Electores', 'Contar con Credencial para Votar vigente', 'Aparecer en la Lista Nominal de Electores',
  ], ['Tener estudios de secundaria', 'Residir en la cabecera distrital'], 'Son cuatro requisitos: 18 años, RFE, credencial vigente y LNE.')
  .case(3, 'Una joven cumplió 18 años, tramitó su credencial pero nunca acudió a recogerla. El día de la elección llega a su casilla con el comprobante de trámite.', '¿Puede votar?', [
    'No, porque no cuenta con credencial vigente ni aparece en la Lista Nominal', 'Sí, el comprobante de trámite sustituye a la credencial', 'Sí, si está en el Padrón Electoral', 'Sólo en una casilla especial',
  ], 'Para votar debe tener credencial vigente y aparecer en la Lista Nominal; estar en el Padrón no basta.');

/* ---------- Unidad 2 ---------- */
const u2 = qb(2)
  .topic('El sistema nacional electoral')
  .mc(1, 'El sistema nacional electoral es la suma de…', ['El INE y los 32 OPL', 'El INE, el TEPJF y la FISEL', 'Los 300 consejos distritales', 'El INE y los partidos políticos'], 'Sistema nacional electoral = INE + 32 Organismos Públicos Locales.')
  .tf(2, 'Durante sus funciones, las y los SE y CAE colaboran tanto con el INE como con el OPL.', true, 'La guía señala que colaboran con ambos organismos.')
  .topic('¿Qué es el INE? Principios y fines')
  .mc(1, '¿Qué tipo de organismo es el INE?', ['Organismo público autónomo con personalidad jurídica y patrimonio propios', 'Dependencia de la Secretaría de Gobernación', 'Órgano del Poder Judicial', 'Organismo privado de interés público'], 'LGIPE art. 29.')
  .multi(1, '¿Quiénes participan en la integración del INE?', ['La ciudadanía', 'Los partidos políticos nacionales', 'El Poder Legislativo de la Unión'], ['El Poder Judicial de la Federación', 'Los gobiernos estatales'], 'LGIPE art. 29.')
  .multi(1, 'Selecciona los principios rectores del INE según la guía.', ['Certeza', 'Legalidad', 'Máxima publicidad', 'Perspectiva de género'], ['Rentabilidad', 'Discrecionalidad', 'Confidencialidad'], 'Son: certeza, legalidad, independencia, imparcialidad, máxima publicidad, objetividad, paridad y perspectiva de género.')
  .mc(2, '¿Cuál de los siguientes es un FIN del INE (y no un principio rector)?', ['Integrar el Registro Federal de Electores', 'Imparcialidad', 'Certeza', 'Objetividad'], 'Los fines dicen para qué existe el INE; integrar el RFE es el fin c) del art. 30.')
  .tf(2, 'Promover el voto y difundir la educación cívica es uno de los fines del INE.', true, 'Fin g) del art. 30 LGIPE.')
  .fill(2, 'El INE es autoridad en materia electoral, ___ en sus decisiones y funcionamiento, y profesional en su desempeño.', ['independiente', 'dependiente', 'subordinado', 'auxiliar'], 'LGIPE art. 31.')
  .topic('Organismos Públicos Locales (OPL)')
  .multi(2, '¿Qué elecciones organizan los OPL?', ['Gubernatura', 'Diputaciones locales', 'Ayuntamientos'], ['Diputaciones federales', 'Senadurías'], 'Los OPL organizan las elecciones locales.')
  .mc(2, 'En una elección concurrente, ¿a quién corresponde la ubicación de casillas y la designación de FMDC?', ['Al INE', 'Al OPL', 'Al TEPJF', 'A los partidos políticos'], 'Es atribución del INE (CPEUM art. 41, base V, apartado B).')
  .mc(2, '¿Quién realiza el cómputo de la elección de gubernatura?', ['El OPL', 'El Consejo General del INE', 'El Consejo Distrital del INE', 'El TEPJF'], 'Es atribución de los OPL (LGIPE art. 104).')
  .mc(2, '¿Quién implementa y opera el PREP de las elecciones locales?', ['El OPL, conforme a reglas y lineamientos del INE', 'El INE directamente', 'La FISEL', 'Los partidos políticos'], 'El OPL lo opera conforme a las reglas que emita el INE.')
  .multi(2, 'Selecciona atribuciones del INE.', ['Capacitación electoral', 'Geografía electoral', 'Fiscalización de ingresos y egresos de partidos y candidaturas'], ['Expedir constancias de mayoría de gubernatura', 'Cómputo de ayuntamientos'], 'Las constancias de gubernatura y el cómputo de ayuntamientos son de los OPL.')
  .tf(1, 'En el Proceso Electoral Concurrente 2026-2027 todos los OPL organizan elecciones locales de algún nivel.', true, 'Así lo indica la guía.')
  .match(2, 'Relaciona la entidad con su OPL.', [
    ['Morelos', 'Instituto Morelense de Procesos Electorales y Participación Ciudadana'],
    ['Tlaxcala', 'Instituto Tlaxcalteca de Elecciones'],
    ['Veracruz', 'Organismo Público Local Electoral de Veracruz'],
    ['San Luis Potosí', 'Consejo Estatal Electoral y de Participación Ciudadana'],
  ], 'Anexo 2 de la guía.')
  .case(3, 'Durante un simulacro, un funcionario designado pregunta: “Si la elección de mi presidente municipal la organiza el instituto del estado, ¿por qué me capacita el INE?”.', '¿Qué respuesta es correcta?', [
    'Porque la capacitación electoral y la designación de FMDC son atribuciones del INE, también en elecciones locales concurrentes', 'Porque el OPL no tiene personal', 'Porque el INE organiza todas las elecciones locales', 'Porque así lo pidió el partido ganador',
  ], 'La capacitación y la designación de FMDC corresponden al INE para elecciones federales y locales.');

/* ---------- Unidad 3 ---------- */
const u3 = qb(3)
  .topic('Los tres niveles del INE')
  .mc(1, '¿Con cuántas delegaciones y subdelegaciones cuenta el INE?', ['32 delegaciones y 300 subdelegaciones', '300 delegaciones y 32 subdelegaciones', '32 delegaciones y 500 subdelegaciones', '5 delegaciones y 300 subdelegaciones'], 'Una delegación por entidad y una subdelegación por distrito.')
  .tf(1, 'Durante los procesos electorales el INE puede contar con oficinas municipales donde lo determine el Consejo General.', true, 'LGIPE art. 33.2.')
  .order(2, 'Ordena los niveles del INE de mayor a menor cobertura territorial.', ['Órganos centrales', 'Órganos locales', 'Órganos distritales'], 'Centrales (nacional) → locales (entidad) → distritales (distrito).')
  .topic('Consejo General, Junta General Ejecutiva y Secretaría Ejecutiva', 'comp')
  .mc(1, '¿Cuál es el órgano superior de dirección del INE?', ['El Consejo General', 'La Junta General Ejecutiva', 'La Secretaría Ejecutiva', 'El Órgano Interno de Control'], 'LGIPE art. 35.')
  .mc(2, '¿Cuántas personas tienen voto en el Consejo General?', ['11: la Presidencia y 10 consejeras/os electorales', '10 consejeras/os electorales', '11 más los representantes de partidos', '9 consejeras/os'], 'Legisladores, partidos y Secretaría Ejecutiva tienen voz, pero no voto.')
  .tf(2, 'Las y los representantes de partidos políticos en el Consejo General tienen voz y voto.', false, 'Tienen voz, pero no voto (LGIPE art. 36.9).')
  .mc(2, '¿Cuánto duran en su cargo las consejeras y consejeros electorales del Consejo General?', ['Nueve años, sin reelección', 'Seis años, con una reelección', 'Tres años', 'Hasta cumplir 70 años'], 'LGIPE art. 36: nueve años, renovación escalonada, sin reelección.')
  .mc(2, '¿Quién preside la Junta General Ejecutiva?', ['La Presidencia del Consejo General', 'La Secretaría Ejecutiva', 'La Dirección Ejecutiva de Organización Electoral', 'El consejero electoral de mayor edad'], 'LGIPE art. 47.')
  .tf(2, 'La Secretaría Ejecutiva actúa como secretaria del Consejo General con voz pero sin voto.', true, 'LGIPE art. 51.1 b).')
  .topic('Juntas ejecutivas locales y distritales')
  .tf(1, 'Las juntas locales y distritales ejecutivas son órganos temporales que sólo funcionan durante el proceso electoral.', false, 'Son órganos permanentes integrados por miembros del Servicio Profesional Electoral Nacional.')
  .multi(1, 'Selecciona las vocalías que integran una Junta Distrital Ejecutiva.', ['Vocalía Ejecutiva', 'Vocalía de Organización Electoral', 'Vocalía de Capacitación Electoral y Educación Cívica', 'Vocalía del Registro Federal de Electores', 'Vocalía del Secretariado'], ['Vocalía de Fiscalización', 'Vocalía de Prerrogativas'], 'Son cinco vocalías.')
  .mc(2, '¿Qué significan las siglas VCEyECD?', ['Vocalía de Capacitación Electoral y Educación Cívica Distrital', 'Vocalía de Consejo Electoral y Elección Ciudadana Distrital', 'Vocalía de Control Electoral y Estadística de Casillas Distrital', 'Vocalía Coordinadora Ejecutiva y de Educación Cívica Distrital'], 'Organigrama de la guía.')
  .multi(2, 'Según la LGIPE (art. 73), ¿qué atribuciones tiene la Junta Distrital Ejecutiva?', ['Proponer al consejo distrital el número y ubicación de casillas', 'Capacitar a quienes integrarán las mesas directivas de casilla', 'Presentar al consejo distrital las propuestas de asistentes electorales'], ['Resolver impugnaciones de la elección', 'Expedir constancias de gubernatura'], 'LGIPE art. 73.')
  .topic('Diferencias entre vocalías locales y distritales')
  .mc(1, 'Según la guía, ¿qué hacen las vocalías locales?', ['Coordinan las funciones distritales en la entidad', 'Capacitan directamente a toda la ciudadanía sorteada', 'Organizan las elecciones locales', 'Resuelven impugnaciones'], 'Recuadro IMPORTANTE de la p. 23.')
  .mc(2, '¿A quién informa la Vocalía Ejecutiva Distrital sobre el desarrollo de sus actividades?', ['A la o el Vocal Ejecutivo de la Junta Local', 'Al Consejo General directamente', 'Al OPL', 'A la FISEL'], 'LGIPE art. 74.1 i).', )
  .topic('¿Qué hace cada vocalía distrital?')
  .match(2, 'Relaciona la vocalía con su campo de trabajo.', [
    ['Capacitación Electoral y Educación Cívica', 'Capacitación electoral e integración de mesas'],
    ['Organización Electoral', 'Asistencia electoral, casillas, materiales y cómputos'],
    ['Registro Federal de Electores', 'Padrón, Lista Nominal, credencial y cartografía'],
    ['Secretariado', 'Apoyo administrativo y oficialía electoral'],
  ], 'Guía 3.3 y LGIPE arts. 54, 56, 58 y 72.')
  .mc(1, '¿Qué vocalía coordina las actividades de capacitación electoral de SE y CAE?', ['Capacitación Electoral y Educación Cívica', 'Organización Electoral', 'Registro Federal de Electores', 'Secretariado'], 'Guía, sección 3.3.')
  .mc(1, '¿Qué vocalía coordina las actividades de asistencia electoral?', ['Organización Electoral', 'Capacitación Electoral y Educación Cívica', 'Ejecutiva', 'Registro Federal de Electores'], 'Guía, sección 3.3.')
  .case(3, 'Una CAE necesita saber cómo recibir y contar las boletas que se entregarán a las presidencias de casilla.', '¿De qué vocalía debe atender las indicaciones?', ['Organización Electoral', 'Capacitación Electoral y Educación Cívica', 'Registro Federal de Electores', 'Secretariado'], 'Para asistencia electoral los CAE atienden las indicaciones de la o el Vocal de Organización Electoral (guía 5.3).')
  .topic('Consejos locales y distritales')
  .tf(1, 'Los consejos locales y distritales son órganos temporales que funcionan durante los procesos electorales.', true, 'Guía 1.2.5.5 y LGIPE arts. 65 y 76.')
  .mc(2, '¿Cuántas consejeras y consejeros electorales integran un consejo distrital?', ['Seis', 'Diez', 'Cinco', 'Nueve'], 'Presidente + 6 consejeros electorales (LGIPE art. 76).')
  .mc(2, '¿Quién preside el consejo distrital?', ['La o el Vocal Ejecutivo Distrital, que funge como consejero presidente', 'La o el Vocal de Capacitación', 'Una consejera electoral elegida por sorteo', 'La o el Vocal Secretario'], 'LGIPE art. 76.1.')
  .multi(2, 'En un consejo distrital, ¿quiénes tienen voz pero NO voto?', ['Representantes de partidos políticos', 'Vocales de Organización, RFE y Capacitación', 'El vocal secretario'], ['Las seis consejeras y consejeros electorales', 'La consejera o consejero presidente'], 'LGIPE art. 76.')
  .multi(2, 'Selecciona atribuciones del consejo distrital (LGIPE art. 79).', ['Determinar el número y la ubicación de las casillas', 'Insacular a las y los funcionarios de casilla', 'Efectuar los cómputos distritales de diputaciones'], ['Registrar fórmulas de senadurías', 'Designar a las y los consejeros del Consejo General'], 'Registrar fórmulas de senadurías es del consejo local.')
  .mc(3, '¿Quién designa a las y los consejeros electorales de los consejos distritales?', ['El consejo local correspondiente', 'El Consejo General', 'La Junta Distrital Ejecutiva', 'Los partidos políticos'], 'LGIPE arts. 68.1 c) y 76.3.')
  .mc(2, '¿Quién designa a las y los SE y CAE, y cuándo?', ['Los consejos distritales, en enero del año de la elección', 'El Consejo General, en diciembre', 'Las juntas locales, en noviembre', 'Los OPL, en febrero'], 'LGIPE art. 303.1.');

/* ---------- Unidad 4 ---------- */
const u4 = qb(4)
  .topic('Padrón Electoral y Lista Nominal')
  .tf(1, 'Padrón Electoral y Lista Nominal de Electores son lo mismo.', false, 'El Padrón incluye a quienes solicitaron credencial; la LNE sólo a quienes la tienen vigente.')
  .mc(1, '¿Quiénes forman la Lista Nominal de Electores?', ['Las personas del Padrón que ya cuentan con credencial vigente', 'Todas las personas mayores de 18 años', 'Quienes solicitaron su credencial', 'Quienes votaron en la elección anterior'], 'La LNE se conforma a partir del Padrón con quienes ya tienen credencial vigente.')
  .multi(2, '¿Qué elementos forman la referencia geoelectoral del Padrón?', ['Entidad', 'Municipio', 'Localidad', 'Distrito', 'Sección'], ['Circunscripción', 'Código postal'], 'Así lo enumera la guía.')
  .mc(1, '¿Cómo se organiza la Lista Nominal?', ['Por distrito y sección electoral', 'Por edad', 'Por partido político', 'Por orden de registro'], 'Se organiza por distrito y sección.')
  .topic('Marco Geográfico Electoral')
  .mc(1, '¿Cuál es la unidad básica de la geografía electoral?', ['La sección electoral', 'El distrito electoral', 'El municipio', 'La circunscripción'], 'La sección: 100 a 3,000 electores.')
  .fill(1, 'La sección electoral se conforma con un mínimo de 100 y un máximo de ___ personas electoras.', ['3,000', '750', '1,500', '5,000'], 'Mínimo 100, máximo 3,000.')
  .match(1, 'Relaciona cada circunscripción con su cabecera.', [
    ['Primera', 'Guadalajara'], ['Segunda', 'Monterrey'], ['Tercera', 'Xalapa'], ['Cuarta', 'Ciudad de México'], ['Quinta', 'Toluca'],
  ], 'Cabeceras según la guía.')
  .mc(2, '¿En qué circunscripción se encuentra Oaxaca?', ['Tercera', 'Cuarta', 'Segunda', 'Quinta'], 'La tercera (Xalapa) integra Campeche, Chiapas, Oaxaca, Quintana Roo, Tabasco, Veracruz y Yucatán.')
  .mc(2, '¿En qué circunscripción se encuentra Hidalgo?', ['Quinta', 'Cuarta', 'Segunda', 'Primera'], 'La quinta (Toluca) integra Colima, Hidalgo, Estado de México y Michoacán.')
  .mc(2, '¿Qué entidad pertenece a la segunda circunscripción?', ['Guanajuato', 'Jalisco', 'Puebla', 'Chiapas'], 'La segunda (Monterrey) integra Aguascalientes, Coahuila, Guanajuato, Nuevo León, Querétaro, SLP, Tamaulipas y Zacatecas.')
  .tf(2, 'La circunscripción plurinominal sirve de base para elegir representantes por mayoría relativa.', false, 'Sirve para la representación proporcional (RP).')
  .order(2, 'Ordena de la unidad más grande a la más pequeña.', ['Circunscripción plurinominal', 'Entidad federativa', 'Distrito electoral', 'Sección electoral'], 'La sección es la unidad básica.')
  .tf(1, 'Un distrito electoral puede ser federal o local.', true, 'Así lo define la guía.')
  .topic('ZORE y ARE: tu espacio de trabajo')
  .match(1, 'Relaciona el espacio con la figura.', [['ZORE', 'Supervisor/a Electoral'], ['ARE', 'Capacitador/a-Asistente Electoral']], 'La ZORE agrupa varias ARE.')
  .mc(1, '¿Qué es un Área de Responsabilidad Electoral (ARE)?', ['El espacio formado por una o varias secciones donde la o el CAE realiza sus actividades', 'El conjunto de distritos de una entidad', 'La zona donde el SE supervisa a los CAE', 'El local donde se instala la casilla'], 'ARE = una o varias secciones; ZORE = conjunto de ARE.')
  .topic('ZORE y ARE: tu espacio de trabajo', 'comp')
  .case(3, 'Un aspirante contratado como CAE pide trabajar en la colonia donde vive porque la conoce bien.', '¿Qué es lo correcto?', ['La Junta Distrital Ejecutiva asigna la ARE; el aspirante no puede elegirla', 'Puede elegir su ARE si lo pide por escrito', 'La elige su SE', 'La elige el consejo local'], 'Según las Preguntas frecuentes del INE, la asignación de ZORE o ARE la determina la JDE.');

export const QUESTIONS_1 = [...u1.list, ...u2.list, ...u3.list, ...u4.list];
