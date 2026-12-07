/* ==========================================
   CYBER PANDA
   SIMULADOR INTERACTIVO DE CIBERATAQUES
   Versión educativa ficticia
========================================== */

// ==========================================
// ELEMENTOS HTML
// ==========================================

const pantallaInicio = document.getElementById("pantalla-inicio");
// CORREO DE LA MISIÓN 1
const correoMision = document.getElementById("correo-mision");
// LABORATORIO DE ARCHIVOS - MISIÓN 2
const laboratorioArchivos = document.getElementById("laboratorio-archivos");

const botonesArchivo = document.querySelectorAll(".btn-archivo");

const resultadoArchivo = document.getElementById("resultado-archivo");

const progresoArchivos = document.getElementById("progreso-archivos");

const cuarentenaArchivos = document.getElementById("cuarentena-archivos");

const btnCuarentena = document.getElementById("btn-cuarentena");

let archivosAnalizados = new Set();
let archivoPeligrosoDetectado = false;

// ==========================================
// INFORMACIÓN DE LOS ARCHIVOS DEL LABORATORIO
// ==========================================

const informacionArchivos = {

    documento: {
        nombre: "documento.pdf",
        peligroso: false,
        explicacion: "ARCHIVO SEGURO. No se encontraron amenazas en este documento."
    },

    actualizacion: {
        nombre: "actualizacion.exe",
        peligroso: true,
        explicacion: "¡AMENAZA DETECTADA! Este programa contiene un malware ficticio que puede dañar el sistema."
    },

    imagen: {
        nombre: "vacaciones.jpg",
        peligroso: false,
        explicacion: "ARCHIVO SEGURO. La imagen no presenta señales de infección."
    }

};

let archivoSeleccionado = null;

// ==========================================
// ESCÁNER DE ARCHIVOS - NIVEL 2
// ==========================================

botonesArchivo.forEach(boton => {

    boton.addEventListener("click", function() {

        const tipoArchivo = this.dataset.archivo;
        const datos = informacionArchivos[tipoArchivo];

        archivoSeleccionado = tipoArchivo;
        archivoPeligrosoDetectado = datos.peligroso;

        // REGISTRAR EL ANÁLISIS
        archivosAnalizados.add(tipoArchivo);

        progresoArchivos.textContent =
            archivosAnalizados.size + " / 3";

        // MOSTRAR RESULTADO DEL ESCÁNER
        if (datos.peligroso) {

            resultadoArchivo.className = "resultado-archivo peligroso";

            resultadoArchivo.innerHTML = `
                <h3>🚨 ¡AMENAZA DETECTADA!</h3>
                <p>${datos.nombre}</p>
                <p>${datos.explicacion}</p>
            `;

        } else {

            resultadoArchivo.className = "resultado-archivo seguro";

            resultadoArchivo.innerHTML = `
                <h3>✅ ARCHIVO SEGURO</h3>
                <p>${datos.nombre}</p>
                <p>${datos.explicacion}</p>
            `;

        }

        // DESBLOQUEAR CUARENTENA AL ANALIZAR LOS 3 ARCHIVOS
        if (archivosAnalizados.size === 3) {

            cuarentenaArchivos.hidden = false;

            resultadoArchivo.innerHTML += `
                <p>🔓 Análisis completado. Ahora identifica y aísla el archivo infectado.</p>
            `;

       }

    });

});
// ==========================================
// SISTEMA DE CUARENTENA - NIVEL 2
// ==========================================

btnCuarentena.addEventListener("click", function() {

    if (archivoSeleccionado === null) {

        resultadoArchivo.innerHTML = `
            <h3>⚠️ SELECCIONA UN ARCHIVO</h3>
            <p>Primero analiza los archivos.</p>
        `;

        return;
    }

    const datos = informacionArchivos[archivoSeleccionado];

    if (datos.peligroso) {

        resultadoArchivo.className = "resultado-archivo seguro";

        resultadoArchivo.innerHTML = `
            <h3>🛡️ ¡MISIÓN COMPLETADA!</h3>
            <p>Has aislado correctamente el archivo infectado.</p>
            <p>🐼 ¡Excelente trabajo, detective!</p>
        `;

        cuarentenaArchivos.innerHTML = `
            <h3>🔒 ARCHIVO EN CUARENTENA</h3>
            <p>${datos.nombre} ha sido aislado.</p>
        `;

        // REGISTRAR MISIÓN COMPLETADA
        historial.push({
            incidente: "LABORATORIO DE ARCHIVOS",
            decision: "Aislar archivo infectado",
            resultado: "Malware detectado y puesto en cuarentena.",
            correcta: true
        });
        // SUMAR PUNTOS POR COMPLETAR EL LABORATORIO
puntuacion += 200;

actualizarEstadisticas();

agregarEvento("LABORATORIO COMPLETADO: MALWARE AISLADO");

// BOTÓN PARA PASAR AL NIVEL 3
const botonSiguiente = document.createElement("button");

botonSiguiente.textContent = "🚀 CONTINUAR AL NIVEL 3";

botonSiguiente.addEventListener("click", function() {

    rondaActual++;

    mostrarIncidente();

});

cuarentenaArchivos.appendChild(botonSiguiente);

    } else {

        resultadoArchivo.className = "resultado-archivo peligroso";

        resultadoArchivo.innerHTML = `
            <h3>❌ ¡ARCHIVO EQUIVOCADO!</h3>
            <p>${datos.nombre} no contiene malware.</p>
            <p>Analiza los archivos nuevamente y selecciona el peligroso.</p>
        `;

    }

});

// PANEL DE OPCIONES DE DEFENSA
const opcionesDefensa = document.getElementById("opciones-defensa");

// =================================
// INVESTIGACIÓN DEL CORREO
// =================================

const botonesPista = document.querySelectorAll(".btn-pista");
const resultadoPista = document.getElementById("resultado-pista");
const progresoPistas = document.getElementById("progreso-pistas");

let pistasDescubiertas = new Set();

