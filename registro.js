
import { supabase } from "./supabase.js";

const formulario = document.getElementById("form-registro");
const mensaje = document.getElementById("mensaje-registro");
const botonRegistro = formulario.querySelector(".boton-registro");

// =====================================
// REGISTRO CON PROTECCIÓN CAPTCHA
// =====================================

formulario.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const contrasena = document.getElementById("contrasena").value;

    // Obtener el token generado por Cloudflare
    const captchaToken = document.querySelector(
        '[name="cf-turnstile-response"]'
    )?.value;

    // Comprobar que el CAPTCHA se haya completado
    if (!captchaToken) {
        mensaje.textContent =
            "Completa la verificación de seguridad CAPTCHA.";
        return;
    }

    mensaje.textContent = "Verificando seguridad y creando tu cuenta...";
    botonRegistro.disabled = true;

    try {
        const { data, error } = await supabase.auth.signUp({
            email: correo,
            password: contrasena,
            options: {
                captchaToken: captchaToken,
                data: {
                    nombre: nombre
                }
            }
        });

        if (error) {
            console.error("Error de registro:", error);

            mensaje.textContent =
                "No se pudo crear la cuenta: " + error.message;

            // Reiniciar CAPTCHA para permitir otro intento
            window.turnstile?.reset();
            return;
        }

        mensaje.textContent =
            "¡Cuenta creada correctamente! 📩 Hemos enviado un correo de confirmación. Abre tu bandeja de entrada y pulsa el enlace para activar tu cuenta antes de iniciar sesión.";

        formulario.reset();

        // Reiniciar el CAPTCHA
        window.turnstile?.reset();

    } catch (error) {
        console.error("Error inesperado:", error);

        mensaje.textContent =
            "Ocurrió un problema. Inténtalo nuevamente.";

        window.turnstile?.reset();

    } finally {
        botonRegistro.disabled = false;
    }
});

// =====================================
// MOVIMIENTO DEL PANDA AL ESCRIBIR
// LA CONTRASEÑA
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
