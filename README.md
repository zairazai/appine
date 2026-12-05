# INE Academy — Preparación para el examen SE y CAE 2026-2027

App de estudio (PWA) para preparar el examen de conocimientos de **Supervisor/a Electoral (SE)** y **Capacitador/a-Asistente Electoral (CAE)** del Proceso Electoral Concurrente 2026-2027.

> **Aviso:** proyecto de estudio **no oficial**, sin relación con el Instituto Nacional Electoral. Las preguntas son de práctica, elaboradas a partir de la guía de estudio y de fuentes públicas; **no son las preguntas reales del examen**. No usa logotipos oficiales.

## Qué incluye

- **13 unidades y 46 lecciones** basadas en la *Guía de estudio para aspirantes a SE y CAE 2026-2027*, con tablas, ejemplos, comparaciones y casos.
- **Separación del origen del contenido.** Lo que viene de la guía aparece como texto normal. Los complementos oficiales van en recuadros azules con su fuente, y los datos pendientes de verificación en recuadros grises. Ver [`docs/FUENTES.md`](docs/FUENTES.md) e [`docs/INDICE.md`](docs/INDICE.md).
- **Ruta de aprendizaje por unidad**: introducción, lecciones con comprobación, tarjetas, ejercicios, repaso con errores comunes y examen. La siguiente unidad se desbloquea al aprobar el examen con 7.0. Un *modo libre* abre todas las unidades.
- **Banco de 257 preguntas** de 7 tipos: opción múltiple, verdadero/falso, selección múltiple, completar, relacionar columnas, ordenar pasos y casos prácticos. Tienen tres niveles y una explicación en cada una.
- **Examen por unidad.**
  - Una pregunta a la vez; la respuesta solo se muestra después de contestar.
  - Al terminar: calificación, temas débiles y comparación con intentos anteriores.
  - Los reintentos usan preguntas distintas.
- **Simulador de examen SE y CAE.**
  - Niveles básico, intermedio y avanzado.
  - Número de preguntas configurable (hasta 60, como el examen real) y elección de unidades.
  - Tiempo límite opcional de 2 minutos por pregunta.
  - Revisión de las respuestas al final.
- **Repaso inteligente** con repetición espaciada tipo Leitner (1, 2, 4, 7, 15 y 30 días). Prioriza los temas débiles.
- **Mis errores.** Cada pregunta fallada sale de la lista cuando la aciertas dos veces seguidas.
- **Modo oscuro**: en Ajustes → Apariencia (Sistema, Claro u Oscuro).
- **Gamificación.** XP, racha diaria, meta diaria, 16 insignias, confeti, mensajes de ánimo y corazones opcionales que se pueden desactivar.
- **Estadísticas.**
  - Avance general y por unidad, promedio y mejor resultado.
  - Preguntas respondidas y porcentaje de aciertos.
  - Temas dominados y temas por reforzar, historial de exámenes y XP de la semana.
- **Funciona sin conexión** e instalable en Android e iOS. El progreso se guarda en IndexedDB y se puede exportar e importar como respaldo.

## Tecnología

React 18 + TypeScript + Vite 5, CSS propio, `idb-keyval` (IndexedDB), `vite-plugin-pwa` (manifest y service worker con Workbox), Vitest, y GitHub Actions para el despliegue en GitHub Pages. No usa servidor ni servicios de pago.

## Estructura

```
src/
  data/          contenido del curso (units*.ts), banco de preguntas (questions*.ts), fuentes y pruebas de validación
  lib/           estado y guardado, repetición espaciada, selección de preguntas, progreso, insignias, router
  components/    vista de preguntas (7 tipos), sesión de quiz, resultados, bloques de lección
  screens/       inicio, ruta, unidad, práctica, simulador, estadísticas, fuentes, ajustes
docs/            índice del temario, vacíos del PDF y fuentes
public/icons/    íconos propios de la PWA
.github/workflows/deploy.yml   compila, prueba y publica en GitHub Pages al hacer push a main
```

## Desarrollo

```bash
npm install
npm run dev        # servidor de desarrollo
npm test           # valida el contenido (ids, temas, estructura) y la lógica
npm run build      # compila a dist/
npm run preview    # sirve dist/ en http://localhost:4173
```

### Agregar preguntas

Las preguntas se escriben con el constructor `qb(unidad)` en `src/data/questions*.ts`. El tema (`.topic(...)`) debe coincidir con el título de una lección. **Agrega preguntas nuevas al final** de su unidad para no cambiar los ids de las existentes, porque el progreso guardado depende de ellos. `npm test` revisa que todo sea válido.

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub y sube este proyecto a la rama `main`.
2. En el repositorio entra a **Settings → Pages → Build and deployment → Source** y elige **GitHub Actions**.
3. Cada push a `main` ejecuta `.github/workflows/deploy.yml`: instala, prueba, compila y publica. La app queda en `https://<usuario>.github.io/<repositorio>/`.

La app usa rutas relativas (`base: './'`) y navegación con `#`, así que funciona con cualquier nombre de repositorio sin configuración extra.

## Instalar en Android

Abre la URL de GitHub Pages en Chrome. Luego ve a **⋮ → Instalar aplicación** (o *Agregar a la pantalla principal*). Después de la primera visita funciona sin conexión.
