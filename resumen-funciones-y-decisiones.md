# Resumen de funciones y decisiones

## Qué hace el asistente

Asistente del clan: responde dudas de los coders de Riwi sobre el calendario, las entregas y las sesiones.

- Campo de pregunta con un ejemplo y sugerencias al entrar.
- "Pensando…" mientras responde.
- Respuesta corta con su fuente debajo.
- Mensaje claro si falla, con botón de reintentar.
- Botón "Hablar con un coach" siempre visible.
- Temas de salud, notas, permanencia o dinero: no los responde, deriva a una persona.

## 1. Uso por varios usuarios

- Cada persona tiene su propia conversación: el historial vive solo en su navegador/sesión y no se le muestra a nadie más (en el estado vacío no aparecen preguntas de otros coders).
- No se pide nombre, cédula, celular ni correo, así que no hay datos de una persona que se puedan cruzar con otra.
- Si alguien escribe datos personales, se ocultan antes de mandar la pregunta al modelo (`protegerDatos`), porque esa pregunta pasa por un proveedor externo.
- Las conversaciones no se usan para entrenar ni evaluar nada sin avisar y pedir permiso.
- La API key del modelo no va en el navegador ni en el repo: queda en los secretos del servidor (Lovable/Supabase), así ningún usuario puede verla ni gastar la cuenta.

## 2. Aviso de que se usa IA

- Arriba, junto al título (no al pie): "⚠️ Respuestas generadas con IA: pueden contener errores. Verifica los datos importantes."
- Debajo de cada respuesta va el aviso con las fuentes que usó, o "sin fuentes: no la uses para decisiones importantes" (`aviso(fuentes)`).
- El asistente no tiene nombre de persona ni se hace pasar por un coach.
- En la página se indica qué modelo se está usando (OpenRouter).

## 3. Para que no presente datos inventados como hechos

- En el prompt de sistema: responder solo con la información que se le da (calendario y reglas del programa); si no está, decir "no tengo esa información" y mandar al coach, en vez de adivinar.
- Cada respuesta muestra su fuente para que el coder la pueda comprobar. Si no hay fuente, el aviso lo dice claramente.
- Temperatura baja en el modelo para que no se ponga "creativo" con datos como fechas.
- Fechas, notas y decisiones importantes: el asistente remite a la fuente oficial o a una persona.
- Probamos con preguntas cuya respuesta ya sabemos y preguntas que no debería saber (por ejemplo "¿cuál es mi nota?") para ver que diga que no sabe.

## Modelo elegido

`openai/gpt-4o-mini` por OpenRouter, con temperatura 0.2. Lo elegí porque es barato y rápido para preguntas cortas, responde bien en español y, como solo usa un contexto pequeño (el calendario), no necesita un modelo más grande. El nombre del modelo aparece en la interfaz, debajo del título.

La clave de OpenRouter está guardada como secreto en Lovable Cloud (solo la usa el servidor) y tiene un límite de gasto de 1 USD.

Chatbot publicado: https://asistente-del-clan.lovable.app
