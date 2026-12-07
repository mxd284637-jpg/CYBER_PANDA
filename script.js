const panda = document.getElementById("panda-3d");
const pupilas = document.querySelectorAll(".pupila");

function moverOjos(x, y) {
    const rect = panda.getBoundingClientRect();

    const centroX = rect.left + rect.width / 2;
    const centroY = rect.top + rect.height / 2;

    const angulo = Math.atan2(
        y - centroY,
        x - centroX
    );

    const distancia = Math.min(
        5,
        Math.hypot(x - centroX, y - centroY) / 35
    );

    const movimientoX = Math.cos(angulo) * distancia;
    const movimientoY = Math.sin(angulo) * distancia;

    pupilas.forEach((pupila) => {
        pupila.style.transform =
            `translate(${movimientoX}px, ${movimientoY}px)`;
    });
}

// Seguimiento del mouse en computadoras
document.addEventListener("mousemove", (evento) => {
    moverOjos(evento.clientX, evento.clientY);
});

// Seguimiento del dedo en pantallas táctiles
document.addEventListener("touchmove", (evento) => {
    const toque = evento.touches[0];

    if (toque) {
        moverOjos(toque.clientX, toque.clientY);
    }
}, { passive: true });

// Iniciar el juego
const botonEmpezar = document.getElementById("boton-empezar");
const portada = document.querySelector(".portada");
const zonaJuego = document.getElementById("zona-juego");
const resultado = document.getElementById("resultado");
const volver = document.getElementById("volver");
const respuestas = document.querySelectorAll(".respuesta");

