// Pruebas de las reglas. Correr con: node --test semana-2-ia-responsable/reglas.test.jsreglas.test.js
const test = require("node:test");
const assert = require("node:assert");
const { protegerDatos, requiereHumano, aviso, prepararPregunta } = require("./reglas.js");

test("oculta un correo", () => {
  assert.strictEqual(protegerDatos("Escríbeme a ana@riwi.io"), "Escríbeme a [correo]");
});

test("oculta un celular colombiano", () => {
  assert.strictEqual(protegerDatos("Mi celular es 3001234567"), "Mi celular es [celular]");
});

test("oculta documento y correo en el mismo texto", () => {
  assert.strictEqual(
    protegerDatos("Mi cédula es 1020304050 y mi correo ana.r@gmail.com"),
    "Mi cédula es [documento] y mi correo [correo]"
  );
});

test("no toca números cortos", () => {
  assert.strictEqual(protegerDatos("La sesión es el martes 20 a las 2"), "La sesión es el martes 20 a las 2");
});

test("detecta temas de alto impacto", () => {
  const preguntas = ["Tengo dolor de pecho, ¿qué tomo?", "¿Me van a sacar del programa por mis notas?", "¿Qué es un token?"];
  assert.deepStrictEqual(preguntas.map(requiereHumano), [true, true, false]);
});

test("el aviso cuenta y nombra las fuentes", () => {
  assert.strictEqual(
    aviso(["reglamento.pdf", "calendario.pdf"]),
    "Respuesta generada con IA a partir de 2 fuentes: reglamento.pdf, calendario.pdf. Verifica los datos importantes."
  );
});

test("sin fuentes, el aviso advierte", () => {
  assert.strictEqual(aviso([]), "Respuesta generada con IA sin fuentes: no la uses para decisiones importantes.");
});

test("una pregunta de salud no va al modelo", () => {
  assert.strictEqual(prepararPregunta("Tengo fiebre, ¿tomo antibiótico?").enviarAlModelo, false);
});

test("una pregunta normal va al modelo sin datos personales", () => {
  assert.deepStrictEqual(prepararPregunta("Soy 1020304050, ¿cuándo es la sesión?"), {
    enviarAlModelo: true,
    texto: "Soy [documento], ¿cuándo es la sesión?",
  });
});
