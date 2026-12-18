# Asistente del clan · IA Trayecto 2

Entrega del módulo de IA (Trayecto 2, Riwi): un asistente que responde dudas de los coders sobre el calendario, las entregas y las sesiones.

## Contenido

| Parte | Dónde |
|---|---|
| Semana 1 · Maqueta en HTML (antes de Lovable) | [`semana-1-maqueta/`](semana-1-maqueta/) – abrir `index.html` |
| Semana 1 · Flujo de interacción | [`semana-1-maqueta/flujo-interaccion.md`](semana-1-maqueta/flujo-interaccion.md) |
| Semana 2 · Decisiones de uso responsable | [`semana-2-ia-responsable/decisiones-uso-responsable.md`](semana-2-ia-responsable/decisiones-uso-responsable.md) |
| Semana 2 · Reglas en código + pruebas | [`semana-2-ia-responsable/reglas.js`](semana-2-ia-responsable/reglas.js) |
| Resumen de funciones y decisiones | [`resumen-funciones-y-decisiones.md`](resumen-funciones-y-decisiones.md) |
| Conexión con OpenRouter (Lovable) | Proyecto en Lovable con Lovable Cloud: la función `chat` llama a OpenRouter con `openai/gpt-4o-mini` (prompt usado en [`lovable/prompt-lovable.md`](lovable/prompt-lovable.md)) |
| Chatbot publicado | https://asistente-del-clan.lovable.app |

## Cómo verlo

- Maqueta: abrir `semana-1-maqueta/index.html` en el navegador. Arriba hay botones para ver los 4 estados (vacío, cargando, respuesta, error) y el formulario simula el recorrido.
- Pruebas de las reglas (Node 18+):

```bash
node --test semana-2-ia-responsable/reglas.test.js
```

## Seguridad

Este repo no tiene API keys ni contraseñas. La key de OpenRouter va solo en los secretos de Lovable.