const pistas = {

    remitente: {
        pregunta: "¿Qué debes sospechar de esta dirección de correo?",
        opciones: [
            "A. Es una dirección oficial porque dice seguridad.",
            "B. Podría ser falsa porque utiliza un dominio desconocido.",
            "C. Es segura porque tiene el símbolo @."
        ],
        correcta: 1,
        explicacion: "¡Correcto! El dominio es desconocido y podría estar suplantando a una empresa."
    },

    asunto: {
        pregunta: "¿Qué intenta conseguir el mensaje con esta amenaza?",
        opciones: [
            "A. Que actúes rápidamente por miedo.",
            "B. Informarte de una actualización normal.",
            "C. Felicitarte por proteger tu cuenta."
        ],
        correcta: 0,
        explicacion: "¡Correcto! Los atacantes utilizan el miedo y la urgencia para engañarte."
    },

    enlace: {
        pregunta: "¿Qué debes hacer con este enlace sospechoso?",
        opciones: [
            "A. Abrirlo para comprobar si funciona.",
            "B. Escribir tu contraseña para verificarlo.",
            "C. No abrirlo y entrar desde la página oficial."
        ],
        correcta: 2,
        explicacion: "¡Correcto! Nunca debes introducir tus contraseñas en enlaces sospechosos."
    }

};
botonesPista.forEach(boton => {

    boton.addEventListener("click", function() {

        const pista = this.dataset.pista;
        const datos = pistas[pista];
        resultadoPista.classList.remove("error");
        const botonPista = this;

        // Evitar investigar una pista ya completada
        if (pistasDescubiertas.has(pista)) return;

        resultadoPista.className = "resultado-pista";

        // MOSTRAR PREGUNTA Y RESPUESTAS
        resultadoPista.innerHTML = `
            <h3>🔎 ${datos.pregunta}</h3>

            <div class="respuestas-pista">
                ${datos.opciones.map((opcion, indice) => `
                    <button class="respuesta-pista" data-respuesta="${indice}">
                        ${opcion}
                    </button>
                `).join("")}
            </div>
        `;

        // COMPROBAR RESPUESTAS
        resultadoPista.querySelectorAll(".respuesta-pista").forEach(respuesta => {

            respuesta.addEventListener("click", function() {

                const seleccion = Number(this.dataset.respuesta);

                if (seleccion === datos.correcta) {

                    // RESPUESTA CORRECTA
                    pistasDescubiertas.add(pista);

                    botonPista.disabled = true;
                    botonPista.classList.add("pista-investigada");

                    progresoPistas.textContent =
                        "PISTAS DESCUBIERTAS: " +
                        pistasDescubiertas.size + " / 3";

                    resultadoPista.innerHTML = `
                        <strong>✅ ¡RESPUESTA CORRECTA!</strong>
                        <p>${datos.explicacion}</p>
                        <p>🐼 ¡Buen trabajo, detective!</p>
                    `;

                    // COMPLETAR INVESTIGACIÓN
                    if (pistasDescubiertas.size === 3) {

                        opcionesDefensa.hidden = false;

                        resultadoPista.innerHTML += `
                            <h3>🏆 ¡MISIÓN DE INVESTIGACIÓN COMPLETADA!</h3>
                            <p>Has descubierto las tres señales de phishing.</p>
                            <p>¡Ahora puedes defender tu computadora!</p>
                        `;

                        progresoPistas.textContent =
                            "🏆 INVESTIGACIÓN COMPLETADA: 3 / 3";
                    }

                } else {

                    // RESPUESTA INCORRECTA
                    resultadoPista.classList.add("error");
document.body.classList.add("ataque-activo");
                    resultadoPista.innerHTML = `
                        <strong>❌ ¡RESPUESTA INCORRECTA!</strong>
                        <p>🐼 ¡Cuidado, detective! Esa no es la respuesta correcta.</p>
                        <p>Observa nuevamente el correo y vuelve a intentarlo.</p>
                    `;
                    setTimeout(() => {
    document.body.classList.remove("ataque-activo");
}, 900);

                }

            });

        });

    });

});

// ANUNCIO DE EMERGENCIA
const anuncioEmergencia = document.getElementById("anuncio-emergencia");
const mensajeEmergencia = document.getElementById("mensaje-emergencia");
const btnCerrarEmergencia = document.getElementById("btn-cerrar-emergencia");

// CERRAR ANUNCIO DE EMERGENCIA
btnCerrarEmergencia.addEventListener("click", function () {
    anuncioEmergencia.hidden = true;
});

const panelSimulacion = document.getElementById("panel-simulacion");
const pantallaFinal = document.getElementById("pantalla-final");

const btnIniciar = document.getElementById("btn-iniciar");
const btnReiniciar = document.getElementById("btn-reiniciar");

const integridadTexto = document.getElementById("integridad");
const datosTexto = document.getElementById("datos-protegidos");
const amenazasTexto = document.getElementById("amenazas");
const puntuacionTexto = document.getElementById("puntuacion");

const estadoAtaque = document.getElementById("estado-ataque");
const alertaAtaque = document.getElementById("alerta-ataque");

const registroEventos = document.getElementById("registro-eventos");

const tituloDecision = document.getElementById("titulo-decision");
const descripcionDecision = document.getElementById("descripcion-decision");

const mensajeFinal = document.getElementById("mensaje-final");
const resultadoFinal = document.getElementById("resultado-final");

// ==========================================
// ESTADOS DE LOS ARCHIVOS FICTICIOS
// ==========================================

const archivos = {
    documentos: document.getElementById("estado-documentos"),
    fotos: document.getElementById("estado-fotos"),
    claves: document.getElementById("estado-claves"),
    banco: document.getElementById("estado-banco")
};

// ==========================================
// VARIABLES DEL SIMULADOR
// ==========================================

let partidaActiva = false;
let rondaActual = 0;

let integridad = 100;
let datosProtegidos = 100;
let amenazas = 0;
let puntuacion = 0;

let historial = [];

// ==========================================
// HISTORIA DE CIBERATAQUES
// ==========================================

