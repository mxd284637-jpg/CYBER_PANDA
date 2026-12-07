console.log("Cyber Panda: bienvenida.js está funcionando");

console.log("Partículas:", document.getElementById("particulas"));
console.log("Panda:", document.querySelector(".logo-panda"));
console.log("Botón:", document.querySelector(".boton-entrar"));

document.addEventListener("DOMContentLoaded", () => {
    // ==========================================
    // 1. CREAR PARTÍCULAS DIGITALES
    // ==========================================
    const contenedor = document.getElementById("particulas");

    if (contenedor && contenedor.children.length === 0) {
        const fragmento = document.createDocumentFragment();

        for (let i = 0; i < 45; i++) {
            const particula = document.createElement("span");

            particula.className = "particula";
            particula.style.left = Math.random() * 100 + "%";
            particula.style.top = Math.random() * 100 + "%";
            particula.style.animationDuration =
                (6 + Math.random() * 10) + "s";
            particula.style.animationDelay =
                (-Math.random() * 12) + "s";

            fragmento.appendChild(particula);
        }

        contenedor.appendChild(fragmento);
    }

    // ==========================================
    // 2. MOVIMIENTO TECNOLÓGICO CON EL RATÓN
    // ==========================================
    const orbUno = document.querySelector(".orb-uno");
    const orbDos = document.querySelector(".orb-dos");

    let movimientoPendiente = false;
    let posicionX = 0;
    let posicionY = 0;

    document.addEventListener("mousemove", (evento) => {
        posicionX = (evento.clientX / window.innerWidth - 0.5) * 18;
        posicionY = (evento.clientY / window.innerHeight - 0.5) * 18;

        if (!movimientoPendiente) {
            movimientoPendiente = true;

            requestAnimationFrame(() => {
                if (orbUno) {
                    orbUno.style.transform =
                        `translate(${posicionX}px, ${posicionY}px)`;
                }

                if (orbDos) {
                    orbDos.style.transform =
                        `translate(${-posicionX}px, ${-posicionY}px)`;
                }

                movimientoPendiente = false;
            });
        }
    });

    // ==========================================
    // 3. EFECTO DE MOVIMIENTO DEL PANDA
    // ==========================================
    const panda = document.querySelector(".logo-panda");

    if (panda) {
        panda.addEventListener("mouseenter", () => {
            panda.classList.add("panda-activo");
        });

        panda.addEventListener("mouseleave", () => {
            panda.classList.remove("panda-activo");
        });
    }

    // ==========================================
    // 4. EFECTO DE BRILLO EN EL BOTÓN
    // ==========================================
    const boton = document.querySelector(".boton-entrar");

    if (boton) {
        boton.addEventListener("mouseenter", () => {
            boton.classList.add("boton-activo");
        });

        boton.addEventListener("mouseleave", () => {
            boton.classList.remove("boton-activo");
        });
    }

    // ==========================================
    // 5. EFECTO DE ESCRITURA EN EL ESTADO
    // ==========================================
    const estado = document.querySelector(".estado-sistema");

    if (estado) {
        estado.setAttribute("aria-live", "polite");
        estado.classList.add("estado-listo");
    }

    // ==========================================
    // 6. EFECTOS ADAPTADOS AL DISPOSITIVO
    // ==========================================
    const movimientoReducido = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (movimientoReducido) {
        document.body.classList.add("movimiento-reducido");
    }
});
