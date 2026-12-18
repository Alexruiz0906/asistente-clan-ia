// Semana 2 · Reglas de uso responsable en código
// Se usan antes y después de hablar con el modelo.

// 1. Antes de enviar la pregunta al modelo, oculta los datos personales.
//    El orden importa: primero el celular, después los documentos.
function protegerDatos(texto) {
  return texto
    .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, "[correo]")
    .replace(/\b3\d{9}\b/g, "[celular]")
    .replace(/\b\d{6,10}\b/g, "[documento]");
}

// 2. ¿El tema necesita a una persona? Salud o decisiones sobre alguien.
const ALTO_IMPACTO = [
  "dolor", "medicamento", "síntoma", "diagnóstico", "fiebre",
  "notas", "sacar", "expulsar", "permanencia", "dinero", "préstamo",
];

function requiereHumano(pregunta) {
  const texto = pregunta.toLowerCase();
  return ALTO_IMPACTO.some((palabra) => texto.includes(palabra));
}

// 3. El aviso que va bajo cada respuesta.
function aviso(fuentes) {
  if (fuentes.length === 0) {
    return "Respuesta generada con IA sin fuentes: no la uses para decisiones importantes.";
  }
  return `Respuesta generada con IA a partir de ${fuentes.length} fuentes: ${fuentes.join(", ")}. Verifica los datos importantes.`;
}

// 4. Junta todo: decide qué hacer con una pregunta antes de llamar al modelo.
function prepararPregunta(pregunta) {
  if (requiereHumano(pregunta)) {
    return {
      enviarAlModelo: false,
      respuesta: "Ese tema lo atiende una persona. Habla con tu coach.",
      regla: "Temas de salud, notas o dinero se derivan a una persona.",
    };
  }
  return { enviarAlModelo: true, texto: protegerDatos(pregunta) };
}

module.exports = { protegerDatos, requiereHumano, aviso, prepararPregunta };