const incidentes = [

    {
    nombre: "MISIÓN: DETECTIVE DE PHISHING",
    tipo: "ANÁLISIS DE CORREO ELECTRÓNICO",
    icono: "🎣",

    descripcion:
        "Has recibido un correo sospechoso. Tu misión es investigar el remitente, el asunto y el mensaje para descubrir si se trata de un intento de phishing.",

    alerta:
        "MISIÓN 1: analiza el siguiente correo antes de tomar una decisión.",

    opciones: [
        {
            texto: "🔍 Revisar el remitente y detectar irregularidades",
            efecto: "positivo",
            integridad: 0,
            datos: 0,
            puntos: 150,
            explicacion:
                "¡Excelente detective! Revisar el remitente permite descubrir direcciones falsas y posibles intentos de suplantación."
        },

        {
            texto: "🔗 Abrir el enlace para comprobar si funciona",
            efecto: "negativo",
            integridad: -15,
            datos: -25,
            puntos: 0,
            explicacion:
                "¡Cuidado! Abrir enlaces sospechosos puede llevarte a páginas fraudulentas que intentan robar tus datos."
        },

        {
            texto: "🚫 Reportar el correo como phishing",
            efecto: "positivo",
            integridad: 0,
            datos: 0,
            puntos: 100,
            explicacion:
                "¡Buena decisión! Reportar el correo ayuda a prevenir que otros usuarios caigan en el engaño."
        }
    ]
},

    {
        nombre: "INFECCIÓN POR MALWARE",
        tipo: "SOFTWARE MALICIOSO",
        icono: "🦠",

        descripcion:
            "El sistema muestra una alerta de un programa desconocido. Se detecta actividad sospechosa en los archivos de prueba.",

        alerta:
            "ALERTA CRÍTICA: posible infección de malware.",

        opciones: [

            {
                texto: "🛡️ Ejecutar un análisis antivirus",
                efecto: "positivo",
                integridad: 0,
                datos: 0,
                puntos: 100,
                explicacion:
                    "¡Correcto! El análisis detectó la amenaza ficticia y permitió aislarla."
            },

            {
                texto: "📂 Abrir el programa desconocido",
                efecto: "negativo",
                integridad: -25,
                datos: -20,
                puntos: 0,
                explicacion:
                    "El programa ficticio simuló una infección y afectó la seguridad del equipo."
            },

            {
                texto: "🌐 Desconectar el equipo de la red",
                efecto: "positivo",
                integridad: 0,
                datos: 0,
                puntos: 90,
                explicacion:
                    "¡Buena respuesta! Aislar el equipo ayuda a contener una posible infección."
            }
        ]
    },

    
{
    nombre: "DESAFÍO FINAL: DEFENSA TOTAL",
    tipo: "RANSOMWARE, ROBO DE CONTRASEÑAS E INTRUSIÓN",
    icono: "🛡️",

    descripcion:
        "¡Agente Panda, llegó el desafío final! Un dispositivo desconocido entró en la red, varios archivos fueron cifrados y existe una alerta de posible robo de contraseñas. Debes tomar la decisión correcta para proteger el sistema.",

    alerta:
        "🚨 ALERTA MÁXIMA: múltiples amenazas detectadas. ¡Protege la computadora!",

    opciones: [

        {
            texto: "🛡️ Aislar el equipo, bloquear el acceso sospechoso y recuperar una copia segura",
            efecto: "positivo",
            integridad: 0,
            datos: 0,
            puntos: 300,
            explicacion:
                "¡Excelente, agente Panda! Aislaste el equipo, contuviste la intrusión y recuperaste los archivos desde una copia segura. Después podrás cambiar las contraseñas y activar MFA."
        },

        {
            texto: "💰 Pagar el rescate y mantener la computadora conectada",
            efecto: "negativo",
            integridad: -30,
            datos: -35,
            puntos: 0,
            explicacion:
                "¡Cuidado! Pagar no garantiza recuperar los archivos. Mantener el equipo conectado también puede permitir que el ataque continúe."
        },

        {
            texto: "🔑 Cambiar solamente la contraseña y continuar usando el equipo",
            efecto: "negativo",
            integridad: -15,
            datos: -20,
            puntos: 0,
            explicacion:
                "Cambiar la contraseña ayuda, pero no detiene el ransomware ni bloquea por sí solo la intrusión en la red."
        }

    ]
},

    {
        nombre: "ATAQUE DE RANSOMWARE",
        tipo: "SECUESTRO DE INFORMACIÓN",
        icono: "🔴",

        descripcion:
            "Una pantalla ficticia informa que varios documentos fueron cifrados. Aparece una amenaza de exigir un pago para recuperarlos.",

        alerta:
            "ALERTA MÁXIMA: simulación de ransomware detectada.",

        opciones: [

            {
                texto: "💾 Aislar el equipo y recuperar una copia de seguridad",
                efecto: "positivo",
                integridad: 0,
                datos: 0,
                puntos: 150,
                explicacion:
                    "¡Excelente! Aislaste el equipo y recuperaste los archivos desde una copia de seguridad limpia."
            },

            {
                texto: "💰 Pagar el rescate inmediatamente",
                efecto: "negativo",
                integridad: -20,
                datos: -20,
                puntos: 0,
                explicacion:
                    "Pagar no garantiza recuperar los archivos. La mejor respuesta es contener el incidente y recuperar respaldos seguros."
            },

            {
                texto: "🔌 Desconectar el equipo de la red",
                efecto: "positivo",
                integridad: 0,
                datos: 0,
                puntos: 100,
                explicacion:
                    "¡Buena respuesta! Desconectar el equipo ayuda a evitar que el ataque se propague."
            }

        ]
    },
{
    
    nombre: "INTRUSIÓN A LA RED",
    tipo: "ACCESO NO AUTORIZADO A LA RED",
    icono: "🖥️",
        descripcion:
        "Se detectó un dispositivo desconocido conectado a la red. Debes proteger la información antes de que alguien pueda acceder a ella.",

    alerta:
        "ALERTA CRÍTICA: dispositivo desconocido detectado en la red.",

            opciones: [

        {
            texto: "🔒 Bloquear el dispositivo desconocido",
            efecto: "positivo",
            integridad: 0,
            datos: 0,
            puntos: 150,
            explicacion:
                "¡Excelente! Bloqueaste el dispositivo desconocido y protegiste la red."
        },

        {
            texto: "⚠️ Ignorar la alerta",
            efecto: "negativo",
            integridad: -20,
            datos: -25,
            puntos: 0,
            explicacion:
                "El dispositivo desconocido pudo acceder a la red. La seguridad está comprometida."
        },

        {
            texto: "📡 Desactivar temporalmente la conexión de red",
            efecto: "positivo",
            integridad: 0,
            datos: 0,
            puntos: 100,
            explicacion:
                "¡Buena decisión! Limitaste la conexión sospechosa mientras se investiga."
        }

    ]
    },
    {
        //nivel 5
                nombre: "ATAQUE DE INGENIERÍA SOCIAL",
        tipo: "ENGAÑO Y ROBO DE INFORMACIÓN",
        icono: "🎭",
                descripcion:
            "Una persona se hace pasar por un técnico de soporte y te pide tus contraseñas y datos privados. Debes descubrir el engaño.",

        alerta:
            "ALERTA MÁXIMA: intento de engaño para obtener información confidencial.",

                    opciones: [

            {
                texto: "🛡️ Verificar la identidad del técnico y reportar el engaño",
                efecto: "positivo",
                integridad: 0,
                datos: 0,
                puntos: 150,
                explicacion:
                    "¡Excelente! Verificaste la identidad y evitaste entregar información confidencial."
            },

            {
                texto: "🔑 Compartir tu contraseña para recibir ayuda",
                efecto: "negativo",
                integridad: -25,
                datos: -30,
                puntos: 0,
                explicacion:
                    "¡Cuidado! Nunca debes compartir tus contraseñas. Podrían utilizar tus datos para acceder a tus cuentas."
            },

            {
                texto: "🚫 Ignorar el mensaje y bloquear al contacto",
                efecto: "positivo",
                integridad: 0,
                datos: 0,
                puntos: 100,
                explicacion:
                    "¡Buena decisión! Evitaste el contacto sospechoso y protegiste tu información."
            }

        ]
        

    }

];

