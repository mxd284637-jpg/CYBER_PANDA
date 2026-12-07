// ELEMENTOS DE LA MÚSICA
const musica = document.getElementById("background-music");
const botonPlay = document.getElementById("music-toggle");
const botonMute = document.getElementById("music-mute");
const estado = document.getElementById("music-status");

// VOLUMEN INICIAL
musica.volume = 0.4;

// FUNCIÓN PARA REPRODUCIR
function reproducirMusica() {
    musica.play()
        .then(() => {
            botonPlay.textContent = "Ⅱ";
            estado.textContent = "Reproduciendo";
        })
        .catch(() => {
            botonPlay.textContent = "▶";
            estado.textContent = "Presiona Play";
        });
}

// BOTÓN PLAY Y PAUSA
botonPlay.addEventListener("click", () => {
    if (musica.paused) {
        reproducirMusica();
    } else {
        musica.pause();
        botonPlay.textContent = "▶";
        estado.textContent = "Música pausada";
    }
});

// BOTÓN SILENCIAR
botonMute.addEventListener("click", () => {
    musica.muted = !musica.muted;
    botonMute.textContent = musica.muted ? "🔇" : "🔊";
});

// INTENTAR REPRODUCIR AL CARGAR LA PÁGINA
window.addEventListener("load", () => {
    reproducirMusica();
});