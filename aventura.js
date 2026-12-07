
/* =========================================
   CYBER PANDA
   JUEGO DE ORDENAR BOLAS DE COLORES
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // ELEMENTOS HTML
    // =====================================

    const aventura = document.getElementById("aventura-panda");
    const portada = document.querySelector(".portada");
    const zonaAprendizaje = document.getElementById("zona-juego");

    const zonaColores = document.getElementById("zona-juego-colores");
    const pantallaIntro = document.getElementById("intro-cyber-arcade");
const botonEntrarJuego = document.getElementById("btn-entrar-juego");
    const contenedorTubos = document.getElementById("contenedor-tubos");

    const puntosTexto = document.getElementById("puntos-aventura");
    const vidasTexto = document.getElementById("vidas-aventura");
    const nivelTexto = document.getElementById("nivel-aventura");
    const movimientosTexto = document.getElementById("movimientos-aventura");

    const mensaje = document.getElementById("mensaje-aventura");

    const botonComenzar = document.getElementById("iniciar-aventura");
    const botonPausa = document.getElementById("boton-pausa");
    const botonInicio = document.getElementById("boton-inicio-juego");
    const botonReiniciar = document.getElementById("boton-reiniciar-colores");
    // ELEMENTOS DEL ANUNCIO DE NIVEL
const anuncioNivel = document.getElementById("anuncio-nivel");
const anuncioTitulo = document.getElementById("anuncio-titulo");
const anuncioDescripcion = document.getElementById("anuncio-descripcion");
const botonContinuarNivel = document.getElementById("btn-continuar-nivel");
    const botonCuestionario = document.getElementById("continuar-cuestionario");

    const botonesNiveles = document.querySelectorAll(".nivel-color");

    if (!aventura || !zonaColores || !contenedorTubos) {
        return;
    }

    // =====================================
    // CONFIGURACIÓN DE LOS NIVELES
    // =====================================

    const configuracionNiveles = {
        1: {
            nombre: "FÁCIL",
            colores: ["#ff3b5c", "#00d9ff", "#ffd43b"],
            cantidadTubosVacios: 2
        },

        2: {
            nombre: "INTERMEDIO",
            colores: ["#ff3b5c", "#00d9ff", "#ffd43b", "#a855f7"],
            cantidadTubosVacios: 2
        },

        3: {
            nombre: "EXPERTO",
            colores: ["#ff3b5c", "#00d9ff", "#ffd43b", "#a855f7", "#21d07a"],
            cantidadTubosVacios: 2
        }
    };

    const CAPACIDAD_TUBO = 4;

    // =====================================
    // VARIABLES DEL JUEGO
    // =====================================

    let nivelActual = 1;
    let nivelDesbloqueado = 1;

    let tubos = [];
    let tuboSeleccionado = null;

    let puntos = 0;
    let movimientos = 0;

    let juegoIniciado = false;
    let juegoPausado = false;
    let juegoTerminado = false;

    // =====================================
    // MOSTRAR LA AVENTURA
    // =====================================

    
function mostrarAventura() {

    aventura.classList.add("modo-intro");

    if (portada) portada.classList.add("oculto");
    if (zonaAprendizaje) zonaAprendizaje.classList.add("oculto");

    aventura.classList.remove("oculto");

    // Mostrar primero la presentación.
    if (pantallaIntro) {
        pantallaIntro.classList.remove("oculto");
    }

    // Mantener oculto el tablero.
    zonaColores.classList.add("oculto");

    // El juego todavía no comienza.
    juegoIniciado = false;
    juegoPausado = false;

    if (botonComenzar) {
        botonComenzar.classList.add("oculto");
    }
}
// =====================================
// ENTRAR AL VIDEOJUEGO
// =====================================

if (botonEntrarJuego) {

    botonEntrarJuego.addEventListener("click", () => {

        aventura.classList.remove("modo-intro");

        pantallaIntro.classList.add("oculto");

        zonaColores.classList.remove("oculto");

        iniciarNivel(nivelActual);

    });

}



    // Permite abrir el juego desde los botones
    // que ya existen en la página principal.

    document.addEventListener("click", (evento) => {

        const botonEmpezar = evento.target.closest("#boton-empezar");

        const enlaceAventura = evento.target.closest('a[href="#zona-juego"]');

        if (botonEmpezar || enlaceAventura) {
            evento.preventDefault();
            mostrarAventura();
        }

    });

    // =====================================
    // MEZCLAR LAS BOLAS
    // =====================================

    function mezclarBolas(lista) {

        for (let i = lista.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [lista[i], lista[j]] = [lista[j], lista[i]];
        }

        return lista;
    }

    // =====================================
    // CREAR LOS TUBOS DE UN NIVEL
    // =====================================

    function crearNivel(numeroNivel) {

        const configuracion = configuracionNiveles[numeroNivel];

        const bolas = [];

        // Cada color tendrá cuatro bolas.

        configuracion.colores.forEach((color) => {

            for (let i = 0; i < CAPACIDAD_TUBO; i++) {
                bolas.push(color);
            }

        });

        // Mezclar todas las bolas.

        mezclarBolas(bolas);

        // Crear los tubos.

        tubos = [];

        let posicion = 0;

        for (let i = 0; i < configuracion.colores.length; i++) {

            tubos.push(
                bolas.slice(posicion, posicion + CAPACIDAD_TUBO)
            );

            posicion += CAPACIDAD_TUBO;
        }

        // Añadir tubos vacíos para facilitar los movimientos.

        for (let i = 0; i < configuracion.cantidadTubosVacios; i++) {
            tubos.push([]);
        }

        tuboSeleccionado = null;
    }

    // =====================================
    // INICIAR O REINICIAR UN NIVEL
    // =====================================

    function iniciarNivel(numeroNivel) {

    // OCULTAR EL ANUNCIO AL INICIAR UN NUEVO NIVEL
if (anuncioNivel) {
    anuncioNivel.classList.add("oculto");
}

        if (pantallaIntro) pantallaIntro.classList.add("oculto");
zonaColores.classList.remove("oculto");

        nivelActual = numeroNivel;

        puntos = 0;
        movimientos = 0;

        juegoIniciado = true;
        juegoPausado = false;
        juegoTerminado = false;

        crearNivel(nivelActual);

        actualizarEstadisticas();
        actualizarBotonesNiveles();

        if (botonCuestionario) {
            botonCuestionario.classList.add("oculto");
        }

        if (botonPausa) {
            botonPausa.textContent = "⏸ PAUSAR";
        }

        if (botonComenzar) {
    botonComenzar.classList.add("oculto");
}

        if (mensaje) {
            mensaje.textContent =
                "🐼 ¡Ordena las bolas! Cada tubo debe tener un solo color.";
        }

        dibujarTubos();
    }

    // =====================================
    // DIBUJAR LOS TUBOS Y LAS BOLAS
    // =====================================

    function dibujarTubos() {

        contenedorTubos.innerHTML = "";

        tubos.forEach((tubo, indice) => {

            const elementoTubo = document.createElement("button");

            elementoTubo.type = "button";
            elementoTubo.className = "tubo-color";

            if (indice === tuboSeleccionado) {
                elementoTubo.classList.add("seleccionado");
            }

            elementoTubo.setAttribute(
                "aria-label",
                `Tubo ${indice + 1}, ${tubo.length} bolas`
            );

            tubo.forEach((color) => {

                const bola = document.createElement("div");

                bola.className = "bola-color";
                bola.style.backgroundColor = color;

                elementoTubo.appendChild(bola);
            });

            elementoTubo.addEventListener("click", () => {
                seleccionarTubo(indice);
            });

            contenedorTubos.appendChild(elementoTubo);
        });
    }

    // =====================================
    // SELECCIONAR Y MOVER BOLAS
    // =====================================

    function seleccionarTubo(indice) {

        if (!juegoIniciado || juegoPausado || juegoTerminado) {
            return;
        }

        const tuboActual = tubos[indice];

        // Si todavía no se ha seleccionado un tubo,
        // seleccionar el que contiene bolas.

        if (tuboSeleccionado === null) {

            if (tuboActual.length === 0) {
                mostrarMensaje("⚠️ Selecciona primero un tubo con bolas.");
                return;
            }

            tuboSeleccionado = indice;

            dibujarTubos();

            return;
        }

        // Si se vuelve a pulsar el mismo tubo,
        // cancelar la selección.

        if (tuboSeleccionado === indice) {

            tuboSeleccionado = null;

            dibujarTubos();

            return;
        }

        const origen = tubos[tuboSeleccionado];
        const destino = tubos[indice];

        const bolaSuperior = origen[origen.length - 1];

        // No permitir mover bolas a tubos llenos.

        if (destino.length >= CAPACIDAD_TUBO) {

            mostrarMensaje("⚠️ Ese tubo ya está lleno.");
            tuboSeleccionado = null;

            dibujarTubos();

            return;
        }

        // Solo permitir mover bolas a tubos vacíos
        // o a tubos que tengan el mismo color arriba.

        if (
            destino.length > 0 &&
            destino[destino.length - 1] !== bolaSuperior
        ) {

            mostrarMensaje("❌ Solo puedes colocar una bola sobre otra del mismo color.");

            tuboSeleccionado = null;

            dibujarTubos();

            return;
        }

        // Mover una bola.

        destino.push(origen.pop());

        movimientos++;

        puntos += 10;

        tuboSeleccionado = null;

        actualizarEstadisticas();

        dibujarTubos();

        // Comprobar si se ha completado el nivel.

        comprobarVictoria();
    }

    // =====================================
    // ACTUALIZAR ESTADÍSTICAS
    // =====================================

    function actualizarEstadisticas() {

        if (puntosTexto) {
            puntosTexto.textContent = puntos;
        }

        if (movimientosTexto) {
            movimientosTexto.textContent = movimientos;
        }

        if (nivelTexto) {
            nivelTexto.textContent = `${nivelActual}/3`;
        }

        // Ocultar las vidas antiguas del juego anterior.

        if (vidasTexto && vidasTexto.parentElement) {
            vidasTexto.parentElement.hidden = true;
        }
    }

    // =====================================
    // MOSTRAR MENSAJES
    // =====================================

    function mostrarMensaje(texto) {

        if (mensaje) {
            mensaje.textContent = texto;
        }
    }

    // =====================================
    // COMPROBAR SI TODAS LAS BOLAS
    // ESTÁN ORDENADAS
    // =====================================

    function comprobarVictoria() {

    const nivelCompletado = tubos.every((tubo) => {

        if (tubo.length === 0) {
            return true;
        }

        return (
            tubo.length === CAPACIDAD_TUBO &&
            tubo.every((color) => color === tubo[0])
        );
    });

    if (!nivelCompletado || juegoTerminado) {
        return;
    }

    juegoTerminado = true;

    puntos += 200;

    actualizarEstadisticas();

    if (nivelActual < 3) {

        nivelDesbloqueado = Math.max(
            nivelDesbloqueado,
            nivelActual + 1
        );

        actualizarBotonesNiveles();

        anuncioTitulo.textContent =
            `¡NIVEL ${nivelActual} COMPLETADO!`;

        anuncioDescripcion.textContent =
            `¡Excelente trabajo! Ganaste 200 puntos y desbloqueaste el nivel ${nivelActual + 1}.`;

        botonContinuarNivel.textContent =
            "🚀 CONTINUAR AL SIGUIENTE NIVEL";

    } else {

        anuncioTitulo.textContent =
            "🏆 ¡VICTORIA TOTAL!";

        anuncioDescripcion.textContent =
            "¡Felicidades! Completaste los tres niveles de CYBER PANDA. Ganaste 200 puntos.";

        botonContinuarNivel.textContent =
           "📚 VER LISTA DE INFORMACIÓN";
    }

    if (anuncioNivel) {
        anuncioNivel.classList.remove("oculto");
    }

    if (botonComenzar) {
        botonComenzar.classList.add("oculto");
    }

    if (botonCuestionario) {
        botonCuestionario.classList.add("oculto");
    }
}
// BOTÓN PARA CONTINUAR DESPUÉS DE COMPLETAR UN NIVEL
if (botonContinuarNivel) {

    botonContinuarNivel.addEventListener("click", () => {

        anuncioNivel.classList.add("oculto");

        if (nivelActual < 3) {

            iniciarNivel(nivelActual + 1);

        } else {

            if (botonCuestionario) {
                botonCuestionario.classList.remove("oculto");
                botonCuestionario.click();
            }

        }

    });

}

    // =====================================
    // ACTUALIZAR BOTONES DE LOS NIVELES
    // =====================================

    function actualizarBotonesNiveles() {

        botonesNiveles.forEach((boton) => {

            const numero = Number(boton.dataset.nivel);

            boton.classList.toggle(
                "activo",
                numero === nivelActual
            );

            boton.disabled = numero > nivelDesbloqueado;

            if (boton.disabled) {
                boton.title = "Completa el nivel anterior para desbloquearlo.";
            } else {
                boton.title = `Jugar nivel ${numero}`;
            }
        });
    }

    // =====================================
    // BOTÓN COMENZAR / SIGUIENTE NIVEL
    // =====================================

    if (botonComenzar) {

        botonComenzar.addEventListener("click", () => {

            if (juegoTerminado && nivelActual < 3) {

                iniciarNivel(nivelActual + 1);

                return;
            }

            iniciarNivel(nivelActual);
        });
    }

    // =====================================
    // BOTÓN REINICIAR
    // =====================================

    if (botonReiniciar) {

        botonReiniciar.addEventListener("click", () => {

            iniciarNivel(nivelActual);

            mostrarMensaje("🔄 ¡Nivel reiniciado! Inténtalo de nuevo.");
        });
    }

    // =====================================
    // BOTONES PARA ELEGIR NIVEL
    // =====================================

    botonesNiveles.forEach((boton) => {

        boton.addEventListener("click", () => {

            const numero = Number(boton.dataset.nivel);

            if (numero > nivelDesbloqueado) {

                mostrarMensaje(
                    "🔒 Primero debes completar el nivel anterior."
                );

                return;
            }

            iniciarNivel(numero);
        });
    });

    // =====================================
    // BOTÓN PAUSAR / CONTINUAR
    // =====================================

    if (botonPausa) {

        botonPausa.addEventListener("click", () => {

            if (!juegoIniciado || juegoTerminado) {
                return;
            }

            juegoPausado = !juegoPausado;

            if (juegoPausado) {

                botonPausa.textContent = "▶ CONTINUAR";

                mostrarMensaje("⏸ JUEGO PAUSADO");

            } else {

                botonPausa.textContent = "⏸ PAUSAR";

                mostrarMensaje(
                    "🐼 ¡Continúa ordenando las bolas!"
                );
            }
        });
    }

    // VOLVER A LA PÁGINA PRINCIPAL DE CYBER PANDA

if (botonInicio) {

    botonInicio.addEventListener("click", () => {

        window.location.href = "./cyber-panda.html";

    });

}
    // =====================================
    // CONTINUAR AL CUESTIONARIO
    // NO MODIFICAR ESTA CONEXIÓN
    // =====================================

    if (botonCuestionario) {

        botonCuestionario.addEventListener("click", () => {

            if (nivelActual !== 3 || !juegoTerminado) {
                return;
            }

            if (typeof window.mostrarAprendizaje === "function") {

                window.mostrarAprendizaje();

            } else {

                console.error(
                    "No se encontró la función mostrarAprendizaje()."
                );

                mostrarMensaje(
                    "⚠️ No se pudo abrir el cuestionario. Revisa aprendizaje.js."
                );
            }
        });
    }

    // =====================================
    // ESTADO INICIAL
    // =====================================

    crearNivel(1);

    juegoIniciado = false;

    actualizarEstadisticas();
    actualizarBotonesNiveles();
    dibujarTubos();

    mostrarMensaje(
        "🐼 ¡Presiona COMENZAR AVENTURA para jugar!"
    );

    // =====================================
    // FIN DEL JUEGO DE COLORES
    // =====================================

});