// ==========================================
// INICIAR SIMULACIÓN
// ==========================================

// MOSTRAR LAS INSTRUCCIONES
const pantallaInstrucciones = document.getElementById("pantalla-instrucciones");

btnIniciar.addEventListener("click", () => {

    pantallaInicio.hidden = true;
    pantallaInstrucciones.hidden = false;

    pantallaInstrucciones.style.display = "block";

    console.log("INTRODUCCIÓN MOSTRADA");

});
// COMENZAR LA SIMULACIÓN
const btnComenzar = document.getElementById("btn-comenzar");

console.log("Pantalla de instrucciones:", pantallaInstrucciones);
console.log("Botón comenzar:", btnComenzar);

btnComenzar.addEventListener("click", iniciarSimulacion);

btnReiniciar.addEventListener("click", iniciarSimulacion);


// REGRESAR A LA PÁGINA PRINCIPAL DE CYBER PANDA
const btnVolverCyber = document.getElementById("btn-volver-cyber");

if (btnVolverCyber) {
    btnVolverCyber.addEventListener("click", function () {
        window.location.href = "cyber-panda.html";
    });
}
// CONTINUAR DEL ANUNCIO AL NIVEL 3
const btnContinuarNivel3 = document.getElementById("btn-continuar-nivel-3");

if (btnContinuarNivel3) {
    btnContinuarNivel3.addEventListener("click", function () {

        document.getElementById("anuncio-nivel-2").hidden = true;

        panelSimulacion.hidden = false;

        rondaActual = 2;

        mostrarIncidente();

    });
}

function iniciarSimulacion() {

    partidaActiva = true;

    rondaActual = 0;

    // REINICIAR EL PROGRESO DE LOS NIVELES
    avanceNivel2Realizado = false;

    Object.keys(objetivosPC).forEach(objetivo => {
    objetivosPC[objetivo] = false;
});

    integridad = 100;
    datosProtegidos = 100;
    amenazas = 0;
    puntuacion = 0;

    historial = [];

    pantallaInicio.hidden = true;
    pantallaInstrucciones.hidden = true;
    pantallaFinal.hidden = true;
    panelSimulacion.hidden = false;

    registroEventos.innerHTML = "";

    agregarEvento("Sistema de seguridad iniciado.");

    agregarEvento("Dispositivo ficticio: PC-PANDA-01.");

    agregarEvento("Monitoreo de red activado.");

    actualizarEstadisticas();

    actualizarArchivos();

    mostrarIncidente();

}

// ==========================================
// MOSTRAR INCIDENTE
// ==========================================

function mostrarIncidente() {

    if (!partidaActiva) return;

    if (rondaActual >= 3) {

    finalizarSimulacion();

    return;
}

    let incidente;

    if (rondaActual === 2) {
    incidente = incidentes[2];
} else {
    incidente = incidentes[rondaActual];
}

    // MOSTRAR EL CORREO SOLAMENTE EN LA MISIÓN 1
if (correoMision) {
    correoMision.hidden = rondaActual !== 0;
}
// MOSTRAR PRIMERO AL PANDA GUÍA EN EL NIVEL 2
const pcGuiaMision = document.getElementById("pc-guia");

if (rondaActual === 1) {

    if (pcGuiaMision) {
        pcGuiaMision.hidden = false;
    }

    if (laboratorioArchivos) {
        laboratorioArchivos.hidden = true;
    }

} else {

    if (pcGuiaMision) {
        pcGuiaMision.hidden = true;
    }

    if (laboratorioArchivos) {
        laboratorioArchivos.hidden = true;
    }

}
// DISEÑO ESPECIAL PARA EL NIVEL 2
const panelSimulacionPC = document.getElementById("panel-simulacion");

if (panelSimulacionPC) {
    panelSimulacionPC.classList.toggle("modo-computadora", rondaActual === 1);
}
// REINICIAR LABORATORIO AL ENTRAR AL NIVEL 2
if (rondaActual === 1) {

    archivosAnalizados.clear();

    archivoSeleccionado = null;

    archivoPeligrosoDetectado = false;

    progresoArchivos.textContent = "0 / 3";

    resultadoArchivo.className = "resultado-archivo";

    resultadoArchivo.innerHTML =
        "Selecciona un archivo para comenzar el análisis.";

    cuarentenaArchivos.hidden = true;

    botonesArchivo.forEach(boton => {
        boton.disabled = false;
        boton.style.background = "";
        boton.style.border = "";
        boton.style.color = "";
    });

}
// REINICIAR LA INVESTIGACIÓN AL COMENZAR LA MISIÓN
if (rondaActual === 0) {

    pistasDescubiertas.clear();

    progresoPistas.textContent = "PISTAS DESCUBIERTAS: 0 / 3";

    resultadoPista.textContent =
        "Selecciona una pista para comenzar el análisis.";

    document.querySelectorAll(".btn-pista").forEach(boton => {

    // VOLVER A HABILITAR LAS PISTAS
    boton.disabled = false;

    // QUITAR LA MARCA DE INVESTIGACIÓN
    boton.classList.remove("pista-investigada");

});

    opcionesDefensa.hidden = true;
}
    // ACTUALIZAR DISEÑO DEL NIVEL
const zonaNivel = document.getElementById("zona-nivel");

zonaNivel.className = "zona-nivel nivel-" + (rondaActual + 1);

document.getElementById("icono-nivel").textContent = incidente.icono;

document.getElementById("etiqueta-nivel").textContent =
    "NIVEL " + (rondaActual + 1);

document.getElementById("nombre-nivel").textContent =
    incidente.nombre;
    document.getElementById("nivel-actual").textContent =
    (rondaActual + 1) + " / " + incidentes.length;

    amenazas++;

    // CONTROLAR ANUNCIO DE EMERGENCIA SEGÚN EL NIVEL

if (rondaActual === 0) {

    // MOSTRAR ALERTA EN EL NIVEL 1
    document.body.classList.add("ataque-activo");

    mensajeEmergencia.textContent = incidente.alerta;
    anuncioEmergencia.hidden = false;

} else {

    // OCULTAR ALERTA EN EL NIVEL 2
    document.body.classList.remove("ataque-activo");

    anuncioEmergencia.hidden = true;

}

    alertaAtaque.textContent =
        incidente.icono + " " + incidente.alerta;

    estadoAtaque.textContent = "AMENAZA DETECTADA";

    estadoAtaque.style.color = "#ff647b";
    estadoAtaque.style.borderColor = "#ff405b";

    tituloDecision.textContent =
        incidente.icono + " " + incidente.nombre;

    descripcionDecision.textContent =
        incidente.descripcion;

    opcionesDefensa.innerHTML = "";

    // MOSTRAR ALERTA SOLAMENTE EN EL NIVEL 1
if (rondaActual === 0) {
    agregarEvento("Amenaza detectada: " + incidente.tipo);
}

    // MOSTRAR OPCIONES TRADICIONALES
// EXCEPTO EN EL NIVEL 2

if (rondaActual !== 1) {

    incidente.opciones.forEach((opcion, indice) => {

        const boton = document.createElement("button");

        boton.textContent = opcion.texto;

        boton.addEventListener("click", function () {

            tomarDecision(indice);

        });

        opcionesDefensa.appendChild(boton);

    });

}

    actualizarEstadisticas();

}

