const container = document.getElementById("game-container");

// ------------------- Pantalla de inicio -------------------
function showIntro(message = "") {
  container.innerHTML = `
    <h1>Bienvenida al juego más cursi y romántico que jugarás en tu vida, hecho por el mejor novio del mundo :)</h1>
    <p>Te haré 5 preguntas sobre cosas que nos gustan. Contesta lo que sientas y al final, depende de las respuestas correctas, podrás elegir tu regalo 🎁.</p>
    <p>Pero ojo… ¡solo puedes abrir uno!</p>
    ${message ? `<p style="color:red;"><strong>${message}</strong></p>` : ""}
    <button onclick="pregunta1()">Comenzar</button>
  `;
}

// ------------------- Preguntas -------------------
function pregunta1() {
  container.innerHTML = `
    <h2>1️⃣ ¿Quién es el mejor novio del mundo?</h2>
    <button onclick="respuestaCorrecta(pregunta2, '¡Muy Bieeen!!!!! Respuesta correcta')">Víctor</button>
    <button onclick="respuestaCorrecta(pregunta2, '¡Muy Bieeen!!!!! Respuesta correcta')">Nadie porque no hay nadie mejor que Víctor</button>
  `;
}

function pregunta2() {
  container.innerHTML = `
    <h2>2️⃣ ¿Dónde sería nuestro viaje ideal?</h2>
    <button onclick="respuestaCorrecta(pregunta3, '¡Muy Bieeen!!!!! Respuesta correcta')">Roma</button>
    <button onclick="respuestaIncorrecta()">Oporto</button>
    <button onclick="respuestaIncorrecta()">París</button>
    <button onclick="respuestaIncorrecta()">Londres</button>
  `;
}

function pregunta3() {
  container.innerHTML = `
    <h2>3️⃣ ¿Cuál es el mejor pueblo del mundo?</h2>
    <button onclick="respuestaCorrecta(pregunta4, '¡Muy Bieeen!!!!! Respuesta correcta')">Mecina Bombarón</button>
    <button onclick="respuestaCorrecta(pregunta4, '(Aunque no esté nada de acuerdo), ¡Muy Bieeen!!!!! Respuesta correcta')">Gomeznarro</button>
    <button onclick="respuestaIncorrecta()">Guarromán</button>
    <button onclick="respuestaIncorrecta()">Lanjarón</button>
  `;
}

function pregunta4() {
  container.innerHTML = `
    <h2>4️⃣ ¿Cuál es el mejor grupo de música?</h2>
    <button onclick="respuestaCorrecta(pregunta5, '¡Muy Bieeen!!!!! Respuesta correcta')">Imagine Dragons</button>
    <button onclick="respuestaIncorrecta()">Fito y Fitipaldis</button>
    <button onclick="respuestaCorrecta(pregunta5, '(Aunque de nuevo no esté nada de acuerdo), ¡Muy Bieeen!!!!! Respuesta correcta')">Maneskin</button>
    <button onclick="respuestaIncorrecta()">Nena Daconte</button>
  `;
}

function pregunta5() {
  container.innerHTML = `
    <h2>5️⃣ ¿Te gustan las sorpresas?</h2>
    <button onclick="mostrarRegalos()">Sí</button>
    <button onclick="respuestaIncorrecta()">No</button>
  `;
}

// ------------------- Respuestas -------------------
function respuestaCorrecta(siguiente, mensaje) {
  container.innerHTML = `
    <p style="color:green;"><strong>${mensaje}</strong></p>
    <button id="btn-siguiente">Siguiente ➡️</button>
  `;

  // Conectar el botón al "siguiente" que recibimos por parámetro
  const btn = document.getElementById('btn-siguiente');
  btn.addEventListener('click', () => {
    // Llamamos a la función siguiente (pregunta2, pregunta3, etc.)
    siguiente();
  });
}

function respuestaIncorrecta() {
  showIntro("Ups, Aquí has fallado, vuelve a intentarlo.");
}

// ------------------- Regalos -------------------
function mostrarRegalos() {
  container.innerHTML = `
    <h2>🎉 ¡Enhorabuena! Has completado el juego 🎉</h2>
    <p>Ahora puedes elegir tu regalo... ¡pero OJO! solo puedes seleccionar uno, el otro quedará descartado (a menos que negocies con Víctor) 👀</p>
    <button onclick="mostrarSushi()"> Sorpresa número 1</button>
    <button onclick="mostrarCultura()"> Sorpresa número 2</button>
  `;
}

function mostrarSushi() {
  container.innerHTML = `
    <h2>🍣 ¡Sorpresa! 🍣</h2>
    <p>Tu regalo es una invitación a una cena romántica de sushi con tu novio 😘</p>
  `;
}

function mostrarCultura() {
  container.innerHTML = `
    <h2>🏛️ ¡Sorpresa! 🏛️</h2>
    <p>Tu regalo es una invitación a un plan cultural juntos ✨</p>
  `;
}

// ------------------- Iniciar juego -------------------
showIntro();