# Semana 1 · Flujo de interacción

Caso de uso: un asistente que responde dudas de los coders sobre el calendario, las entregas y las sesiones con el clan.

La maqueta está en `index.html` (abrir en el navegador). Arriba hay unos botones para ver cada estado.

## Recorrido de una pregunta

1. **Vacío**: el coder entra y ve el aviso de IA y tres preguntas de ejemplo.
2. **Pregunta**: escribe en el campo (tiene un ejemplo en el placeholder) o toca una sugerencia, y envía.
3. **Cargando**: ve "Pensando…" para que no crea que la app se colgó.
4. **Respuesta**: una respuesta corta y debajo la fuente con enlace.
5. **"No sé" / tema delicado**: si el asistente no tiene el dato o es un tema de notas, lo dice y manda al coach (y muestra la regla que aplicó).
6. **Error**: si el servicio falla, un mensaje claro (nada de "Error 500") con botón de reintentar.
7. **Salida humana**: siempre está el botón "Hablar con un coach".

## Los 4 estados

| Estado | Qué ve el coder |
|---|---|
| Vacío | Bienvenida + sugerencias + aviso de límites |
| Cargando | Su pregunta + "Pensando…" |
| Respuesta | Respuesta corta + fuente con enlace |
| Error | Mensaje entendible + reintentar + coach |

## Decisiones de diseño

- El aviso de IA va arriba, junto al título. Si va al pie nadie lo lee.
- La fuente va debajo de cada respuesta para que el coder pueda comprobarla.
- Debajo del campo hay una nota para no escribir cédula, celular ni datos de salud.
- Todavía no hay modelo conectado: primero se valida la experiencia y después se integra.