botonEmpezar.addEventListener("click", () => {
    portada.classList.add("oculto");
    zonaJuego.classList.remove("oculto");

    retroalimentacion.textContent = "";

    respuestas.forEach((boton) => {
        boton.disabled = false;
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// PREGUNTAS DEL JUEGO CYBER PANDA

const preguntas = [
    {
        caso: "⚠️ Recibes un mensaje que dice: «Tu cuenta será bloqueada hoy. Entra aquí para recuperarla».",
        pregunta: "¿Qué deberías hacer?",
        opciones: [
            "A. Pulsar el enlace inmediatamente.",
            "B. Verificar el mensaje mediante un canal oficial.",
            "C. Compartir mi contraseña para evitar el bloqueo."
        ],
        correcta: 1,
        explicacion: "Los mensajes urgentes pueden ser una trampa. Comprueba la información desde la aplicación o página oficial, sin utilizar el enlace recibido."
    },
    {
        caso: "📧 Recibes un correo de un supuesto banco que te pide tu contraseña.",
        pregunta: "¿Cómo debes actuar?",
        opciones: [
            "A. Enviar mi contraseña por correo.",
            "B. Responder con todos mis datos.",
            "C. No compartirla y contactar al banco por un canal oficial."
        ],
        correcta: 2,
        explicacion: "No compartas tus contraseñas por correo. Si tienes dudas, contacta con el banco utilizando sus canales oficiales."
    },
    {
        caso: "🔗 Encuentras un enlace extraño que promete un premio si ingresas tus datos personales.",
        pregunta: "¿Cuál es la opción más segura?",
        opciones: [
            "A. Evitar el enlace y verificar si la promoción es legítima.",
            "B. Ingresar mis datos para reclamar el premio.",
            "C. Compartir el enlace con todos mis contactos."
        ],
        correcta: 0,
        explicacion: "Las falsas promociones pueden utilizarse para robar información. No ingreses datos personales en páginas sospechosas."
    },
    {
        caso: "🔐 Quieres proteger tu cuenta de correo electrónico.",
        pregunta: "¿Qué medida mejora su seguridad?",
        opciones: [
            "A. Utilizar la misma contraseña para todas mis cuentas.",
            "B. Compartir mi contraseña con mis amigos.",
            "C. Utilizar una contraseña única y activar la verificación en dos pasos."
        ],
        correcta: 2,
        explicacion: "Una contraseña única y la verificación en dos pasos ayudan a proteger tu cuenta frente a accesos no autorizados."
    },
    {
        caso: "📱 Un desconocido te escribe por WhatsApp y solicita un código de verificación que llegó a tu celular.",
        pregunta: "¿Qué debes hacer?",
        opciones: [
            "A. Enviar el código para ayudarlo.",
            "B. No compartir el código y verificar la situación por un canal oficial.",
            "C. Enviarle una captura de pantalla del mensaje."
        ],
        correcta: 1,
        explicacion: "Los códigos de verificación son privados. Compartirlos podría permitir que otra persona acceda a tu cuenta."
    }
];

// ELEMENTOS DEL JUEGO

const numeroMision = document.getElementById("numero-mision");
const tituloPregunta = document.getElementById("titulo-pregunta");
const barraProgreso = document.getElementById("progreso");
const contadorPreguntas = document.getElementById("contador-preguntas");
const casoPregunta = document.getElementById("caso-pregunta");
const textoPregunta = document.getElementById("texto-pregunta");
const contenedorOpciones = document.getElementById("contenedor-opciones");
const retroalimentacion = document.getElementById("retroalimentacion");
const siguientePregunta = document.getElementById("siguiente-pregunta");
const pantallaFinal = document.getElementById("pantalla-final");
const puntuacionFinal = document.getElementById("puntuacion-final");
const mensajeFinal = document.getElementById("mensaje-final");
const reintentar = document.getElementById("reintentar");

// VARIABLES

let preguntaActual = 0;
let puntuacion = 0;
let respondida = false;

// INICIAR O REINICIAR EL JUEGO

function iniciarJuego() {
    preguntaActual = 0;
    puntuacion = 0;
    respondida = false;

    pantallaFinal.classList.add("oculto");
    siguientePregunta.classList.add("oculto");

    numeroMision.classList.remove("oculto");
    tituloPregunta.classList.remove("oculto");
    document.querySelector(".barra-progreso").classList.remove("oculto");
    contadorPreguntas.classList.remove("oculto");
    casoPregunta.classList.remove("oculto");
    textoPregunta.classList.remove("oculto");
    contenedorOpciones.classList.remove("oculto");
    retroalimentacion.classList.remove("oculto");

    document.getElementById("volver").classList.remove("oculto");

    mostrarPregunta();
}

// MOSTRAR LA PREGUNTA ACTUAL

function mostrarPregunta() {
    respondida = false;

    const pregunta = preguntas[preguntaActual];

    numeroMision.textContent =
        `MISIÓN ${preguntaActual + 1} DE ${preguntas.length}`;

    tituloPregunta.textContent =
        "¡Detecta el peligro!";

    contadorPreguntas.textContent =
        `Pregunta ${preguntaActual + 1} de ${preguntas.length}`;

    barraProgreso.style.width =
        `${(preguntaActual / preguntas.length) * 100}%`;

    casoPregunta.textContent = pregunta.caso;
    textoPregunta.textContent = pregunta.pregunta;

    retroalimentacion.textContent = "";
    contenedorOpciones.innerHTML = "";

    siguientePregunta.classList.add("oculto");

    pregunta.opciones.forEach((opcion, indice) => {
        const boton = document.createElement("button");

        boton.className = "respuesta";
        boton.textContent = opcion;

        boton.addEventListener("click", () => {
            comprobarRespuesta(indice);
        });

        contenedorOpciones.appendChild(boton);
    });
}

// COMPROBAR LA RESPUESTA

function comprobarRespuesta(indiceElegido) {
    if (respondida) return;

    respondida = true;

    const pregunta = preguntas[preguntaActual];
    const botones = contenedorOpciones.querySelectorAll("button");

    botones.forEach((boton) => {
        boton.disabled = true;
    });

    if (indiceElegido === pregunta.correcta) {
        puntuacion++;

        retroalimentacion.textContent =
            `✅ ¡Correcto! ${pregunta.explicacion}`;

        retroalimentacion.style.background = "#123c35";
    } else {
        retroalimentacion.textContent =
            `❌ Esa no es la opción más segura. ${pregunta.explicacion}`;

        retroalimentacion.style.background = "#422335";
    }

    mensajePanda.textContent =
        indiceElegido === pregunta.correcta
            ? "¡Muy bien! 🐼"
            : "¡Aprendamos de este error! 🐼";

    siguientePregunta.textContent =
        preguntaActual === preguntas.length - 1
            ? "VER RESULTADO 🏆"
            : "SIGUIENTE PREGUNTA ➜";

    siguientePregunta.classList.remove("oculto");
}

// AVANZAR A LA SIGUIENTE PREGUNTA

siguientePregunta.addEventListener("click", () => {
    if (!respondida) return;

    preguntaActual++;

    if (preguntaActual < preguntas.length) {
        mostrarPregunta();
    } else {
        mostrarResultado();
    }
});

// MOSTRAR EL RESULTADO FINAL

function mostrarResultado() {
    numeroMision.classList.add("oculto");
    tituloPregunta.classList.add("oculto");
    document.querySelector(".barra-progreso").classList.add("oculto");
    contadorPreguntas.classList.add("oculto");
    casoPregunta.classList.add("oculto");
    textoPregunta.classList.add("oculto");
    contenedorOpciones.classList.add("oculto");
    retroalimentacion.classList.add("oculto");
    siguientePregunta.classList.add("oculto");

    pantallaFinal.classList.remove("oculto");

    document.getElementById("volver").classList.add("oculto");

    barraProgreso.style.width = "100%";

    puntuacionFinal.textContent =
        `${puntuacion} de ${preguntas.length} puntos`;

    if (puntuacion === 5) {
        mensajeFinal.textContent =
            "🏆 ¡Excelente! Has reconocido todas las situaciones de riesgo. Sigue protegiendo tu información.";
    } else if (puntuacion >= 3) {
        mensajeFinal.textContent =
            "👏 ¡Buen trabajo! Has aprendido medidas importantes. Repasa las preguntas para seguir mejorando.";
    } else {
        mensajeFinal.textContent =
            "🐼 ¡No te rindas! Revisa las explicaciones y vuelve a jugar para aprender a reconocer el phishing.";
    }

    mensajePanda.textContent =
        "¡Misión terminada! Gracias por aprender conmigo. 🐼";
}

// VOLVER A JUGAR

reintentar.addEventListener("click", () => {
    iniciarJuego();
});

// REGRESAR A LA PORTADA

volver.addEventListener("click", () => {
    zonaJuego.classList.add("oculto");
    portada.classList.remove("oculto");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// CONECTAR EL BOTÓN DE INICIO CON EL JUEGO

botonEmpezar.addEventListener("click", () => {
    iniciarJuego();
});

// Elementos del panda
const mensajePanda = document.getElementById("mensaje-panda");

// El panda saluda al entrar
window.addEventListener("load", () => {
    mensajePanda.textContent =
        "¡Hola! Soy Cyber Panda. 🐼 ¡Vamos a aprender juntos!";

    panda.classList.add("saludando");

    setTimeout(() => {
        panda.classList.remove("saludando");
    }, 800);
});

// El panda parpadea cada cierto tiempo
function parpadearPanda() {
    panda.classList.add("parpadeando");

    setTimeout(() => {
        panda.classList.remove("parpadeando");
    }, 200);
}

setInterval(parpadearPanda, 3500);

// Sonríe y saluda con el mouse
panda.addEventListener("mouseenter", () => {
    panda.classList.add("sonriendo");

    mensajePanda.textContent =
        "¡Qué alegría verte! 😊";
});

panda.addEventListener("mouseleave", () => {
    panda.classList.remove("sonriendo");

    mensajePanda.textContent =
        "¡Mueve el mouse y observa mis ojos! 👀";
});

// Mensaje al comenzar el juego
botonEmpezar.addEventListener("click", () => {
    mensajePanda.textContent =
        "¡Tu misión comienza ahora! 🔐";
});

 // BOTÓN PARA ABRIR ICE PANDA

const botonVolverJuego =
    document.getElementById("volver-al-juego");

botonVolverJuego.addEventListener("click", () => {

    window.location.href = "cave-panda.html";

});

// ========================================
// PASO 9: INTERACCIONES DE LA BIBLIOTECA
// ========================================

const buscadorConsejos =
    document.getElementById("buscador-consejos");

const tarjetasConsejos =
    document.querySelectorAll(".tarjeta-consejo");

const mensajeSinResultados =
    document.getElementById("sin-resultados");

const contadorConsejos =
    document.getElementById("contador-consejos");

const mensajeBiblioteca =
    document.getElementById("mensaje-biblioteca");


// BUSCADOR DE CONSEJOS

buscadorConsejos.addEventListener("input", function () {

    const busqueda = this.value
        .trim()
        .toLocaleLowerCase("es");

    let encontrados = 0;

    tarjetasConsejos.forEach(function (tarjeta) {

        const contenido =
            tarjeta.innerText.toLocaleLowerCase("es");

        const palabras =
            (tarjeta.dataset.palabras || "")
                .toLocaleLowerCase("es");

        const coincide =
            contenido.includes(busqueda) ||
            palabras.includes(busqueda);

        tarjeta.classList.toggle("oculto", !coincide);

        if (coincide) {
            encontrados++;
        }
    });

    mensajeSinResultados.classList.toggle(
        "oculto",
        encontrados !== 0
    );

    contadorConsejos.textContent =
        "Consejos encontrados: " + encontrados;

    if (busqueda !== "") {

        mensajeBiblioteca.textContent =
            encontrados > 0
                ? "¡Bien hecho! Panda encontró consejos para ti. 🐼"
                : "¡No te rindas! Prueba con otra palabra. 🐼";

    } else {

        mensajeBiblioteca.textContent =
            "¡Cada pequeño cuidado te ayuda a navegar más seguro!";
    }
});


// BOTONES PARA MOSTRAR Y OCULTAR RECOMENDACIONES

document.querySelectorAll(".boton-consejo")
    .forEach(function (boton) {

        boton.addEventListener("click", function () {

            const tarjeta =
                this.closest(".tarjeta-consejo");

            const detalle =
                tarjeta.querySelector(".detalle-consejo");

            const estaAbierto =
                !detalle.classList.contains("oculto");

            detalle.classList.toggle("oculto", estaAbierto);

            this.textContent = estaAbierto
                ? "Ver recomendación +"
                : "Ocultar recomendación −";

            this.setAttribute(
                "aria-expanded",
                String(!estaAbierto)
            );

            mensajeBiblioteca.textContent = estaAbierto
                ? "¡Explora otro consejo para seguir aprendiendo! 🐼"
                : "¡Excelente! Estás aprendiendo a protegerte en internet. 🐼";
        });
    });
    // =================================
// PASO 11: FUNCIONAMIENTO DEL MENÚ
// =================================

const botonMenu = document.getElementById("boton-menu");
const enlacesMenu = document.getElementById("enlaces-menu");

botonMenu.addEventListener("click", function () {

    const abierto = enlacesMenu.classList.toggle("menu-abierto");

    botonMenu.setAttribute("aria-expanded", String(abierto));

    botonMenu.setAttribute(
        "aria-label",
        abierto ? "Cerrar menú" : "Abrir menú"
    );

    botonMenu.textContent = abierto ? "✕" : "☰";
});

enlacesMenu.querySelectorAll("a").forEach(function (enlace) {

    enlace.addEventListener("click", function () {

        enlacesMenu.classList.remove("menu-abierto");

        botonMenu.setAttribute("aria-expanded", "false");
        botonMenu.setAttribute("aria-label", "Abrir menú");

        botonMenu.textContent = "☰";
    });

});
// CORREGIR EL BOTÓN INICIO DEL MENÚ

const enlaceInicioMenu = document.querySelector(
    '.enlaces-menu a[href="#inicio"]'
);

enlaceInicioMenu.addEventListener("click", function (evento) {
    evento.preventDefault();

    // Ocultar el juego
    zonaJuego.classList.add("oculto");

    // Ocultar también Ball Sort
document.getElementById("aventura-panda").classList.add("oculto");

    // Mostrar nuevamente al panda virtual
    portada.classList.remove("oculto");

    // Regresar al inicio de la página
    history.replaceState(null, "", "#inicio");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
// REGRESAR DESDE BALL SORT AL PANDA VIRTUAL

const botonRegresarPanda = document.getElementById("boton-regresar-panda");
const aventuraPanda = document.getElementById("aventura-panda");

botonRegresarPanda.addEventListener("click", function () {

    // Ocultar Ball Sort
    aventuraPanda.classList.add("oculto");

    // Mostrar al panda virtual
    portada.classList.remove("oculto");

    // Regresar arriba
    history.replaceState(null, "", "#inicio");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
// CORREGIR EL BOTÓN JUGAR DEL MENÚ

const enlaceJugarMenu = document.querySelector(
    '.enlaces-menu a[href="#zona-juego"]'
);

enlaceJugarMenu.addEventListener("click", function (evento) {
    evento.preventDefault();

    // Ocultar la portada y mostrar el juego
    portada.classList.add("oculto");
    zonaJuego.classList.remove("oculto");

    // Mostrar el juego en pantalla
    setTimeout(function () {
        zonaJuego.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }, 100);
});
// =================================
// SELECCIÓN DE JUGADORES ICE PANDA
// =================================

const botonUnJugador = document.getElementById("un-jugador");
const botonDosJugadores = document.getElementById("dos-jugadores");

const seleccionJugadores = document.getElementById("seleccion-jugadores");
const zonaIcePanda = document.getElementById("zona-ice-panda");

botonUnJugador.addEventListener("click", () => {
    iniciarIcePanda(1);
});

botonDosJugadores.addEventListener("click", () => {
    iniciarIcePanda(2);
});

function iniciarIcePanda(cantidad) {

    seleccionJugadores.classList.add("oculto");
    zonaIcePanda.classList.remove("oculto");

    zonaIcePanda.innerHTML = `
        <h3>🍦 ICE PANDA</h3>
        <p>Jugadores participantes: ${cantidad}</p>
        <p>¡Prepárate para comenzar la aventura!</p>
    `;

}