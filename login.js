
import { supabase } from "./supabase.js";

const formulario = document.getElementById("form-login");
const mensaje = document.getElementById("mensaje-login");
const botonEntrar = formulario.querySelector(".boton-acceso");

// =====================================
// INICIO DE SESIÓN CON CAPTCHA
// =====================================

formulario.addEventListener("submit", async (e) => {
    e.preventDefault();

    const correo = document.getElementById("correo").value.trim();
    const contrasena = document.getElementById("contrasena").value;

    const captchaToken = document.querySelector(
        '[name="cf-turnstile-response"]'
    )?.value;

    if (!captchaToken) {
        mensaje.textContent =
            "Completa la verificación de seguridad CAPTCHA.";
        return;
    }

    mensaje.textContent = "Verificando tus datos...";
    botonEntrar.disabled = true;

    try {
        const { data, error } = await supabase.auth.signInWithPassword({
            email: correo,
            password: contrasena,
            options: {
                captchaToken: captchaToken
            }
        });

        if (error) {
            console.error("ERROR DE INICIO DE SESIÓN:", error);

            mensaje.textContent =
                "No se pudo iniciar sesión: " + error.message;

            window.turnstile?.reset();
            return;
        }

        mensaje.textContent = "¡Bienvenido a CYBER PANDA!";

        window.location.href = "./juego.html";

    } catch (error) {
        console.error("Error inesperado:", error);

        mensaje.textContent =
            "Ocurrió un problema. Inténtalo nuevamente.";

        window.turnstile?.reset();

    } finally {
        botonEntrar.disabled = false;
    }
});

// =====================================
// PANDA INTERACTIVO EN INICIO DE SESIÓN
// =====================================

const panda = document.getElementById("panda-acceso");
const campoContrasena = document.getElementById("contrasena");

if (panda && campoContrasena) {

    campoContrasena.addEventListener("focus", () => {
        panda.classList.add("tapando");
    });

    campoContrasena.addEventListener("blur", () => {
        panda.classList.remove("tapando");
    });
}

// =====================================
// RECUPERAR CONTRASEÑA
// =====================================

const botonOlvido = document.getElementById("olvido-contrasena");
const mensajeRecuperacion = document.getElementById("mensaje-recuperacion");

if (botonOlvido) {

    botonOlvido.addEventListener("click", async (e) => {
        e.preventDefault();

        const correo = document.getElementById("correo").value.trim();
        const captchaToken = document.querySelector(
    '[name="cf-turnstile-response"]'
)?.value;

if (!captchaToken) {
    mensajeRecuperacion.textContent =
        "Completa la verificación de seguridad CAPTCHA.";
    return;
}

        if (!correo) {
            mensajeRecuperacion.textContent =
                "Primero escribe tu correo electrónico.";
            return;
        }

        mensajeRecuperacion.textContent =
            "Enviando correo de recuperación...";

        const { error } = await supabase.auth.resetPasswordForEmail(
    correo,
    {
        redirectTo: "https://mxd284637-jpg.github.io/CYBER_PANDA/restablecer.html",
        captchaToken: captchaToken
    }
);

        if (error) {
            mensajeRecuperacion.textContent =
                "No se pudo enviar el correo de recuperación.";

            console.error("Error de recuperación:", error);
            return;
        }

        mensajeRecuperacion.textContent =
            "¡Correo enviado! Revisa tu bandeja de entrada para recuperar tu contraseña.";
    });
}
