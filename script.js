window.onload = function () {
  const seccionInfo = document.getElementById("info-secciones");

  seccionInfo.innerHTML = `
    <section class="info-section">
      <h2>Sobre Nosotros</h2>
      <p>
        GameRoom es un espacio donde celebramos los videojuegos clásicos y contemporáneos.
        Nuestra misión es conectar generaciones a través del juego.
      </p>
    </section>

    <section class="info-section">
      <h2>El Equipo</h2>
      <div class="cards-container">
        <div class="card">
          <h3>Alan Melo Giraldo</h3>
          <p>Fundador del proyecto. CEO y frontend dev, diseñador UI/UX.</p>
        </div>
        <div class="card">
          <h3>Darian Molina </h3>
          <p>Desarrolladora front end,integrante en el Valle del Software, hace todo y no le pagan, le pedí que me explicara sobre API y no me ayudó.</p>
        </div>
        <div class="card">
          <h3>David Pacanchique</h3>
          <p>Se encarga del backend, y los servidores, trae loca a una de veterinaria.</p>
        </div>
      </div>
    </section>
  `;
};

/* ----------- Reseñas sin servidor ----------- */

const contenedor = document.getElementById("reseña-dinamica");
const form = document.getElementById("formComentario");
const listaComentarios = document.querySelector(".lista-comentarios");
const anteriorBtn = document.getElementById("anterior");
const siguienteBtn = document.getElementById("siguiente");

let reseñas = JSON.parse(localStorage.getItem("reseñasGameroom")) || [];
let indiceActual = 0;

// Mostrar reseña dinámica
function mostrarReseña(index) {
  if (reseñas.length === 0) {
    contenedor.innerHTML = "<p>No hay reseñas aún.</p>";
    return;
  }

  const r = reseñas[index];
  contenedor.classList.add("fade-out");

  setTimeout(() => {
    contenedor.innerHTML = `
      <p>"${r.comentario}"</p>
      <p><strong>- ${r.usuario}</strong></p>
      <p>${'⭐'.repeat(r.estrellas || 5)}</p>
    `;
    contenedor.classList.remove("fade-out");
    contenedor.classList.add("fade-in");

    setTimeout(() => {
      contenedor.classList.remove("fade-in");
    }, 500);
  }, 500);
}

// Mostrar lista de comentarios
function renderComentarios() {
  listaComentarios.innerHTML = "";
  reseñas.forEach(r => {
    const div = document.createElement("div");
    div.classList.add("comentario-item");
    div.innerHTML = `
      <strong>${r.usuario}</strong>
      <span>${'⭐'.repeat(r.estrellas)}</span>
      <p>${r.comentario}</p>
    `;
    listaComentarios.appendChild(div);
  });
}

// Enviar comentario
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const usuario = document.getElementById("usuario").value.trim();
  const comentario = document.getElementById("comentario").value.trim();
  const estrellas = parseInt(document.getElementById("estrellas").value);

  if (usuario && comentario && estrellas) {
    const nueva = { usuario, comentario, estrellas };
    reseñas.push(nueva);
    localStorage.setItem("reseñasGameroom", JSON.stringify(reseñas));
    indiceActual = reseñas.length - 1;
    mostrarReseña(indiceActual);
    renderComentarios();
    form.reset();
  }
});

// Botones de navegación
anteriorBtn.addEventListener("click", () => {
  if (reseñas.length > 0) {
    indiceActual = (indiceActual - 1 + reseñas.length) % reseñas.length;
    mostrarReseña(indiceActual);
    reiniciarIntervalo();
  }
});

siguienteBtn.addEventListener("click", () => {
  if (reseñas.length > 0) {
    indiceActual = (indiceActual + 1) % reseñas.length;
    mostrarReseña(indiceActual);
    reiniciarIntervalo();
  }
});

// Rotación automática
function siguienteReseña() {
  if (reseñas.length > 0) {
    indiceActual = (indiceActual + 1) % reseñas.length;
    mostrarReseña(indiceActual);
  }
}

let intervalo = setInterval(siguienteReseña, 15000);

function reiniciarIntervalo() {
  clearInterval(intervalo);
  intervalo = setInterval(siguienteReseña, 15000);
}

// Inicializar
mostrarReseña(indiceActual);
renderComentarios();

/* ---------- Tiles con API externa (opcional) ---------- */
const username = "alanGiraldo07";
const apiKey = "NOesMe2m1kuEMT6UTDCxeCvHOmgFudO2";

const gameIDs = {
  "Pac‑Man": 12192,
  "Space Invaders": 12526,
  "Donkey Kong": 33406,
  "Street Fighter II": 11795,
  "Mario Bros": 10003,
  "Metal Slug": 11771,
  "Battlefield": 21705,
  "Black": 19040,
  "Call of Duty 3": 20929,
  "Burnout Revenge": 2994,
  "Batman: Vengeance": 20923,
  "Bleach": 5751,
  "Contra: Shattered Soldier": 5669,
  "FIFA": 23962,
};

async function getGameData(id) {
  const url = `https://retroachievements.org/API/API_GetGame.php?i=${id}&z=${username}&y=${apiKey}`;
  const response = await fetch(url);
  return response.json();
}

document.querySelectorAll(".tile").forEach(tile => {
  tile.addEventListener("click", async () => {
    const title = tile.querySelector(".tile__title").textContent.trim();
    const gameId = gameIDs[title];

    if (!gameId) {
      alert("Este juego no está vinculado a la API.");
      return;
    }

    try {
      const gameData = await getGameData(gameId);
      window.open(`https://retroachievements.org/game/${gameId}`, "_blank");
      console.log("Detalles del juego:", gameData);
    } catch (error) {
      console.error("Error al obtener datos del juego:", error);
    }
  });
});