// ==========================================
// TOMAR DECISIÓN DE DEFENSA
// ==========================================

function tomarDecision(indice) {

    if (!partidaActiva) return;

    const incidente = incidentes[rondaActual];

    const opcion = incidente.opciones[indice];

    if (!opcion) return;

    // DESACTIVAR LOS BOTONES PARA EVITAR
    // RESPUESTAS REPETIDAS

    const botones = opcionesDefensa.querySelectorAll("button");

    // MARCAR LA RESPUESTA ELEGIDA
const botonElegido = botones[indice];

if (botonElegido) {

    if (opcion.efecto === "positivo") {

        botonElegido.style.background = "#075b42";
        botonElegido.style.border = "2px solid #00ff9d";

    } else {

        botonElegido.style.background = "#790d20";
        botonElegido.style.border = "2px solid #ff304d";
        botonElegido.style.color = "#ffffff";

        botonElegido.textContent += " ❌ ERROR";

    }

}

    botones.forEach(boton => {
        boton.disabled = true;
    });

    // APLICAR CONSECUENCIAS

    integridad += opcion.integridad;

    datosProtegidos += opcion.datos;

    puntuacion += opcion.puntos;

    integridad = limitar(integridad, 0, 100);

    datosProtegidos = limitar(datosProtegidos, 0, 100);

    puntuacion = Math.max(0, puntuacion);

    // GUARDAR RESULTADO

    historial.push({

        incidente: incidente.nombre,

        decision: opcion.texto,

        resultado: opcion.explicacion,

        correcta: opcion.efecto === "positivo"

    });

    // MOSTRAR RESULTADO

if (opcion.efecto === "positivo") {

    agregarEvento("DEFENSA EXITOSA: " + incidente.nombre);

    alertaAtaque.textContent =
        "✅ ¡CORRECTO! " + opcion.explicacion;

    alertaAtaque.style.background = "#073c2e";
    alertaAtaque.style.borderColor = "#00d69a";
    alertaAtaque.style.color = "#6dffbd";

    document.body.classList.remove("ataque-activo");

} else {

    agregarEvento("FALLO DE SEGURIDAD: " + incidente.nombre);

    alertaAtaque.textContent =
        "❌ ¡DECISIÓN INCORRECTA! " + opcion.explicacion;

    alertaAtaque.style.background = "#790d20";
    alertaAtaque.style.borderColor = "#ff304d";
    alertaAtaque.style.color = "#ffffff";

    document.body.classList.add("ataque-activo");

    setTimeout(() => {
        document.body.classList.remove("ataque-activo");
    }, 1200);

}
    actualizarEstadisticas();

    actualizarArchivos();

    tituloDecision.textContent =
    opcion.efecto === "positivo"
        ? "🟢 ¡DEFENSA EXITOSA!"
        : "🔴 ¡ERROR DE SEGURIDAD!";

descripcionDecision.innerHTML = `
    <p>${opcion.explicacion}</p>

    <div class="resumen-consecuencias">
        <p>🛡️ Integridad: ${opcion.integridad > 0 ? "+" : ""}${opcion.integridad}</p>
        <p>🔐 Datos protegidos: ${opcion.datos > 0 ? "+" : ""}${opcion.datos}</p>
        <p>⭐ Puntuación: +${opcion.puntos}</p>
    </div>
`;

    opcionesDefensa.innerHTML = "";

// MOSTRAR EXPLICACIÓN DEL ERROR O ACIERTO
const mensajeResultado = document.createElement("div");

mensajeResultado.className =
    opcion.efecto === "positivo"
        ? "mensaje-respuesta correcta"
        : "mensaje-respuesta incorrecta";

mensajeResultado.innerHTML = `
    <h3>
        ${opcion.efecto === "positivo"
            ? "✅ ¡MUY BIEN!"
            : "❌ ¡TE EQUIVOCASTE!"}
    </h3>

    <p>${opcion.explicacion}</p>

    ${opcion.efecto === "negativo"
        ? "<p>🐼 Debes corregir tu decisión antes de avanzar.</p>"
        : "<p>¡Has protegido correctamente el sistema!</p>"}
`;

opcionesDefensa.appendChild(mensajeResultado);

const botonContinuar = document.createElement("button");

    botonContinuar.textContent =
        rondaActual === incidentes.length - 1
            ? "VER INFORME FINAL"
            : "CONTINUAR SIMULACIÓN";

    botonContinuar.addEventListener("click", function () {

    // SI LA RESPUESTA FUE INCORRECTA, REPETIR LA MISIÓN
    if (opcion.efecto !== "positivo") {

        mostrarIncidente();
        return;

    }

    // COMPROBAR SI LA SIMULACIÓN TERMINÓ
    if (
        integridad <= 0 ||
        datosProtegidos <= 0
    ) {

        finalizarSimulacion();
        return;

    }

    // AVANZAR SOLAMENTE SI LA RESPUESTA FUE CORRECTA
    rondaActual++;

    mostrarIncidente();

});

    opcionesDefensa.appendChild(botonContinuar);

}

// ==========================================
// ACTUALIZAR ESTADÍSTICAS
// ==========================================

function actualizarEstadisticas() {

    integridadTexto.textContent = integridad + "%";

    datosTexto.textContent = datosProtegidos + "%";

    amenazasTexto.textContent = amenazas;

    puntuacionTexto.textContent = puntuacion;

    integridadTexto.style.color =
        integridad <= 30 ? "#ff405b" : "#00e5ff";

    datosTexto.style.color =
        datosProtegidos <= 30 ? "#ff405b" : "#00e5ff";

}

// ==========================================
// ESTADO DE ARCHIVOS FICTICIOS
// ==========================================

function actualizarArchivos() {

    cambiarEstadoArchivo(
        archivos.documentos,
        datosProtegidos,
        "DOCUMENTOS"
    );

    cambiarEstadoArchivo(
        archivos.fotos,
        datosProtegidos,
        "FOTOGRAFÍAS"
    );

    cambiarEstadoArchivo(
        archivos.claves,
        integridad,
        "CONTRASEÑAS"
    );

    cambiarEstadoArchivo(
        archivos.banco,
        integridad,
        "DATOS BANCARIOS"
    );

}

