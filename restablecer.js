
import { supabase } from "./supabase.js";

// =====================================
// FORMULARIO PARA CAMBIAR CONTRASEÑA
// =====================================

const formulario = document.getElementById("form-restablecer");
const mensaje = document.getElementById("mensaje-restablecer");
const botonGuardar = formulario.querySelector("button[type='submit']");

formulario.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nueva = document.getElementById("nueva-contrasena").value;
    const confirmar = document.getElementById("confirmar-contrasena").value;

    // COMPROBAR LONGITUD
    if (nueva.length < 8) {
        mensaje.textContent =
            "La contraseña debe tener al menos 8 caracteres.";
        return;
    }

    // COMPROBAR MAYÚSCULA
    if (!/[A-Z]/.test(nueva)) {
        mensaje.textContent =
            "Incluye al menos una letra mayúscula.";
        return;
    }

    // COMPROBAR MINÚSCULA
    if (!/[a-z]/.test(nueva)) {
        mensaje.textContent =
            "Incluye al menos una letra minúscula.";
        return;
    }

    // COMPROBAR NÚMERO
    if (!/[0-9]/.test(nueva)) {
        mensaje.textContent =
            "Incluye al menos un número.";
        return;
    }

    // COMPROBAR SÍMBOLO
    if (!/[^A-Za-z0-9]/.test(nueva)) {
        mensaje.textContent =
            "Incluye al menos un símbolo, por ejemplo: ! o @.";
        return;
    }

    // COMPROBAR QUE COINCIDAN
    if (nueva !== confirmar) {
        mensaje.textContent =
            "Las contraseñas no coinciden.";
        return;
    }

    mensaje.textContent = "Actualizando contraseña...";
    botonGuardar.disabled = true;

    try {
        const { error } = await supabase.auth.updateUser({
            password: nueva
        });

        if (error) {
            console.error("Error al actualizar contraseña:", error);
            mensaje.textContent =
                "No se pudo actualizar la contraseña. " + error.message;
            return;
        }

        mensaje.textContent =
            "¡Contraseña actualizada correctamente! Ya puedes iniciar sesión.";

        formulario.reset();

        setTimeout(() => {
            window.location.href = "./login.html";
        }, 2500);

    } catch (error) {
        console.error("Error inesperado:", error);
        mensaje.textContent =
            "Ocurrió un problema. Inténtalo nuevamente.";

    } finally {
        botonGuardar.disabled = false;
    }
});
