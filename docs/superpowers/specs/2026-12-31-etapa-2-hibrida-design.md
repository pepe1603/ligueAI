# ligueAI etapa 2: base generada más IA en vivo

Fecha: 2026-12-31. Estado: aprobado.
Sustituye la sección «Etapa 2» del [diseño general](2026-12-30-liggo-design.md).

## Intención
Ofrecer más frases y más ajustadas (según confianza y lugar) sin que la web dependa de la IA ni genere gasto. La IA prepara una base revisada y, encima, da frases nuevas bajo demanda.

## Objetivos
- Elegir también **confianza** (poca, media, mucha) y **contexto** (WhatsApp, Instagram, app de citas, en persona). Ambos opcionales.
- Que siempre haya frases, con o sin IA.
- Que nadie pueda disparar el gasto.

## No objetivos y fracasos
Sin texto libre, cuentas, chat ni análisis de capturas. Es un fracaso que aparezca una frase de acoso, presión o contenido sexual, o que la web se quede sin mostrar nada.

## Enfoques
| Enfoque | A favor | En contra |
|---|---|---|
| A. Solo generadas y publicadas fijas | Sin servidor ni gasto; todo revisado | Nada nuevo en el momento |
| B. Solo IA en vivo | Frases nuevas | Servidor, base de datos y límites como única fuente de variedad |
| **A + B (elegido por el autor)** | A es la base y el respaldo; B añade novedad | Dos entregas; lo de B se ve sin revisión previa |

## Entrega 2A: base ampliada (web estática)
- Un script local pide a la IA variantes para las 300 combinaciones (5 modos × 5 tonos × 3 confianzas × 4 contextos), 3 por combinación: 900 frases. *(decisión del asistente: 3, para que se puedan revisar)*
- El autor las revisa por modos. Solo se publica lo revisado, en un archivo de datos.
- El generador muestra primero las de la combinación elegida y completa con las 250 actuales. Sin confianza o contexto, se comporta como hoy.
- La clave de la IA solo existe en el equipo del autor.

## Entrega 2B: frases nuevas en vivo
- Botón «Frases nuevas» en el generador. Pasa a `nuxt build` con un proceso Node detrás del servidor web.
- La ruta de servidor acepta solo valores de las listas cerradas y usa las mismas instrucciones y el mismo filtro que el script de 2A.
- Límite de 5 generaciones al día por IP (hash con secreto, IP tomada del proxy propio) y tope global diario.
- Caché por combinación, con caducidad de 7 días para que se renueve. *(decisión del asistente)*
- Supabase Postgres para caché y registro de uso: solo accede el servidor, RLS en todas las tablas, borrado periódico.
- Si falla la IA o Supabase, se agota el límite o no se puede comprobar, se muestran las frases de la base. Sin comprobación no se llama a la IA.
- Lo generado en vivo pasa un filtro (moderación del proveedor y lista de términos vetados) y se marca como «generada con IA, sin revisar». El filtro reduce el riesgo, no lo elimina.

## Orden y requisitos
1. Publicar la etapa 1 (revisión de las 250 frases y datos del VPS).
2. 2A. No depende del VPS: puede construirse antes de publicar.
3. 2B. Necesita que el VPS pueda ejecutar Node y un proyecto de Supabase.

## Pendiente del autor
- Proveedor de IA. Propuesta: Gemini en su nivel gratuito. Cuotas y condiciones se comprueban al hacer el plan, antes de elegirlo en firme.

## Queda para quien lo construya
Formato del archivo de frases, texto de las instrucciones a la IA, lista de términos vetados, esquema de las tablas y cifra del tope global.