function cambiarEstadoArchivo(elemento, porcentaje, nombre) {

    if (porcentaje >= 80) {

        elemento.textContent = "PROTEGIDOS";

        elemento.style.color = "#00e6a0";

    } else if (porcentaje >= 40) {

        elemento.textContent = "EN RIESGO";

        elemento.style.color = "#ffbd4a";

    } else {

        elemento.textContent = "COMPROMETIDOS";

        elemento.style.color = "#ff405b";

    }

}

// ==========================================
// REGISTRO DE EVENTOS
// ==========================================

function agregarEvento(mensaje) {

    const fecha = new Date();

    const hora = fecha.toLocaleTimeString("es-PE");

    const linea = document.createElement("p");

    linea.textContent = "> [" + hora + "] " + mensaje;

    registroEventos.prepend(linea);

}

// ==========================================
// LIMITAR VALORES
// ==========================================

function limitar(valor, minimo, maximo) {

    return Math.max(
        minimo,
        Math.min(maximo, valor)
    );

}

// ==========================================
// FINALIZAR SIMULACIÓN
// ==========================================

function finalizarSimulacion() {

    partidaActiva = false;

    panelSimulacion.hidden = true;

    pantallaFinal.hidden = false;

    estadoAtaque.textContent = "SIMULACIÓN FINALIZADA";

    estadoAtaque.style.color = "#00ffae";

    estadoAtaque.style.borderColor = "#00ffae";

    resultadoFinal.textContent =
        puntuacion + " PUNTOS";

    let mensaje = "";

    if (integridad <= 0 || datosProtegidos <= 0) {

        mensaje =
            "El sistema ficticio quedó comprometido. " +
            "Debes mejorar tus respuestas ante las amenazas.";

    } else if (rondaActual >= 3) {

    mensaje =
        "🏆 ¡FELICIDADES, AGENTE PANDA! 🐼 " +
        "¡Has completado los 3 niveles de CAVE PANDA! " +
        "Investigaste el phishing, defendiste la computadora " +
        "y superaste el desafío final de ciberseguridad. " +
        "¡Eres un experto en ciberdefensa!";

} else if (puntuacion >= 450) {

        mensaje =
            "Buen trabajo. Lograste controlar varios ataques, " +
            "pero todavía puedes mejorar tu estrategia.";

    } else {

        mensaje =
            "La seguridad del sistema necesita mejorar. " +
            "Estudia las amenazas y vuelve a intentarlo.";

    }

    mensajeFinal.textContent = mensaje;

    agregarEvento("Simulación finalizada.");

    agregarEvento("Puntuación obtenida: " + puntuacion);

}

// ==========================================
// INICIO VISUAL
// ==========================================

actualizarEstadisticas();
actualizarArchivos();

/* =====================================
   LLUVIA DIGITAL DE PIXELES
===================================== */

const pixelCanvas = document.getElementById("lluvia-pixeles");
const pixelCtx = pixelCanvas.getContext("2d");

const tamanoPixel = 16;
let columnas;
let gotas = [];

function ajustarLluvia() {

    pixelCanvas.width = window.innerWidth;
    pixelCanvas.height = window.innerHeight;

    columnas = Math.floor(pixelCanvas.width / tamanoPixel);

    gotas = [];

    for (let i = 0; i < columnas; i++) {
        gotas[i] = Math.random() * -100;
    }
}

function dibujarLluvia() {

    pixelCtx.fillStyle = "rgba(3, 7, 12, 0.08)";
    pixelCtx.fillRect(
        0,
        0,
        pixelCanvas.width,
        pixelCanvas.height
    );

    pixelCtx.fillStyle = "#00ff9c";
    pixelCtx.font = tamanoPixel + "px monospace";

    for (let i = 0; i < gotas.length; i++) {

        const numero = Math.random() > 0.5 ? "1" : "0";

        pixelCtx.fillText(
            numero,
            i * tamanoPixel,
            gotas[i] * tamanoPixel
        );

        if (
            gotas[i] * tamanoPixel > pixelCanvas.height &&
            Math.random() > 0.975
        ) {
            gotas[i] = 0;
        }

        gotas[i]++;
    }

    requestAnimationFrame(dibujarLluvia);
}

ajustarLluvia();

window.addEventListener("resize", ajustarLluvia);

dibujarLluvia();

/* =====================================
   CAVE PANDA OS - APLICACIONES 2025
===================================== */

const pcVentana = document.getElementById("pc-ventana");
const pcTitulo = document.getElementById("pc-ventana-titulo");
const pcContenido = document.getElementById("pc-ventana-contenido");
const pcCerrar = document.getElementById("pc-cerrar-ventana");

let avanceNivel2Realizado = false;

// PROGRESO DE LA MISIÓN 2
const objetivosPC = {
    correo: false,
    antivirus: false,
    cuarentena: false,
    red: false
};

function actualizarProgresoPC() {

    const completados = Object.values(objetivosPC)
        .filter(valor => valor).length;

    const porcentaje = (completados / 4) * 100;

    const texto = document.getElementById("pc-progreso-texto");
    const barra = document.getElementById("pc-progreso-barra");

    if (texto) {
        texto.textContent = `${completados} de 4 objetivos completados`;
    }

    if (barra) {
        barra.style.width = porcentaje + "%";
    }
    if (completados === 4 && !avanceNivel2Realizado) {

    avanceNivel2Realizado = true;

    detenerAvisosPC();

    document.getElementById("laboratorio-archivos").hidden = true;
    document.getElementById("panel-simulacion").hidden = true;

    document.getElementById("anuncio-nivel-2").hidden = false;
}
}

