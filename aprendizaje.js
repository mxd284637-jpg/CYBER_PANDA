// ============================================
// CYBER PANDA - APRENDIZAJE Y LABORATORIO
// ============================================

document.addEventListener("DOMContentLoaded", () => {

    const aventura = document.getElementById("aventura-panda");
    const aprende = document.getElementById("aprende-ciber");
    const laboratorio = document.getElementById("laboratorio");
    const cuestionario = document.getElementById("zona-juego");

    const botonLaboratorio = document.getElementById("ir-laboratorio");
    const botonCuestionario = document.getElementById("ir-cuestionario");
    const botonSiguiente = document.getElementById("siguiente-caso");

    const remitente = document.getElementById("remitente-caso");
    const contenido = document.getElementById("contenido-caso");
    const enlace = document.getElementById("enlace-caso");
    const titulo = document.getElementById("titulo-caso");

    const contador = document.getElementById("contador-laboratorio");
    const puntosTexto = document.getElementById("puntos-laboratorio");
    const explicacion = document.getElementById("explicacion-laboratorio");

    const resultado = document.getElementById("resultado-laboratorio");
    const resumen = document.getElementById("resumen-laboratorio");

    if (!aprende || !laboratorio) return;

    // ========================================
    // ABRIR LA SECCIÓN DE APRENDIZAJE
    // ========================================

    window.mostrarAprendizaje = function () {

        if (aventura) aventura.classList.add("oculto");

        if (cuestionario) cuestionario.classList.add("oculto");

        laboratorio.classList.add("oculto");
        aprende.classList.remove("oculto");

        aprende.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    };

    // ========================================
    // CASOS SIMULADOS DE PHISHING
    // ========================================

    const casos = [

        {
            titulo: "Mensaje de una supuesta entidad bancaria",
            remitente: "Remitente: seguridad-banco-ejemplo@correo-falso.test",
            contenido:
                "URGENTE: Tu cuenta será bloqueada hoy. Ingresa inmediatamente para verificar tu contraseña.",
            enlace: "Enlace mostrado: banco-verificacion-ejemplo.test",
            respuesta: "sospechoso",
            explicacion:
                "¡Correcto! Es sospechoso. Utiliza la urgencia y amenaza con bloquear la cuenta para presionarte. Nunca ingreses tus claves desde enlaces recibidos en mensajes."
        },

        {
            titulo: "Aviso de una clase programada",
            remitente: "Remitente: Plataforma educativa que ya utilizas",
            contenido:
                "Se informa que la clase de mañana comenzará a las 8:00 a. m. Puedes revisar el horario ingresando directamente a la plataforma institucional.",
            enlace: "No incluye enlaces ni solicita contraseñas.",
            respuesta: "seguro",
            explicacion:
                "¡Bien! Este mensaje no presenta señales evidentes de phishing: no solicita datos personales, no amenaza ni presiona para abrir enlaces. Aun así, verifica el aviso desde la plataforma oficial."
        },

        {
            titulo: "Notificación de un premio inesperado",
            remitente: "Remitente: premios-gratis@correo-falso.test",
            contenido:
                "¡FELICIDADES! Has ganado un teléfono. Para recibirlo, registra tus datos personales y bancarios inmediatamente.",
            enlace: "Enlace mostrado: reclamar-premio-ejemplo.test",
            respuesta: "sospechoso",
            explicacion:
                "¡Correcto! Es sospechoso. Los premios inesperados que solicitan datos personales o bancarios pueden ser una forma de estafa."
        },

        {
            titulo: "Mensaje con enlace desconocido",
            remitente: "Remitente: soporte@cuenta-desconocida.test",
            contenido:
                "Detectamos un problema en tu cuenta. Haz clic en el siguiente enlace para evitar perder el acceso.",
            enlace: "Enlace mostrado: acceso-seguro-ejemplo.test",
            respuesta: "sospechoso",
            explicacion:
                "¡Muy bien! Es sospechoso. El remitente es desconocido y el mensaje intenta generar preocupación para que abras un enlace."
        },

        {
            titulo: "Solicitud de código de verificación",
            remitente: "Remitente: Persona desconocida por mensajería",
            contenido:
                "Hola, necesito que me envíes el código de seis dígitos que acabas de recibir. Es para confirmar tu identidad.",
            enlace: "No incluye enlaces.",
            respuesta: "sospechoso",
            explicacion:
                "¡Excelente! Nunca compartas códigos de verificación. Pueden permitir que otra persona acceda a tus cuentas."
        }

    ];

    let numeroCaso = 0;
    let puntos = 0;
    let respondido = false;

    // ========================================
    // MOSTRAR UN CASO
    // ========================================

    function mostrarCaso() {

        const caso = casos[numeroCaso];

        titulo.textContent = caso.titulo;
        remitente.textContent = caso.remitente;
        contenido.textContent = caso.contenido;
        enlace.textContent = caso.enlace;

        contador.textContent =
            "Caso " + (numeroCaso + 1) + " de " + casos.length;

        puntosTexto.textContent = "Puntos: " + puntos;

        explicacion.textContent = "";

        botonSiguiente.classList.add("oculto");

        document.querySelectorAll(".respuesta-lab").forEach(boton => {
            boton.disabled = false;
            boton.style.opacity = "1";
        });

        respondido = false;
    }

    // ========================================
    // RESPONDER UN CASO
    // ========================================

    document.querySelectorAll(".respuesta-lab").forEach(boton => {

        boton.addEventListener("click", () => {

            if (respondido) return;

            respondido = true;

            const respuestaUsuario = boton.dataset.respuesta;
            const caso = casos[numeroCaso];

            if (respuestaUsuario === caso.respuesta) {

                puntos += 20;

                explicacion.textContent =
                    "✅ ¡Respuesta correcta! " + caso.explicacion;

            } else {

                explicacion.textContent =
                    "❌ No es la respuesta correcta. " + caso.explicacion;
            }

            puntosTexto.textContent = "Puntos: " + puntos;

            document.querySelectorAll(".respuesta-lab").forEach(b => {
                b.disabled = true;
                b.style.opacity = "0.55";
            });

            botonSiguiente.classList.remove("oculto");
        });

    });

    // ========================================
    // SIGUIENTE CASO
    // ========================================

    botonSiguiente.addEventListener("click", () => {

        numeroCaso++;

        if (numeroCaso < casos.length) {

            mostrarCaso();

        } else {

            document.querySelector(".caso-laboratorio")
                .classList.add("oculto");

            resultado.classList.remove("oculto");

            resumen.textContent =
                "Obtuviste " + puntos +
                " puntos de un máximo de 100 en el laboratorio.";
        }

    });

    // ========================================
    // ABRIR LABORATORIO
    // ========================================

    botonLaboratorio.addEventListener("click", () => {

        aprende.classList.add("oculto");
        laboratorio.classList.remove("oculto");

        numeroCaso = 0;
        puntos = 0;

        resultado.classList.add("oculto");

        document.querySelector(".caso-laboratorio")
            .classList.remove("oculto");

        mostrarCaso();

        laboratorio.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

    // ========================================
    // ABRIR CUESTIONARIO EXISTENTE
    // ========================================

    botonCuestionario.addEventListener("click", () => {

        laboratorio.classList.add("oculto");

        if (cuestionario) {

            cuestionario.classList.remove("oculto");

            cuestionario.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

        if (typeof window.iniciarJuego === "function") {
            window.iniciarJuego();
        } else {
            console.error(
                "No se encontró iniciarJuego() en script.js. Revisa el nombre de la función del cuestionario."
            );
        }

    });

});