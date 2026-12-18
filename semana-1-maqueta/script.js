// Maqueta: todavía no hay un modelo conectado.
// Este script solo cambia entre los 4 estados para poder navegar la maqueta.

const estados = ["vacio", "cargando", "respuesta", "error"];
const botones = document.querySelectorAll(".estados button");
const formulario = document.getElementById("formulario");
const campo = document.getElementById("pregunta");

function mostrar(estado) {
  estados.forEach((e) => {
    document.getElementById("estado-" + e).classList.toggle("oculto", e !== estado);
  });
  botones.forEach((b) => b.classList.toggle("activo", b.dataset.estado === estado));
}

botones.forEach((b) => b.addEventListener("click", () => mostrar(b.dataset.estado)));

// Las sugerencias llenan el campo, como haría el usuario
document.querySelectorAll(".sugerencia").forEach((s) => {
  s.addEventListener("click", () => {
    campo.value = s.textContent;
    campo.focus();
  });
});

// Simula el recorrido: enviar -> "Pensando…" -> respuesta con fuente
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  if (campo.value.trim() === "") return;
  mostrar("cargando");
  setTimeout(() => mostrar("respuesta"), 1500);
  campo.value = "";
});

// Reintentar desde el error vuelve a "cargando"
document.querySelector(".reintentar").addEventListener("click", () => {
  mostrar("cargando");
  setTimeout(() => mostrar("respuesta"), 1500);
});