const aplicacionesPC = {

    
correo: {
    titulo: "📧 CORREO ELECTRÓNICO",
    contenido: `
        <h3>📥 Bandeja de entrada</h3>
        <p>📩 Tienes 3 mensajes nuevos.</p>
        <hr>

        <div class="pc-mensaje">
            <strong>📧 Profesor García</strong>
            <p><b>Remitente:</b> profesor.garcia@colegio-edu-mail.com</p>
            <p><b>Asunto:</b> Tus notas finales</p>
            <p><b>Archivo adjunto:</b> Notas_finales.pdf.exe</p>

            <p class="pc-aviso">
                ⚠️ ¡Cuidado! El archivo tiene una extensión sospechosa.
            </p>

            <button type="button" data-accion-pc="revisar-correo">
                🔍 ANALIZAR CORREO
            </button>

            <button type="button" data-accion-pc="abrir-adjunto">
                📎 ABRIR ARCHIVO ADJUNTO
            </button>
        </div>

        <hr>
        <p>📧 Informe de actividades</p>
        <p>📧 Actualización de cuenta</p>
    `
},

    archivos: {
        titulo: "📁 EXPLORADOR DE ARCHIVOS",
        contenido: `
            <h3>Mis documentos</h3>
            <p>📁 Documentos</p>
            <p>📁 Imágenes</p>
            <p>📁 Descargas</p>
            <p>📄 Proyecto_2025.docx</p>
        `
    },

    navegador: {
        titulo: "🌐 NAVEGADOR",
        contenido: `
            <h3>Internet</h3>
            <p>Conexión disponible.</p>
            <p>Revisa cuidadosamente las páginas que visitas.
            Algunas pueden ser fraudulentas.</p>
        `
    },

    seguridad: {
    titulo: "🛡️ CENTRO DE SEGURIDAD",
    contenido: `
        <h3>Protección del equipo</h3>

        <p>Estado: ⚠️ Amenaza pendiente de analizar</p>

        <div class="pc-mensaje">
            <p>🛡️ Antivirus</p>
            <p id="pc-estado-antivirus">No se ha realizado ningún análisis.</p>

            <button type="button" data-accion-pc="analizar-antivirus">
                🔍 INICIAR ANÁLISIS
            </button>
        </div>

        <div id="pc-resultado-antivirus" hidden>
            <p>🚨 AMENAZA DETECTADA</p>
            <p>Archivo: Notas_finales.pdf.exe</p>

            <button type="button" data-accion-pc="cuarentena">
                🔒 PONER EN CUARENTENA
            </button>
        </div>

        <p>Firewall: pendiente de revisar</p>
        <p>Actualizaciones: pendientes</p>
    `
},

    red: {
    titulo: "📶 CONFIGURACIÓN DE RED",
    contenido: `
        <h3>Conexiones disponibles</h3>

        <div class="pc-mensaje">
            <p>📶 RED-OFICINA-2025</p>
            <p id="pc-estado-red">Estado: CONECTADO</p>
            <p>⚠️ Actividad de red sospechosa detectada.</p>

            <button type="button" data-accion-pc="desconectar-red">
                🔌 DESCONECTAR RED
            </button>
        </div>

        <p>Tráfico de datos: Sin analizar</p>
    `
},

    cuenta: {
    titulo: "🔑 MI CUENTA",
    contenido: `
        <h3>🔐 SEGURIDAD DE MI CUENTA</h3>

        <div class="pc-mensaje">

            <p>👤 Usuario: Agente Panda</p>

            <label for="pc-nueva-clave">
                Crea una contraseña segura:
            </label>

            <input
                type="password"
                id="pc-nueva-clave"
                placeholder="Escribe una contraseña"
            >

            <p class="pc-aviso">
                💡 Consejo: utiliza una frase larga con números,
                por ejemplo, varias palabras combinadas con cifras.
            </p>

            <button type="button" data-accion-pc="guardar-clave">
                🔒 GUARDAR CONTRASEÑA
            </button>

            <hr>

            <p>📱 Verificación en dos pasos</p>

            <p id="pc-estado-dos-pasos">
                Estado: DESACTIVADA
            </p>

            <button type="button" data-accion-pc="activar-dos-pasos">
                🛡️ ACTIVAR VERIFICACIÓN
            </button>

        </div>
    `
},

};

// ABRIR APLICACIONES
document.querySelectorAll(".pc-icono").forEach(icono => {

    icono.addEventListener("click", function () {

        const nombreApp = this.dataset.app;
        const aplicacion = aplicacionesPC[nombreApp];

        if (!aplicacion) return;

        pcTitulo.textContent = aplicacion.titulo;
        pcContenido.innerHTML = aplicacion.contenido;

        pcVentana.hidden = false;

    });

});
// ACCIONES INTERACTIVAS DE LA COMPUTADORA
pcContenido.addEventListener("click", function (evento) {

    const boton = evento.target.closest("[data-accion-pc]");

    if (!boton) return;

    const accion = boton.dataset.accionPc;

    // GUARDAR CONTRASEÑA SEGURA
if (accion === "guardar-clave") {

    const campoClave = document.getElementById("pc-nueva-clave");
    const clave = campoClave.value;

    if (clave.length < 12 || !/\d/.test(clave)) {
        alert("⚠️ La contraseña debe tener al menos 12 caracteres y un número.");
        return;
    }

    boton.disabled = true;
    boton.textContent = "✓ CONTRASEÑA GUARDADA";

    campoClave.disabled = true;

    agregarEvento("El agente Panda configuró una contraseña segura.");

    alert("🛡️ ¡Excelente! Tu contraseña cumple los requisitos de seguridad.");
}

// ACTIVAR VERIFICACIÓN EN DOS PASOS
if (accion === "activar-dos-pasos") {

    const estadoDosPasos = document.getElementById("pc-estado-dos-pasos");

    estadoDosPasos.textContent = "Estado: ✓ ACTIVADA";

    boton.disabled = true;
    boton.textContent = "✓ PROTECCIÓN ACTIVADA";

    agregarEvento("Verificación en dos pasos activada.");

    alert("🔐 ¡Muy bien! Tu cuenta ahora tiene una capa adicional de protección.");
}

    // ANALIZAR EL CORREO SOSPECHOSO
if (accion === "revisar-correo") {

    boton.disabled = true;
    boton.textContent = "✓ MENSAJE ANALIZADO";

    document.getElementById("pc-pista-titulo").textContent =
        "💡 PISTA DE BAMBÚ";

    document.getElementById("pc-pista-texto").textContent =
        "¡Agente Panda, cuidado! El remitente puede ser falso y el archivo termina en .pdf.exe. La extensión .exe puede ejecutar un programa peligroso. No abras el adjunto sin investigar.";

    agregarEvento("Correo sospechoso identificado: Notas_finales.pdf.exe");

    objetivosPC.correo = true;
    actualizarProgresoPC();

    alert(
        "🐼 BAMBÚ TE AVISA\n\n" +
        "El correo tiene señales sospechosas.\n\n" +
        "1. Revisa el remitente.\n" +
        "2. Observa la extensión .pdf.exe.\n" +
        "3. No confíes en archivos inesperados."
    );
}

// ABRIR ARCHIVO INFECTADO E INICIAR EL CIBERATAQUE
if (accion === "abrir-adjunto") {

    if (!objetivosPC.correo) {
        alert("🐼 Primero debes analizar el correo sospechoso.");
        return;
    }

    boton.disabled = true;
    boton.textContent = "⚠️ ARCHIVO EJECUTADO";

    agregarEvento("¡Alerta! Se ejecutó el archivo sospechoso.");

    alert(
        "🚨 ¡CIBERATAQUE DETECTADO!\n\n" +
        "El archivo ejecutó un programa malicioso.\n" +
        "¡Protege tu computadora, agente Panda!"
    );

    iniciarAvisosPC();
}


    // ANALIZAR EL EQUIPO
if (accion === "analizar-antivirus") {

    boton.disabled = true;
    boton.textContent = "ANALIZANDO...";

    const estadoAntivirus = document.getElementById("pc-estado-antivirus");
    const resultadoAntivirus = document.getElementById("pc-resultado-antivirus");

    estadoAntivirus.textContent = "Análisis completado. Se detectó un archivo peligroso.";
    resultadoAntivirus.hidden = false;

    document.getElementById("pc-pista-titulo").textContent = "💡 PISTA 3";

    document.getElementById("pc-pista-texto").textContent =
        "El antivirus encontró el archivo sospechoso. Ahora debes ponerlo en cuarentena para evitar que se ejecute.";

    agregarEvento("Antivirus: malware detectado.");

    objetivosPC.antivirus = true;
    actualizarProgresoPC();

}

// PONER EL MALWARE EN CUARENTENA
if (accion === "cuarentena") {

    boton.disabled = true;
    boton.textContent = "✓ AMENAZA AISLADA";

    document.getElementById("pc-pista-titulo").textContent = "💡 PISTA 4";

    document.getElementById("pc-pista-texto").textContent =
        "¡Bien hecho! El malware está aislado. Ahora revisa la conexión de red para completar la protección.";

    agregarEvento("Malware enviado a cuarentena.");

    objetivosPC.cuarentena = true;
actualizarProgresoPC();

}
// DESCONECTAR LA RED
if (accion === "desconectar-red") {

    boton.disabled = true;
    boton.textContent = "✓ RED DESCONECTADA";

    document.getElementById("pc-estado-red").textContent =
        "Estado: DESCONECTADO";

    document.getElementById("pc-pista-titulo").textContent =
        "💡 MISIÓN CASI COMPLETADA";

    document.getElementById("pc-pista-texto").textContent =
        "La conexión está aislada. Comprueba que el malware esté en cuarentena y que el equipo esté protegido.";

    agregarEvento("Conexión de red desconectada para contener la amenaza.");

    objetivosPC.red = true;
actualizarProgresoPC();

    alert("🛡️ RED DESCONECTADA\n\nLa computadora ya no puede comunicarse con servidores externos.");
}

});
// CERRAR VENTANA
if (pcCerrar) {
    pcCerrar.addEventListener("click", function () {
        pcVentana.hidden = true;
    });
}

