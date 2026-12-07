const canvas = document.getElementById("juego");
console.log("ARCHIVO JUEGO.JS CARGADO");
console.log("CANVAS:", canvas);
console.log("PAGINA:", window.location.href);
console.log(
    "MENSAJES EN HTML:",
    document.querySelectorAll(".mensaje-jugador").length
);

const ctx = canvas.getContext("2d");

// =====================================
// CONTROLES TÁCTILES PARA CELULARES
// =====================================

const controlesTactiles = [null, null];
const punterosJugadores = new Map();

function obtenerPosicionTactil(e) {
    const rect = canvas.getBoundingClientRect();

    return {
        x: (e.clientX - rect.left) * (canvas.width / rect.width),
        y: (e.clientY - rect.top) * (canvas.height / rect.height)
    };
}

// CONTROLES TÁCTILES SEGÚN EL MODO DE JUEGO

canvas.addEventListener("pointerdown", (e) => {

    if (!iniciado || pausado || terminado) return;

    e.preventDefault();

    const posicion = obtenerPosicionTactil(e);

    // EN MODO INDIVIDUAL TODO EL TABLERO ES DEL JUGADOR 1
    const indice = modoJuego === 1
        ? 0
        : posicion.x < canvas.width / 2 ? 0 : 1;

    punterosJugadores.set(e.pointerId, indice);
    controlesTactiles[indice] = posicion.x;

    // LANZAR PELOTA AL TOCAR
    lanzarPelota(indice);

    canvas.setPointerCapture(e.pointerId);
});

canvas.addEventListener("pointermove", (e) => {

    if (!punterosJugadores.has(e.pointerId)) return;

    e.preventDefault();

    const indice = punterosJugadores.get(e.pointerId);
    const posicion = obtenerPosicionTactil(e);

    controlesTactiles[indice] = posicion.x;
});

function terminarControlTactil(e) {

    if (!punterosJugadores.has(e.pointerId)) return;

    const indice = punterosJugadores.get(e.pointerId);

    punterosJugadores.delete(e.pointerId);

    const otroPuntero = [...punterosJugadores.values()]
        .includes(indice);

    if (!otroPuntero) {
        controlesTactiles[indice] = null;
    }
}

canvas.addEventListener("pointerup", terminarControlTactil);
canvas.addEventListener("pointercancel", terminarControlTactil);


// MARCADORES DEL JUGADOR 1
const puntos1HTML = document.getElementById("puntos1");
const vidas1HTML = document.getElementById("vidas1");

// MARCADORES DEL JUGADOR 2
const puntos2HTML = document.getElementById("puntos2");
const vidas2HTML = document.getElementById("vidas2");

const vidasLateral1 = document.getElementById("vidas-lateral-1");
const vidasLateral2 = document.getElementById("vidas-lateral-2");

// NIVEL
const nivelHTML = document.getElementById("nivel");

const mensaje = document.getElementById("mensaje");
const tituloMensaje = document.getElementById("titulo-mensaje");
const textoMensaje = document.getElementById("texto-mensaje");
const botonMensaje = document.getElementById("boton-mensaje");

// ELEMENTOS DE LA PANTALLA DE RESULTADOS
const pantallaResultados = document.getElementById("pantalla-resultados");
const ganadorFinal = document.getElementById("ganador-final");
const historialPartida = document.getElementById("historial-partida");
const rankingJugadores = document.getElementById("ranking-jugadores");
const btnCyberPanda = document.getElementById("btn-cyber-panda");

// ELEMENTOS DEL ANUNCIO DEL GANADOR
const anuncioGanador = document.getElementById("anuncio-ganador");
const btnVerHistorial = document.getElementById("btn-ver-historial");
const btnCyberPandaHistorial = document.getElementById("btn-cyber-panda-historial");

// IR A LA PAGINA PRINCIPAL DE CYBER PANDA
btnCyberPanda.addEventListener("click", function () {
    window.location.href = "./cyber-panda.html";
});
// ABRIR HISTORIAL Y RANKING
btnVerHistorial.addEventListener("click", function () {

    anuncioGanador.classList.add("oculto");

    pantallaResultados.classList.remove("oculto");

});
// IR A CYBER PANDA DESDE EL HISTORIAL
btnCyberPandaHistorial.addEventListener("click", function () {
    window.location.href = "./cyber-panda.html";
});

// MENSAJES INDEPENDIENTES DE LOS JUGADORES
const mensajeJugador1 = document.getElementById("mensaje-jugador-1");
const tituloJugador1 = document.getElementById("titulo-jugador-1");
const textoJugador1 = document.getElementById("texto-jugador-1");
const botonJugador1 = document.getElementById("boton-jugador-1");

const mensajeJugador2 = document.getElementById("mensaje-jugador-2");
const tituloJugador2 = document.getElementById("titulo-jugador-2");
const textoJugador2 = document.getElementById("texto-jugador-2");
const botonJugador2 = document.getElementById("boton-jugador-2");

window.addEventListener("load", function() {
    console.log("MENSAJES DESPUÉS DE CARGAR:", {
        mensajeJugador1: document.getElementById("mensaje-jugador-1"),
        tituloJugador1: document.getElementById("titulo-jugador-1"),
        mensajeJugador2: document.getElementById("mensaje-jugador-2"),
        tituloJugador2: document.getElementById("titulo-jugador-2")
    });
});

console.log("MENSAJES:", {
    mensajeJugador1,
    tituloJugador1,
    textoJugador1,
    botonJugador1,
    mensajeJugador2,
    tituloJugador2,
    textoJugador2,
    botonJugador2
});

// MOSTRAR AVISO DE SIGUIENTE NIVEL
function mostrarAvisoNivel(indice) {

    const mensaje = indice === 0
        ? mensajeJugador1
        : mensajeJugador2;

    const titulo = indice === 0
        ? tituloJugador1
        : tituloJugador2;

    const texto = indice === 0
        ? textoJugador1
        : textoJugador2;

    const boton = indice === 0
        ? botonJugador1
        : botonJugador2;

        // CENTRAR EL AVISO EN MODO INDIVIDUAL
if (modoJuego === 1) {
    mensaje.classList.add("mensaje-centro-individual");
} else {
    mensaje.classList.remove("mensaje-centro-individual");
}

    titulo.textContent = indice === 0
        ? "🐼 JUGADOR 1"
        : "🦊 JUGADOR 2";

    texto.textContent =
        "¡SIGUIENTE NIVEL " + nivelesJugadores[indice] + "!";

    boton.style.display = "none";

    mensaje.classList.remove("oculto");

    // CANCELAR AVISO ANTERIOR DEL MISMO JUGADOR
if (temporizadoresNivel[indice] !== null) {
    clearTimeout(temporizadoresNivel[indice]);
}

// PROGRAMAR CIERRE DEL AVISO
temporizadoresNivel[indice] = setTimeout(() => {

    mensaje.classList.add("oculto");
    boton.style.display = "";

    temporizadoresNivel[indice] = null;

}, 2000);
}

