# ligueAI: diseño

Fecha: 2026-12-30. Estado: aprobado.

## Intención
Web gratuita y abierta a todo el público que da frases en español para iniciar una conversación, sacar una sonrisa o invitar a salir. Se aloja en un VPS propio, en un subdominio. Pensada primero para móvil.

## Objetivos
- Elegir modo y tono, y obtener frases listas para copiar en pocos toques.
- Mostrar frases aunque fallen la IA o Supabase.
- No añadir coste ni permitir que un tercero dispare el gasto.

## Fuera de alcance
Pagos, login obligatorio, chat, matches, análisis de fotos, integración con Instagram o WhatsApp, app nativa, panel de administración.

## Lo que sería un fracaso
- Frases que suenen a acoso, presión o contenido sexual.
- Prometer que las frases "funcionan".
- Depender de la IA para mostrar algo.

## Enfoques considerados
| Enfoque | A favor | En contra |
|---|---|---|
| Web estática | Mínimo mantenimiento | Sin IA ni backend |
| **Solo Nuxt 4, con rutas de servidor desde la etapa 2** (elegido) | Un proyecto y un despliegue; la clave queda en el servidor | No demuestra Java |
| Nuxt + Spring Boot + Supabase | Portafolio backend Java | Dos aplicaciones para un producto que no lo necesita |

El proyecto Spring Boot para portafolio será otro, aparte.

## Etapa 1: frases fijas (primera versión publicable)
Sin base de datos ni proceso propio: `nuxt generate`, y el servidor web del VPS sirve los archivos con HTTPS.

**Modos (5):** romper el hielo, sacar una sonrisa, buenos días, invitar a salir, coqueteo sutil.
**Tonos (5):** divertido, atrevido (coqueto, nunca sexual), romántico, casual, elegante.
**Frases:** 10 por cada combinación de modo y tono (250), en un archivo de datos del proyecto.

**Pantallas**
1. Inicio: texto corto y un botón por modo.
2. Generador: modo y tono; muestra 5 frases al azar. Cada una con "Copiar" y "Favorita". "Ver otras" muestra las 5 restantes antes de repetir.
3. Favoritas: lista, copiar y quitar. Se guarda el texto en `localStorage`.
4. Guía para invitar a salir: cinco pasos y un botón que muestra una frase del modo "invitar a salir".

Pasos de la guía: empieza con algo ligero; busca un detalle personal; coquetea sin presionar; propón un plan concreto; deja una salida cómoda para decir que no.

Aviso visible: "Úsalo como inspiración, con respeto y según el contexto."

**Errores y accesibilidad**
- Si `localStorage` no está disponible o tiene datos dañados, la web sigue funcionando sin favoritas y lo indica.
- Si copiar falla, la frase queda seleccionable y se avisa.
- Botones con nombre accesible, uso por teclado y contraste suficiente.

**Comprobación:** una prueba de que cada combinación tiene 10 frases, sin vacías ni repetidas.

**Terminada cuando:** está publicada en el subdominio, funciona en el móvil y el autor ha revisado las 250 frases.

## Etapa 2: IA con límites
- Pasa a `nuxt build`, con un proceso Node detrás del servidor web.
- Una ruta de servidor genera variantes. Solo acepta opciones de listas cerradas: modo, tono, confianza (poca, media, mucha) y contexto (WhatsApp, Instagram, app de citas, en persona). No hay texto libre.
- Límite de 5 generaciones al día por IP, más un tope global diario. La IP se guarda como hash con secreto y se toma del proxy propio, no de cabeceras que mande el cliente.
- Caché por combinación de opciones.
- Si fallan la IA o Supabase, o se agota el límite, se muestran frases fijas. Si no se puede comprobar el límite, no se llama a la IA.
- Supabase Postgres para caché y registro de uso. Solo accede el servidor; RLS activado en todas las tablas y ninguna clave secreta en el navegador.
- Borrado periódico de registros antiguos.

## Etapa 3: cuentas (solo si se usa)
Supabase Auth, favoritas e historial en la cuenta, y traspaso de las favoritas locales. Se diseña cuando llegue.

## Restricciones
- Supabase Free: 500 MB de base de datos y pausa tras una semana sin actividad (dato aportado por el autor, sin verificar). El respaldo de frases fijas cubre la pausa.
- Sin Storage, Realtime ni Edge Functions: nada los necesita.

## Queda para quien lo construya
- Estilos y diseño visual, sobre la plantilla `nuxt-ui-template` (Nuxt UI).
- Formato del archivo de frases y herramienta de pruebas.
- Servidor web y forma de despliegue, según lo que ya tenga el VPS.

## Decisiones tomadas por el asistente (revisar)
- Los cinco modos y cinco tonos; "retomar conversación" queda para después.
- Confianza y contexto entran en la etapa 2, no en la 1.
- Las frases iniciales se redactan con IA y las revisa el autor.
- Tope global diario de IA, además del límite por IP.

## Pendiente
- Subdominio.
- Proveedor de IA (antes de la etapa 2, comprobando cuotas y condiciones).