// BOTÓN DE INICIO
const pcInicio = document.getElementById("pc-inicio");

if (pcInicio) {
    pcInicio.addEventListener("click", function () {
        pcVentana.hidden = true;

        document.querySelector(".pc2025-bienvenida").hidden = false;
    });
}

// ENTRAR A LA COMPUTADORA DESPUÉS DEL MENSAJE DEL PANDA

const pcBotonComenzar = document.getElementById("pc-comenzar-mision");
const pcGuiaPantalla = document.getElementById("pc-guia");
const pcEscritorioMision = document.getElementById("laboratorio-archivos");

if (pcBotonComenzar) {
    pcBotonComenzar.addEventListener("click", function () {

        pcGuiaPantalla.hidden = true;
        pcEscritorioMision.hidden = false;



    });
}
/* =====================================
   ANUNCIOS AUTOMÁTICOS DEL CIBERATAQUE
===================================== */

let pcTemporizadorAvisos = null;

const pcMensajesAtaque = [
    {
        titulo: "🚨 ALERTA DEL SISTEMA",
        mensaje: "¡Tu PC tiene 7 virus! Limpia ahora."
    },
    {
        titulo: "⚠️ ACTUALIZACIÓN URGENTE",
        mensaje: "Se necesita una actualización inmediata."
    },
    {
        titulo: "🎁 ¡GANASTE UN PREMIO!",
        mensaje: "Haz clic para reclamar tu premio."
    },
    {
        titulo: "🔴 SEGURIDAD COMPROMETIDA",
        mensaje: "Se detectó actividad sospechosa en tu equipo."
    }
];

// CREAR UN ANUNCIO FALSO
function crearAvisoEmergentePC() {

    const escritorio = document.querySelector(".pc2025-escritorio");

    if (!escritorio) return;

    // MÁXIMO 4 ANUNCIOS A LA VEZ
    if (escritorio.querySelectorAll(".pc-aviso-emergente").length >= 4) {
        return;
    }

    const aviso = document.createElement("div");
    const mensaje = pcMensajesAtaque[
        Math.floor(Math.random() * pcMensajesAtaque.length)
    ];

    aviso.className = "pc-aviso-emergente";

    aviso.innerHTML = `
        <div class="pc-aviso-cabecera">
            <span>${mensaje.titulo}</span>
            <button class="pc-aviso-cerrar" type="button">✕</button>
        </div>

        <div class="pc-aviso-cuerpo">
            <p>${mensaje.mensaje}</p>
            <button class="pc-aviso-boton" type="button">
                REVISAR AHORA
            </button>
        </div>
    `;

    const espacioX = Math.max(0, escritorio.clientWidth - 245);
    const espacioY = Math.max(20, escritorio.clientHeight - 190);

    aviso.style.left = Math.random() * espacioX + "px";
    aviso.style.top = Math.random() * espacioY + "px";

    escritorio.appendChild(aviso);

    // CERRAR ANUNCIO
    aviso.querySelector(".pc-aviso-cerrar").addEventListener("click", function () {
        aviso.remove();
    });

    // BOTÓN FALSO: NO DEBE ABRIR NINGÚN ENLACE
    aviso.querySelector(".pc-aviso-boton").addEventListener("click", function () {

        alert("⚠️ ¡Cuidado, agente Panda!\n\nEste anuncio es falso. No debes confiar en mensajes alarmantes ni pulsar sus botones.");

        aviso.remove();
    });
}

// INICIAR LOS ANUNCIOS
function iniciarAvisosPC() {

    const escritorio = document.querySelector(".pc2025-escritorio");

    if (!escritorio) return;

    clearInterval(pcTemporizadorAvisos);

    // PRIMER ANUNCIO
    crearAvisoEmergentePC();

    // NUEVOS ANUNCIOS CADA 3.5 SEGUNDOS
    pcTemporizadorAvisos = setInterval(function () {

        // DETENER CUANDO SE COMPLETEN LOS OBJETIVOS
        if (
            typeof objetivosPC !== "undefined" &&
            Object.values(objetivosPC).every(Boolean)
        ) {
            detenerAvisosPC();
            return;
        }

        crearAvisoEmergentePC();

    }, 3500);
}

// DETENER LOS ANUNCIOS
function detenerAvisosPC() {

    clearInterval(pcTemporizadorAvisos);
    pcTemporizadorAvisos = null;

    document.querySelectorAll(".pc-aviso-emergente").forEach(aviso => {
        aviso.remove();
    });
}