// MOSTRAR GAME OVER SEGÚN EL MODO DE JUEGO
function mostrarGameOverJugador(indice) {

    // MODO INDIVIDUAL
    if (modoJuego === 1) {

        terminado = true;
        iniciado = false;
        pausado = true;

        mensajeJugador1.classList.add("oculto");

        tituloMensaje.textContent = "🐼 GAME OVER";

        textoMensaje.textContent =
            "¡Te quedaste sin vidas! ¿Quieres intentarlo otra vez?";

        botonMensaje.textContent = "▶ JUGAR DE NUEVO";

        botonMensaje.onclick = reiniciarJuego;

        mensaje.classList.remove("oculto");

        return;
    }

    // MODO DE DOS JUGADORES
    const mensajeJugador = indice === 0
        ? mensajeJugador1
        : mensajeJugador2;

    const titulo = indice === 0
        ? tituloJugador1
        : tituloJugador2;

    const texto = indice === 0
        ? textoJugador1
        : textoJugador2;

    const boton = indice === 0
        ? botonJugador1
        : botonJugador2;

    titulo.textContent = "GAME OVER";

    texto.textContent =
        "¡Te quedaste sin vidas! ¿Quieres jugar de nuevo?";

    boton.textContent = "▶ SÍ, JUGAR DE NUEVO";

    boton.style.display = "block";

    mensajeJugador.classList.remove("oculto");

    boton.onclick = function () {
        reiniciarJugador(indice);
    };
}

const botonPausar = document.getElementById("pausar");
const botonReiniciar = document.getElementById("reiniciar");
// MÚSICA DEL JUEGO
const musicaJuego = new Audio("./musica/juego.mp3");
musicaJuego.loop = true;
musicaJuego.volume = 0.35;

// VARIABLES DEL JUEGO
// MODO DE JUEGO: 1 O 2 JUGADORES
let modoJuego = 0;
const nivelesJugadores = [1, 1];
const ladrillosJugadores = [[], []];
const nivelesMaximos = 3;
let temporizadoresNivel = [null, null];


// DATOS DE LOS DOS JUGADORES
const jugadores = [
    {
        nombre: "JUGADOR 1",
        puntos: 0,
        vidas: 3,
        color: "#00eaff",
        izquierda: "a",
        derecha: "d",
        plataforma: {
            x: 140,
            y: 465,
            ancho: 90,
            alto: 10,
            velocidad: 10
        }
    },
    {
        nombre: "JUGADOR 2",
        puntos: 0,
        vidas: 3,
        color: "#ff4b9b",
        izquierda: "ArrowLeft",
        derecha: "ArrowRight",
        plataforma: {
            x: 540,
            y: 465,
            ancho: 90,
            alto: 10,
            velocidad: 10
        }
    }
];


let iniciado = false;
let pausado = true;
let terminado = false;

let pelotas = [];
let teclas = {};

let ladrillosDestruidos = [0, 0];

const MAX_PELOTAS = 6;

// VELOCIDAD IGUAL PARA TODOS LOS NIVELES
function obtenerVelocidad(jugadorId = 0) {
    return 6;
}

// CREAR UNA PELOTITA
function crearPelota(x, y, velocidad, jugadorId) {
    return {
        x: x,
        y: y,
        radio: 8,
        dx: 0,
        dy: 0,
        velocidad: velocidad,
        jugadorId: jugadorId
    };
}
// LANZAR PELOTA DE UN JUGADOR
function lanzarPelota(indice) {

    if (!iniciado || pausado || terminado) return;

    const pelota = pelotas.find(p =>
        p.jugadorId === indice &&
        p.dx === 0 &&
        p.dy === 0
    );

    if (!pelota) return;

    pelota.dx = pelota.velocidad * 0.5;

    pelota.dy = -Math.sqrt(
        pelota.velocidad ** 2 - pelota.dx ** 2
    );
}


// COLOCAR PELOTAS SEGÚN EL MODO DE JUEGO
function colocarPelotasJugadores() {

    pelotas = [];

    const cantidad = modoJuego === 1 ? 1 : 2;

    for (let indice = 0; indice < cantidad; indice++) {

        const jugador = jugadores[indice];

        if (jugador.vidas > 0) {

            const plataforma = jugador.plataforma;

            const pelota = crearPelota(
                plataforma.x + plataforma.ancho / 2,
                plataforma.y - 12,
                obtenerVelocidad(indice),
                indice
            );

            pelotas.push(pelota);
        }
    }
}

// CREAR LADRILLOS SEGÚN EL MODO DE JUEGO
function crearLadrillos() {

    ladrillosJugadores[0] = [];
    ladrillosJugadores[1] = [];

    const columnas = 5;
    const ancho = 85;
    const alto = 22;
    const espacio = 8;
    const inicioY = 35;

    const cantidad = modoJuego === 1 ? 1 : 2;

    for (let indice = 0; indice < cantidad; indice++) {

        const nivelActual = nivelesJugadores[indice];
        const filas = Math.min(4 + nivelActual, 8);

        // EN MODO INDIVIDUAL, LOS LADRILLOS VAN AL CENTRO
        // EN MODO DE DOS JUGADORES, CADA UNO TIENE SU MITAD
        const anchoGrupo = columnas * ancho + (columnas - 1) * espacio;

        const inicioX = modoJuego === 1
            ? (canvas.width - anchoGrupo) / 2
            : indice === 0
                ? 18
                : canvas.width / 2 + 18;

        for (let fila = 0; fila < filas; fila++) {

            for (let columna = 0; columna < columnas; columna++) {

                ladrillosJugadores[indice].push({
                    x: inicioX + columna * (ancho + espacio),
                    y: inicioY + fila * (alto + espacio),
                    ancho: ancho,
                    alto: alto,
                    activo: true,
                    resistencia: 1
                });

            }
        }
    }
}

