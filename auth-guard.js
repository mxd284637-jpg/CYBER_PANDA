
import { supabase } from "./supabase.js";

// COMPROBAR SI EL USUARIO INICIÓ SESIÓN
async function protegerPagina() {

    const { data, error } = await supabase.auth.getUser();

if (error || !data.user) {
    window.location.replace("./login.html");
    return;
}

    console.log("Usuario autenticado en CYBER PANDA");

    
    // COMPROBAR SI ES ADMINISTRADOR
    const { data: esAdministrador, error: errorAdmin } =
        await supabase.rpc("is_admin");

    const botonAdmin = document.getElementById("acceso-admin");

    if (botonAdmin && !errorAdmin && esAdministrador === true) {
        botonAdmin.hidden = false;
    }

}

// ELEMENTOS DE LA VENTANA
const botonCerrarSesion = document.getElementById("cerrar-sesion");
const modalSesion = document.getElementById("modal-cerrar-sesion");
const botonCancelar = document.getElementById("cancelar-sesion");
const botonConfirmar = document.getElementById("confirmar-sesion");

const tituloSesion = document.getElementById("titulo-sesion");
const textoSesion = document.getElementById("texto-sesion");
const iconoSesion = document.querySelector(".sesion-icono");
const botonesSesion = document.getElementById("botones-sesion");

// ABRIR ANUNCIO PERSONALIZADO
if (botonCerrarSesion && modalSesion) {

    botonCerrarSesion.addEventListener("click", (evento) => {
        evento.preventDefault();
        modalSesion.hidden = false;
    });
}

// CANCELAR CIERRE DE SESIÓN
if (botonCancelar) {

    botonCancelar.addEventListener("click", () => {
        modalSesion.hidden = true;
    });
}

// CONFIRMAR CIERRE DE SESIÓN
if (botonConfirmar) {

    botonConfirmar.addEventListener("click", async () => {

        botonConfirmar.disabled = true;
        botonConfirmar.textContent = "CERRANDO SESIÓN...";

        const { error } = await supabase.auth.signOut();

        if (error) {
            tituloSesion.textContent = "ERROR DE CONEXIÓN";
            textoSesion.textContent =
                "No se pudo cerrar la sesión. Inténtalo nuevamente.";

            botonConfirmar.disabled = false;
            botonConfirmar.textContent = "INTENTAR DE NUEVO";
            return;
        }

        // ANUNCIO DE DESPEDIDA
        iconoSesion.textContent = "🐼";
        tituloSesion.textContent = "¡SESIÓN FINALIZADA!";
        textoSesion.textContent =
            "Has cerrado sesión correctamente. Gracias por visitarmos en el mundo digital. ¡Hasta pronto!";


        // REGRESAR AUTOMÁTICAMENTE
        setTimeout(() => {
            window.location.replace("./bienvenida.html");
        }, 3000);

    });
}

// EJECUTAR PROTECCIÓN
protegerPagina();
