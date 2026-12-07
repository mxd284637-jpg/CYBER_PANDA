
import { supabase } from "./supabase.js";

// ELEMENTOS DEL PANEL
const listaUsuarios = document.getElementById("lista-usuarios");
const totalUsuarios = document.getElementById("total-usuarios");
const totalConfirmados = document.getElementById("total-confirmados");
const mensaje = document.getElementById("mensaje-admin");
const botonActualizar = document.getElementById("btn-actualizar");

// VERIFICAR SESIÓN Y PERMISOS
async function verificarAdministrador() {
    const { data, error } = await supabase.auth.getUser();

    if (error || !data.user) {
        window.location.replace("./login.html");
        return false;
    }

    const { data: esAdministrador, error: errorAdmin } =
    await supabase.rpc("is_admin");

if (errorAdmin || esAdministrador !== true) {
    window.location.replace("./cyber-panda.html");
    return false;
}
}

// CARGAR USUARIOS
async function cargarUsuarios() {
    mensaje.textContent = "Consultando usuarios...";

    const { data, error } = await supabase.rpc("admin_list_users");

    if (error) {
        mensaje.textContent = "No se pudieron cargar los usuarios: " + error.message;
        listaUsuarios.innerHTML = "";
        return;
    }

    totalUsuarios.textContent = data.length;

    const confirmados = data.filter(
        usuario => usuario.email_confirmed_at
    ).length;

    totalConfirmados.textContent = confirmados;

    listaUsuarios.innerHTML = "";

    if (data.length === 0) {
        listaUsuarios.innerHTML =
            '<tr><td colspan="4">Todavía no hay usuarios.</td></tr>';
    }

    data.forEach(usuario => {
        const fila = document.createElement("tr");

        const correo = document.createElement("td");
        correo.textContent = usuario.email || "Sin correo";

        const registro = document.createElement("td");
        registro.textContent = usuario.created_at
            ? new Date(usuario.created_at).toLocaleString("es-PE")
            : "No disponible";

        const acceso = document.createElement("td");
        acceso.textContent = usuario.last_sign_in_at
            ? new Date(usuario.last_sign_in_at).toLocaleString("es-PE")
            : "Sin acceso";

        const confirmacion = document.createElement("td");
        confirmacion.textContent = usuario.email_confirmed_at
            ? "Confirmado"
            : "Pendiente";

        fila.append(correo, registro, acceso, confirmacion);
        listaUsuarios.appendChild(fila);
    });

    mensaje.textContent = "Usuarios actualizados correctamente.";
}

// INICIAR PANEL
async function iniciarPanel() {
    const autorizado = await verificarAdministrador();

    if (!autorizado) return;

    await cargarUsuarios();
}

botonActualizar.addEventListener("click", cargarUsuarios);

// CERRAR SESIÓN DEL ADMINISTRADOR
const botonCerrarSesion = document.getElementById("btn-cerrar-sesion");

botonCerrarSesion.addEventListener("click", async () => {

    const confirmar = confirm("¿Estás seguro de que deseas cerrar sesión?");

    if (!confirmar) return;

    const { error } = await supabase.auth.signOut();

    if (error) {
        mensaje.textContent = "Error al cerrar sesión: " + error.message;
        return;
    }

    window.location.href = "./bienvenida.html";
});

iniciarPanel();