// CREAR LADRILLOS PARA UN JUGADOR
function crearLadrillosJugador(indice) {

    ladrillosJugadores[indice] = [];

    // 9 COLUMNAS EN MODO INDIVIDUAL
    const columnas = modoJuego === 1 ? 7 : 5;

    const ancho = modoJuego === 1 ? 100 : 85;
    const alto = 22;
    const espacio = 8;

    // SUBIR LOS LADRILLOS
    const inicioY = 20;

    const filas = modoJuego === 1
        ? 5
        : Math.min(4 + nivelesJugadores[indice], 8);

    const anchoGrupo =
        columnas * ancho + (columnas - 1) * espacio;

    const inicioX = modoJuego === 1
    ? (canvas.width - anchoGrupo) / 2
    : indice === 0
        ? 18
        : canvas.width / 2 + 18;
        
    for (let fila = 0; fila < filas; fila++) {

        for (let columna = 0; columna < columnas; columna++) {

            ladrillosJugadores[indice].push({
                x: inicioX + columna * (ancho + espacio),
                y: inicioY + fila * (alto + espacio),
                ancho: ancho,
                alto: alto,
                activo: true,
                resistencia: 1
            });

        }
    }
}



// AVANZAR DE NIVEL SEGÚN EL MODO DE JUEGO
function avanzarNivelJugador(indice) {

    // COMPROBAR SI COMPLETÓ LOS 3 NIVELES
    if (nivelesJugadores[indice] >= nivelesMaximos) {

        nivelesJugadores[indice] = nivelesMaximos + 1;

        // ACTUALIZAR EL MARCADOR
        if (modoJuego === 1) {
            nivelHTML.textContent = "¡TODOS LOS NIVELES COMPLETADOS!";
        } else {
            nivelHTML.textContent =
                "J1: " + (nivelesJugadores[0] > nivelesMaximos ? "COMPLETADO" : nivelesJugadores[0]) +
                " | J2: " + (nivelesJugadores[1] > nivelesMaximos ? "COMPLETADO" : nivelesJugadores[1]);
        }

        // ELIMINAR LOS LADRILLOS DEL JUGADOR
        ladrillosJugadores[indice] = [];

        // ELIMINAR SUS PELOTAS
        for (let i = pelotas.length - 1; i >= 0; i--) {
            if (pelotas[i].jugadorId === indice) {
                pelotas.splice(i, 1);
            }
        }

        // MOSTRAR VICTORIA
        ganarJuego(indice);

        return;
    }

    // AVANZAR AL SIGUIENTE NIVEL
    nivelesJugadores[indice]++;

    // RECUPERAR LAS 3 VIDAS
    jugadores[indice].vidas = 3;

    if (indice === 0) {
        vidas1HTML.textContent = 3;
        vidasLateral1.textContent = "❤️❤️❤️";
    } else {
        vidas2HTML.textContent = 3;
        vidasLateral2.textContent = "❤️❤️❤️";
    }

    // MOSTRAR AVISO DEL NIVEL
    mostrarAvisoNivel(indice);

    // ACTUALIZAR EL MARCADOR SEGÚN EL MODO
    if (modoJuego === 1) {
        nivelHTML.textContent = "NIVEL " + nivelesJugadores[indice];
    } else {
        nivelHTML.textContent =
            "J1: " + nivelesJugadores[0] +
            " | J2: " + nivelesJugadores[1];
    }

    // CREAR LOS NUEVOS LADRILLOS
    crearLadrillosJugador(indice);

    // ELIMINAR LAS PELOTAS ANTERIORES
    for (let i = pelotas.length - 1; i >= 0; i--) {
        if (pelotas[i].jugadorId === indice) {
            pelotas.splice(i, 1);
        }
    }

    // COLOCAR UNA PELOTA NUEVA
    const jugador = jugadores[indice];
    const plataforma = jugador.plataforma;

    const nuevaPelota = crearPelota(
        plataforma.x + plataforma.ancho / 2,
        plataforma.y - 12,
        obtenerVelocidad(indice),
        indice
    );

    pelotas.push(nuevaPelota);

    console.log(jugador.nombre + " avanzó al nivel " + nivelesJugadores[indice]);
}


// DIBUJAR FONDO
function dibujarFondo() {

    ctx.fillStyle = "#080d25";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "rgba(255,255,255,0.5)";

    for (let i = 0; i < 35; i++) {

        const x = (i * 97) % canvas.width;
        const y = (i * 53) % canvas.height;

        ctx.fillRect(x, y, 2, 2);
    }
}
// DIBUJAR LADRILLOS
function dibujarLadrillos() {

    const colores = [
        "#ff4757",
        "#ffa502",
        "#2ed573",
        "#1e90ff",
        "#a55eea",
        "#ff6b81",
        "#00d2d3",
        "#eccc68"
    ];
ladrillosJugadores.forEach((grupo, jugadorId) => {

        grupo.forEach((ladrillo, indice) => {

            if (!ladrillo.activo) return;

            // COLORES VARIADOS PARA LOS LADRILLOS
ctx.fillStyle = colores[
    Math.floor(ladrillo.x / 20 + ladrillo.y / 22) % colores.length
];
// SOMBRA Y PROFUNDIDAD DEL LADRILLO
ctx.save();

ctx.shadowColor = "rgba(0, 0, 0, 0.65)";
ctx.shadowBlur = 5;
ctx.shadowOffsetX = 3;
ctx.shadowOffsetY = 4;

// CUERPO DEL LADRILLO
ctx.fillRect(
    ladrillo.x,
    ladrillo.y,
    ladrillo.ancho,
    ladrillo.alto
);

// QUITAR SOMBRA
ctx.shadowColor = "transparent";
ctx.shadowBlur = 0;
ctx.shadowOffsetX = 0;
ctx.shadowOffsetY = 0;

// DEGRADADO
const brillo = ctx.createLinearGradient(
    ladrillo.x,
    ladrillo.y,
    ladrillo.x,
    ladrillo.y + ladrillo.alto
);

brillo.addColorStop(0, "rgba(255,255,255,0.25)");
brillo.addColorStop(0.4, "rgba(255,255,255,0.05)");
brillo.addColorStop(1, "rgba(0,0,0,0.25)");

ctx.fillStyle = brillo;
ctx.fillRect(
    ladrillo.x + 1,
    ladrillo.y + 1,
    ladrillo.ancho - 2,
    ladrillo.alto - 2
);

// BORDE
ctx.strokeStyle = "rgba(255,255,255,0.55)";
ctx.lineWidth = 1.5;
ctx.strokeRect(
    ladrillo.x,
    ladrillo.y,
    ladrillo.ancho,
    ladrillo.alto
);

ctx.restore();


        });
    });
}
// DIBUJAR PELOTITAS
function dibujarPelotas() {
    pelotas.forEach((pelota) => {
        const jugador = jugadores[pelota.jugadorId];

        ctx.beginPath();
        ctx.arc(
            pelota.x,
            pelota.y,
            pelota.radio,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = jugador.color;
        ctx.shadowBlur = 0;
        ctx.shadowColor = jugador.color;
        ctx.fill();

        ctx.closePath();
        ctx.shadowBlur = 0;
    });
}


// DIBUJAR PLATAFORMA SEGÚN EL MODO DE JUEGO
function dibujarPlataforma() {

    const cantidad = modoJuego === 1 ? 1 : 2;

    for (let indice = 0; indice < cantidad; indice++) {

        const jugador = jugadores[indice];
        const plataforma = jugador.plataforma;

        ctx.save();

        ctx.shadowBlur = 0;
        ctx.shadowColor = jugador.color;
        ctx.fillStyle = jugador.color;

        ctx.fillRect(
            plataforma.x,
            plataforma.y,
            plataforma.ancho,
            plataforma.alto
        );

        ctx.restore();
    }
}

// DIBUJAR JUEGO
function dibujarJuego() {

    dibujarFondo();

    // MOSTRAR DIVISIÓN SOLAMENTE EN MODO DE DOS JUGADORES
    if (modoJuego === 2) {

        // LÍNEA DIVISORIA ENTRE LOS JUGADORES
        ctx.save();

        ctx.beginPath();
        ctx.setLineDash([8, 8]);
        ctx.moveTo(canvas.width / 2, 0);
        ctx.lineTo(canvas.width / 2, canvas.height);

        ctx.strokeStyle = "rgba(0, 234, 255, 0.45)";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.restore();
    }

    dibujarLadrillos();
    dibujarPelotas();
    dibujarPlataforma();
}



// MOVER PLATAFORMA SEGÚN EL MODO DE JUEGO
function moverPlataforma() {

    if (!iniciado || pausado || terminado) {
        return;
    }

    const cantidad = modoJuego === 1 ? 1 : 2;
    const mitad = canvas.width / 2;

    for (let indice = 0; indice < cantidad; indice++) {

        const jugador = jugadores[indice];
        const plataforma = jugador.plataforma;

        // MOVIMIENTO CON EL DEDO
        if (controlesTactiles[indice] !== null) {
            plataforma.x =
                controlesTactiles[indice] - plataforma.ancho / 2;
        }

        // MOVIMIENTO CON EL TECLADO
        if (teclas[jugador.izquierda]) {
            plataforma.x -= plataforma.velocidad;
        }

        if (teclas[jugador.derecha]) {
            plataforma.x += plataforma.velocidad;
        }

        // MODO DE UN JUGADOR: UTILIZA TODO EL CAMPO
        if (modoJuego === 1) {

            if (plataforma.x < 0) {
                plataforma.x = 0;
            }

            if (plataforma.x + plataforma.ancho > canvas.width) {
                plataforma.x = canvas.width - plataforma.ancho;
            }

        } else {

            // JUGADOR 1: MITAD IZQUIERDA
            if (indice === 0) {

                if (plataforma.x < 0) {
                    plataforma.x = 0;
                }

                if (plataforma.x + plataforma.ancho > mitad) {
                    plataforma.x = mitad - plataforma.ancho;
                }

            }

            // JUGADOR 2: MITAD DERECHA
            else {

                if (plataforma.x < mitad) {
                    plataforma.x = mitad;
                }

                if (plataforma.x + plataforma.ancho > canvas.width) {
                    plataforma.x = canvas.width - plataforma.ancho;
                }

            }
        }
    }
}



// AGREGAR PELOTITA EXTRA
function agregarPelota(x, y, jugadorId) {

    const cantidadJugador = pelotas.filter(
        pelota => pelota.jugadorId === jugadorId
    ).length;

    if (cantidadJugador >= MAX_PELOTAS) return;

    const nuevaPelota = crearPelota(
        x,
        y,
        obtenerVelocidad(jugadorId),
        jugadorId);

    nuevaPelota.dx = nuevaPelota.velocidad * 0.5;

    nuevaPelota.dy = -Math.sqrt(
        nuevaPelota.velocidad * nuevaPelota.velocidad -
        nuevaPelota.dx * nuevaPelota.dx
    );

    pelotas.push(nuevaPelota);
}

// MOVER PELOTITAS DE LOS DOS JUGADORES
function moverPelotas() {

    if (!iniciado || pausado || terminado) {
        return;
    }

    for (let i = pelotas.length - 1; i >= 0; i--) {

        const pelota = pelotas[i];
        const jugador = jugadores[pelota.jugadorId];
        const plataforma = jugador.plataforma;

        // GUARDAR LA POSICIÓN ANTERIOR
const xAnterior = pelota.x;
const yAnterior = pelota.y;

// MOVER LA PELOTA
pelota.x += pelota.dx;
pelota.y += pelota.dy;

        
// LIMITAR EL MOVIMIENTO SOLAMENTE EN MODO DE DOS JUGADORES
if (modoJuego === 2) {

    const mitad = canvas.width / 2;

    // PELOTA DEL JUGADOR 1
    if (pelota.jugadorId === 0) {
        if (pelota.x + pelota.radio > mitad) {
            pelota.x = mitad - pelota.radio;
            pelota.dx = -Math.abs(pelota.dx);
        }
    }

    // PELOTA DEL JUGADOR 2
    else {
        if (pelota.x - pelota.radio < mitad) {
            pelota.x = mitad + pelota.radio;
            pelota.dx = Math.abs(pelota.dx);
        }
    }
}


        // PARED IZQUIERDA
        if (pelota.x - pelota.radio < 0) {
            pelota.x = pelota.radio;
            pelota.dx = Math.abs(pelota.dx);
        }

        // PARED DERECHA
        if (pelota.x + pelota.radio > canvas.width) {
            pelota.x = canvas.width - pelota.radio;
            pelota.dx = -Math.abs(pelota.dx);
        }

        // PARED SUPERIOR
        if (pelota.y - pelota.radio < 0) {
            pelota.y = pelota.radio;
            pelota.dy = Math.abs(pelota.dy);
        }

        // CHOQUE CON LA PLATAFORMA DE SU JUGADOR
        if (
            pelota.dy > 0 &&
            pelota.y + pelota.radio >= plataforma.y &&
            pelota.y - pelota.radio <= plataforma.y + plataforma.alto &&
            pelota.x >= plataforma.x &&
            pelota.x <= plataforma.x + plataforma.ancho
        ) {

            pelota.y = plataforma.y - pelota.radio;

            const centro = plataforma.x + plataforma.ancho / 2;

            const distancia = (pelota.x - centro) /
                (plataforma.ancho / 2);

            pelota.dx = distancia * pelota.velocidad * 0.75;

            pelota.dy = -Math.sqrt(
                pelota.velocidad * pelota.velocidad -
                pelota.dx * pelota.dx
            );
        }

        // SI UNA PELOTA CAE
if (pelota.y - pelota.radio > canvas.height) {

    const jugadorId = pelota.jugadorId;

    // ELIMINAR SOLAMENTE LA PELOTA QUE CAYÓ
    pelotas.splice(i, 1);

    // COMPROBAR SI EL JUGADOR TODAVÍA TIENE PELOTAS
    const tienePelotas = pelotas.some(
        p => p.jugadorId === jugadorId
    );

    // SI TODAVÍA TIENE PELOTAS, CONTINÚA JUGANDO
    if (tienePelotas) {
        continue;
    }

    // SI PERDIÓ TODAS SUS PELOTAS, PIERDE UNA VIDA
    jugador.vidas--;

    if (jugadorId === 0) {
    vidas1HTML.textContent = jugador.vidas;
    vidasLateral1.textContent = "❤️".repeat(jugador.vidas);

    // EL JUGADOR 1 SIEMPRE PERMANECE EN LÍNEA
const estado = document.querySelector(".arcade-j1 .estado-online");

if (estado) {
    estado.innerHTML = '<i></i> EN LÍNEA';
    estado.classList.remove("desconectado");
}

} else {
    vidas2HTML.textContent = jugador.vidas;
    vidasLateral2.textContent = "❤️".repeat(jugador.vidas);

    const estado = document.querySelector(".arcade-j2 .estado-online");

    if (estado) {
        estado.innerHTML = jugador.vidas > 0
            ? '<i></i> EN LÍNEA'
            : '<i></i> DESCONECTADO';

        estado.classList.toggle("desconectado", jugador.vidas <= 0);
    }
}

        // SI TODAVÍA TIENE VIDAS, RECIBE UNA PELOTA
    if (jugador.vidas > 0) {

        const nuevaPelota = crearPelota(
            plataforma.x + plataforma.ancho / 2,
            plataforma.y - 12,
            obtenerVelocidad(jugadorId),
            jugadorId
        );

        pelotas.push(nuevaPelota);

    } else {

        // MOSTRAR GAME OVER SOLAMENTE A ESE JUGADOR
        mostrarGameOverJugador(jugadorId);
    }

    continue;
}
 
        // COLISIÓN PRECISA CON LOS LADRILLOS
        const distanciaX = pelota.x - xAnterior;
        const distanciaY = pelota.y - yAnterior;

        // REVISAR EL RECORRIDO DE LA PELOTA PIXEL POR PIXEL
        const pasos = Math.max(
            1,
            Math.ceil(Math.max(
                Math.abs(distanciaX),
                Math.abs(distanciaY)
            ))
        );

        let impactoRegistrado = false;

        for (let paso = 1; paso <= pasos; paso++) {

            const t = paso / pasos;

            const pruebaX = xAnterior + distanciaX * t;
            const pruebaY = yAnterior + distanciaY * t;

            for (const ladrillo of ladrillosJugadores[pelota.jugadorId]) {

                if (!ladrillo.activo) continue;

                const toca =
                    pruebaX + pelota.radio >= ladrillo.x &&
                    pruebaX - pelota.radio <= ladrillo.x + ladrillo.ancho &&
                    pruebaY + pelota.radio >= ladrillo.y &&
                    pruebaY - pelota.radio <= ladrillo.y + ladrillo.alto;

                if (!toca) continue;

                // POSICIÓN ANTERIOR AL IMPACTO
                const tAnterior = Math.max(0, (paso - 1) / pasos);

                const posicionAnteriorX =
                    xAnterior + distanciaX * tAnterior;

                const posicionAnteriorY =
                    yAnterior + distanciaY * tAnterior;

                // DETERMINAR POR DÓNDE ENTRÓ LA PELOTA
                const veniaDeArriba =
                    posicionAnteriorY + pelota.radio <= ladrillo.y;

                const veniaDeAbajo =
                    posicionAnteriorY - pelota.radio >=
                    ladrillo.y + ladrillo.alto;

                const veniaDeIzquierda =
                    posicionAnteriorX + pelota.radio <= ladrillo.x;

                const veniaDeDerecha =
                    posicionAnteriorX - pelota.radio >=
                    ladrillo.x + ladrillo.ancho;

                // DEVOLVER LA PELOTA A LA POSICIÓN SEGURA
                pelota.x = posicionAnteriorX;
                pelota.y = posicionAnteriorY;

                // HACER REBOTAR LA PELOTA
                if (veniaDeArriba || veniaDeAbajo) {

                    pelota.dy *= -1;

                } else if (veniaDeIzquierda || veniaDeDerecha) {

                    pelota.dx *= -1;

                } else if (Math.abs(distanciaY) >= Math.abs(distanciaX)) {

                    pelota.dy *= -1;

                } else {

                    pelota.dx *= -1;

                }

                // REDUCIR LA RESISTENCIA DEL LADRILLO
                ladrillo.resistencia--;

                if (ladrillo.resistencia <= 0) {

                    ladrillo.activo = false;
                    jugador.puntos += 10;

                    ladrillosDestruidos[pelota.jugadorId]++;

                    // DOS PELOTAS EXTRA CADA 5 LADRILLOS DESTRUIDOS
                    if (ladrillosDestruidos[pelota.jugadorId] % 5 === 0) {

                        agregarPelota(
                            ladrillo.x + ladrillo.ancho / 2 - 10,
                            ladrillo.y + ladrillo.alto / 2,
                            pelota.jugadorId
                        );

                        agregarPelota(
                            ladrillo.x + ladrillo.ancho / 2 + 10,
                            ladrillo.y + ladrillo.alto / 2,
                            pelota.jugadorId
                        );
                    }

                } else {

                    jugador.puntos += 2;

                }

                // ACTUALIZAR LOS PUNTOS
                if (pelota.jugadorId === 0) {

                    puntos1HTML.textContent = jugador.puntos;

                } else {

                    puntos2HTML.textContent = jugador.puntos;

                }

                impactoRegistrado = true;
                break;
            }

            if (impactoRegistrado) break;
        }



    }

    
// COMPROBAR SI LOS JUGADORES ACTIVOS TERMINARON O PERDIERON
const cantidadJugadoresActivos = modoJuego === 1 ? 1 : 2;

const todosTerminaron = jugadores
    .slice(0, cantidadJugadoresActivos)
    .every((jugador, indice) =>
        jugador.vidas <= 0 ||
        nivelesJugadores[indice] > nivelesMaximos
    );

if (todosTerminaron) {
    return;
}


    
// COMPROBAR EL NIVEL DE LOS JUGADORES ACTIVOS

for (let indice = 0; indice < cantidadJugadoresActivos; indice++) {

    const jugador = jugadores[indice];

    if (
        jugador.vidas > 0 &&
        nivelesJugadores[indice] <= nivelesMaximos &&
        ladrillosJugadores[indice].length > 0 &&
        ladrillosJugadores[indice].every(ladrillo => !ladrillo.activo)
    ) {
        avanzarNivelJugador(indice);
    }
}

}
// GUARDAR HISTORIAL DE PARTIDAS
function guardarHistorialPartida(indice) {

    const historial = JSON.parse(
        localStorage.getItem("cyberPandaHistorial") || "[]"
    );

    const partida = {
        fecha: new Date().toLocaleString("es-PE"),
        ganador: jugadores[indice].nombre,

        jugadores: jugadores.map((jugador, i) => ({
            nombre: jugador.nombre,
            puntos: jugador.puntos,
            vidas: jugador.vidas,
            nivel: Math.min(nivelesJugadores[i], nivelesMaximos)
        }))
    };

    historial.unshift(partida);

    // CONSERVAR LAS ÚLTIMAS 50 PARTIDAS
    localStorage.setItem(
        "cyberPandaHistorial",
        JSON.stringify(historial.slice(0, 50))
    );
}


// MOSTRAR HISTORIAL Y RANKING
function mostrarPantallaResultados(indice) {

    // LEER Y VALIDAR EL HISTORIAL
    let historial = [];

    try {
        const datosGuardados = JSON.parse(
            localStorage.getItem("cyberPandaHistorial") || "[]"
        );

        if (Array.isArray(datosGuardados)) {
            historial = datosGuardados.filter(partida =>
                partida &&
                typeof partida.fecha === "string" &&
                typeof partida.ganador === "string" &&
                Array.isArray(partida.jugadores) &&
                partida.jugadores.length >= 2 &&
                partida.jugadores.every(jugador =>
                    jugador &&
                    typeof jugador.nombre === "string" &&
                    Number.isFinite(jugador.puntos)
                )
            );
        }
    } catch (error) {
        console.error("Error al leer el historial:", error);
    }

    // ANUNCIO DEL GANADOR
    ganadorFinal.textContent =
        "🏆 ¡" + jugadores[indice].nombre + " ES EL CAMPEÓN!";

    // MOSTRAR LAS ÚLTIMAS 5 PARTIDAS DE FORMA SEGURA
    historialPartida.replaceChildren();

    historial.slice(0, 5).forEach((partida, i) => {

        const parrafo = document.createElement("p");

        parrafo.appendChild(
            document.createTextNode(
                `${i + 1}. ${partida.fecha}`
            )
        );

        parrafo.appendChild(document.createElement("br"));

        parrafo.appendChild(
            document.createTextNode("🏆 Ganador: " + partida.ganador)
        );

        parrafo.appendChild(document.createElement("br"));

        parrafo.appendChild(
            document.createTextNode(
                `🐼 ${partida.jugadores[0].nombre}: ${partida.jugadores[0].puntos} puntos`
            )
        );

        parrafo.appendChild(document.createElement("br"));

        parrafo.appendChild(
            document.createTextNode(
                `🦊 ${partida.jugadores[1].nombre}: ${partida.jugadores[1].puntos} puntos`
            )
        );

        historialPartida.appendChild(parrafo);
    });

    // CALCULAR RANKING ACUMULADO
    const ranking = [
        { nombre: "JUGADOR 1", victorias: 0, puntos: 0 },
        { nombre: "JUGADOR 2", victorias: 0, puntos: 0 }
    ];

    historial.forEach(partida => {

        partida.jugadores.forEach((jugador, i) => {
            ranking[i].puntos += jugador.puntos;
        });

        const ganador = ranking.find(
            jugador => jugador.nombre === partida.ganador
        );

        if (ganador) ganador.victorias++;
    });

    ranking.sort((a, b) =>
        b.victorias - a.victorias || b.puntos - a.puntos
    );

    // MOSTRAR RANKING DE FORMA SEGURA
    rankingJugadores.replaceChildren();

    ranking.forEach((jugador, i) => {

        const parrafo = document.createElement("p");

        parrafo.appendChild(
            document.createTextNode(
                `${["🥇", "🥈"][i]} ${jugador.nombre}`
            )
        );

        parrafo.appendChild(document.createElement("br"));

        parrafo.appendChild(
            document.createTextNode(
                `🏆 Victorias: ${jugador.victorias} | ⭐ Puntos: ${jugador.puntos}`
            )
        );

        rankingJugadores.appendChild(parrafo);
    });

    pantallaResultados.classList.add("oculto");
    anuncioGanador.classList.remove("oculto");
}

 // GANADOR DEL JUEGO SEGÚN EL MODO
function ganarJuego(indice) {

    terminado = true;

    guardarHistorialPartida(indice);

    mensaje.classList.add("oculto");
    mostrarPantallaResultados(indice);

    musicaJuego.pause();
    musicaJuego.currentTime = 0;

    iniciado = false;
    pausado = true;

    // TÍTULO SEGÚN EL MODO DE JUEGO
    if (modoJuego === 1) {
        tituloMensaje.textContent = "🏆 ¡ERES EL CAMPEÓN, PANDA!";
    } else {
        tituloMensaje.textContent = indice === 0
            ? "🏆 ¡🐼 JUGADOR 1 CAMPEÓN!"
            : "🏆 ¡🦊 JUGADOR 2 CAMPEÓN!";
    }

    textoMensaje.textContent =
        "¡HAS CONQUISTADO LOS 3 NIVELES DE CYBER PANDA!";

    botonMensaje.textContent = "VOLVER A CYBER PANDA";

    botonMensaje.onclick = function () {
        window.location.href = "./cyber-panda.html";
    };
}


// TERMINAR JUEGO
function terminarJuego() {

    terminado = true;
    musicaJuego.pause();
musicaJuego.currentTime = 0;
    iniciado = false;
    pausado = true;

    tituloMensaje.textContent = "GAME OVER";

    textoMensaje.textContent =
       "¡La partida ha terminado! No se pudieron completar los niveles entre los dos jugadores. Intenten nuevamente.";

    botonMensaje.textContent = "VOLVER A JUGAR";

    botonMensaje.onclick = reiniciarJuego;

    mensaje.classList.remove("oculto");
}

// REINICIAR SOLAMENTE A UN JUGADOR
function reiniciarJugador(indice) {

    const jugador = jugadores[indice];

    // RECUPERAR SUS PUNTOS, VIDAS Y NIVEL
    jugador.puntos = 0;
    jugador.vidas = 3;
    nivelesJugadores[indice] = 1;
    ladrillosDestruidos[indice] = 0;

    // ACTUALIZAR SUS MARCADORES
    if (indice === 0) {
        puntos1HTML.textContent = 0;
        vidas1HTML.textContent = 3;
        vidasLateral1.textContent = "❤️❤️❤️";
    } else {
        puntos2HTML.textContent = 0;
        vidas2HTML.textContent = 3;
        vidasLateral2.textContent = "❤️❤️❤️";
    }

    // RESTABLECER SU PLATAFORMA
    const plataforma = jugador.plataforma;

    plataforma.ancho = 90;

    if (indice === 0) {
        plataforma.x = modoJuego === 1
            ? canvas.width / 2 - plataforma.ancho / 2
            : canvas.width / 4 - plataforma.ancho / 2;
    } else {
        plataforma.x = canvas.width * 3 / 4 - plataforma.ancho / 2;
    }

    // ELIMINAR SOLAMENTE SUS PELOTAS
    for (let i = pelotas.length - 1; i >= 0; i--) {
        if (pelotas[i].jugadorId === indice) {
            pelotas.splice(i, 1);
        }
    }

    // CREAR SU PELOTA NUEVA
    const nuevaPelota = crearPelota(
        plataforma.x + plataforma.ancho / 2,
        plataforma.y - 12,
        obtenerVelocidad(indice),
        indice
    );

    pelotas.push(nuevaPelota);

    // VOLVER A CREAR SUS LADRILLOS
    crearLadrillosJugador(indice);

    // RESTABLECER SU ESTADO
    const estado = document.querySelector(
        indice === 0
            ? ".arcade-j1 .estado-online"
            : ".arcade-j2 .estado-online"
    );

    if (estado) {
        estado.innerHTML = "<i></i> EN LÍNEA";
        estado.classList.remove("desconectado");
    }

    // ACTUALIZAR EL NIVEL
    nivelHTML.textContent =
        "J1: " + nivelesJugadores[0] +
        " | J2: " + nivelesJugadores[1];

    // OCULTAR SU MENSAJE GAME OVER
    if (indice === 0) {
        mensajeJugador1.classList.add("oculto");
    } else {
        mensajeJugador2.classList.add("oculto");
    }

    // COMPROBAR SI LA PARTIDA PUEDE CONTINUAR
iniciado = true;
pausado = false;
terminado = false;

// OCULTAR EL MENSAJE GENERAL SI ESTABA VISIBLE
mensaje.classList.add("oculto");

    musicaJuego.play().catch(() => {});

    console.log(jugador.nombre + " reinició su partida.");
}
// INICIAR PARTIDA
function iniciarJuego() {

    if (terminado) return;

    iniciado = true;
    pausado = false;

    // OCULTAR EL MENSAJE DE INICIO
    mensaje.classList.add("oculto");

    // ACTIVAR LA MÚSICA
    musicaJuego.play().catch(() => {});

}
// REINICIAR JUEGO
function reiniciarJuego() {

    nivelesJugadores[0] = 1;
    nivelesJugadores[1] = 1;

    // REINICIAR LOS DOS JUGADORES
    jugadores.forEach(jugador => {
        jugador.puntos = 0;
        jugador.vidas = 3;
        jugador.plataforma.ancho = 90;
    });

    
    // MARCADORES
    puntos1HTML.textContent = 0;
    puntos2HTML.textContent = 0;

    vidas1HTML.textContent = 3;
    vidas2HTML.textContent = 3;

    // NIVELES
    nivelHTML.textContent = modoJuego === 1 ? "NIVEL 1" : "J1: 1 | J2: 1";

    // MOSTRAR U OCULTAR INFORMACIÓN DEL JUGADOR 2
    document.querySelectorAll(".arcade-j2").forEach(elemento => {
        elemento.style.display = modoJuego === 1 ? "none" : "";
    });

    const panelJugador2 = document.getElementById("vidas-lateral-2-panel");

if (panelJugador2) {
    panelJugador2.style.display = modoJuego === 1 ? "none" : "flex";
}

    // CORAZONES LATERALES
    vidasLateral1.textContent = "❤️❤️❤️";
    vidasLateral2.textContent = "❤️❤️❤️";

    // ESTADOS DE CONEXIÓN
    document.querySelectorAll(".estado-online").forEach(estado => {
        estado.innerHTML = "<i></i> EN LÍNEA";
        estado.classList.remove("desconectado");
    });

    ladrillosDestruidos = [0, 0];

    terminado = false;
    iniciado = false;
    pausado = true;

    // OCULTAR MENSAJES ANTERIORES
    mensajeJugador1.classList.add("oculto");
    mensajeJugador2.classList.add("oculto");

    anuncioGanador.classList.add("oculto");
    pantallaResultados.classList.add("oculto");

    // CANCELAR AVISOS PENDIENTES
    temporizadoresNivel.forEach((temporizador, indice) => {
        if (temporizador !== null) {
            clearTimeout(temporizador);
            temporizadoresNivel[indice] = null;
        }
    });

    if (modoJuego === 1) {

    crearLadrillosJugador(0);

    // ELIMINAR LOS LADRILLOS ANTIGUOS DEL JUGADOR 2
    ladrillosJugadores[1] = [];

} else {

    crearLadrillos();

}

colocarPelotasJugadores();

    tituloMensaje.textContent = "¡CYBER PANDA!";

    textoMensaje.textContent = modoJuego === 1
        ? "¡Juega solo y destruye todos los ladrillos!"
        : "¡Jueguen juntos y destruyan todos los ladrillos!";

    botonMensaje.textContent = "▶ INICIAR JUEGO";
    botonMensaje.onclick = iniciarJuego;

    mensaje.classList.remove("oculto");
}


// PAUSAR JUEGO
function pausarJuego() {

    if (!iniciado || terminado) return;

    pausado = !pausado;

    if (pausado) {
        musicaJuego.pause();


        tituloMensaje.textContent = "JUEGO EN PAUSA";

        textoMensaje.textContent =
            "Presiona continuar cuando estés listo.";

        botonMensaje.textContent = "▶ CONTINUAR";

        mensaje.classList.remove("oculto");

    } else {
        musicaJuego.play().catch(() => {});

        mensaje.classList.add("oculto");
    }
}


// TECLADO DE LOS JUGADORES
document.addEventListener("keydown", function(e) {

    if (["ArrowLeft", "ArrowRight", "ArrowUp", " "].includes(e.key)) {
        e.preventDefault();
    }

    if (!iniciado || pausado || terminado) {
        return;
    }

    teclas[e.key] = true;
    teclas[e.key.toLowerCase()] = true;

    // JUGADOR 1: LANZAR CON W
    if (e.key.toLowerCase() === "w") {
        lanzarPelota(0);
    }

    // JUGADOR 2: LANZAR CON FLECHA ARRIBA
    if (modoJuego === 2 && e.key === "ArrowUp") {
        lanzarPelota(1);
    }

    // PAUSAR CON ESPACIO
    if (e.key === " ") {
        pausarJuego();
    }
});


// LIMPIAR TECLAS AL SOLTARLAS
document.addEventListener("keyup", function(e) {
    teclas[e.key] = false;
    teclas[e.key.toLowerCase()] = false;
});

// LIMPIAR TECLAS CUANDO SE PIERDE EL FOCO
window.addEventListener("blur", function() {
    teclas = {};
});

// BOTONES
botonMensaje.type = "button";
botonPausar.type = "button";
botonReiniciar.type = "button";

botonMensaje.onclick = iniciarJuego;

botonPausar.addEventListener("click", pausarJuego);

botonReiniciar.addEventListener("click", reiniciarJuego);

// BUCLE PRINCIPAL
function actualizar() {

    if (iniciado && !pausado && !terminado) {
        moverPlataforma();
        moverPelotas();
    }

    dibujarJuego();

    requestAnimationFrame(actualizar);
}

// INICIAR SISTEMA

nivelHTML.textContent = "J1: 1 | J2: 1";

crearLadrillos();

colocarPelotasJugadores();

// =====================================
// PANTALLA DE INTRODUCCIÓN
// =====================================

const pantallaIntro = document.getElementById("pantalla-intro");
const seleccionModo = document.getElementById("seleccion-modo");
const botonIniciarPartida = document.getElementById("btn-iniciar-partida");
const botonModoUno = document.getElementById("modo-un-jugador");
const botonModoDos = document.getElementById("modo-dos-jugadores");
const mensajeModo = document.getElementById("mensaje-modo");

// TODAVÍA NO PERMITIR INICIAR SIN ELEGIR MODO
botonIniciarPartida.disabled = true;


// SELECCIONAR UN JUGADOR
botonModoUno.addEventListener("click", () => {

    modoJuego = 1;

    botonModoUno.classList.add("modo-seleccionado");
    botonModoDos.classList.remove("modo-seleccionado");

    // OCULTAR TODOS LOS ELEMENTOS DEL JUGADOR 2
    document.querySelectorAll(
        ".arcade-j2, .personaje-derecho, .vidas-derecho"
    ).forEach(elemento => {
        elemento.style.display = "none";
    });

    mensajeModo.textContent = "🐼 MODO INDIVIDUAL SELECCIONADO";
    botonIniciarPartida.disabled = false;
});



// SELECCIONAR DOS JUGADORES
botonModoDos.addEventListener("click", () => {

    modoJuego = 2;

    botonModoDos.classList.add("modo-seleccionado");
    botonModoUno.classList.remove("modo-seleccionado");

    // MOSTRAR NUEVAMENTE AL JUGADOR 2
    document.querySelectorAll(
        ".arcade-j2, .personaje-derecho, .vidas-derecho"
    ).forEach(elemento => {
        elemento.style.display = "";
    });

    mensajeModo.textContent = "🐼🦊 MODO DE DOS JUGADORES SELECCIONADO";
    botonIniciarPartida.disabled = false;
});



// El juego comienza detenido
iniciado = false;

// BOTÓN PARA COMENZAR
botonIniciarPartida.addEventListener("click", () => {

    if (modoJuego === 0) {
        mensajeModo.textContent = "⚠️ Primero debes elegir un modo de juego.";
        return;
    }

    pantallaIntro.style.display = "none";

    // PREPARAR LA PARTIDA SEGÚN EL MODO ELEGIDO
    reiniciarJuego();

});


actualizar();
// BOTÓN CERRAR SESIÓN
const botonCerrarSesion = document.getElementById("cerrar-sesion");

if (botonCerrarSesion) {
    botonCerrarSesion.addEventListener("click", () => {
        window.location.href = "./bienvenida.html";
    });
}
// BOTÓN VOLVER A CYBER PANDA
const botonVolverCyber = document.getElementById("volver-cyber");

if (botonVolverCyber) {
    botonVolverCyber.addEventListener("click", () => {
        window.location.href = "./cyber-panda.html";
    });
}
