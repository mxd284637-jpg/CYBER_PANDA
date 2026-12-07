// =====================================
// CYBER PANDA 3D
// =====================================


window.addEventListener("DOMContentLoaded", async () => {

    const canvasPanda = document.getElementById("canvas-panda-3d");

    console.log("Canvas encontrado:", canvasPanda);
    console.log("Three.js cargado:", !!window.THREE);

    if (!canvasPanda || !window.THREE) {
        console.error("No se encontró el canvas o Three.js.");
        return;
    }

    const { GLTFLoader } = await import(
    "https://esm.sh/three@0.160.0/examples/jsm/loaders/GLTFLoader.js"
);

const cargadorGLB = new GLTFLoader();

    // AQUÍ CONTINÚA TODO EL CÓDIGO QUE YA TENÍAS
    const escena = new THREE.Scene();

    const camara = new THREE.PerspectiveCamera(
        45,
        1,
        0.1,
        100
    );

    camara.position.z = 5;

    const renderizador = new THREE.WebGLRenderer({
        canvas: canvasPanda,
        alpha: true,
        antialias: true
    });

    // ACABADO VISUAL 3D
renderizador.outputColorSpace = THREE.SRGBColorSpace;
renderizador.toneMapping = THREE.ACESFilmicToneMapping;
renderizador.toneMappingExposure = 1.2;

    renderizador.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );

    // ILUMINACIÓN
    const luzAmbiente = new THREE.AmbientLight(0xffffff, 1.5);
    escena.add(luzAmbiente);

    const luzAzul = new THREE.PointLight(0x00cfff, 55);
    luzAzul.position.set(3, 3, 4);
    escena.add(luzAzul);

    const luzBlanca = new THREE.PointLight(0xffffff, 25);
    luzBlanca.position.set(-3, 2, 3);
    escena.add(luzBlanca);

    // GRUPO DEL PANDA
    const panda = new THREE.Group();
    panda.visible = false;
    escena.add(panda);

    // ARO DE ENERGÍA DETRÁS DEL PANDA
const aroEnergia = new THREE.Mesh(
    new THREE.TorusGeometry(1.65, 0.018, 12, 100),
    new THREE.MeshBasicMaterial({
        color: 0x00dfff,
        transparent: true,
        opacity: 0.65
    })
);

aroEnergia.position.set(0, 0, -0.9);
escena.add(aroEnergia);


    // PLATAFORMA HOLOGRÁFICA CYBER PANDA

const materialPlataforma = new THREE.MeshBasicMaterial({
    color: 0x00dfff,
    transparent: true,
    opacity: 0.8
});

const aroPlataforma = new THREE.Mesh(
    new THREE.TorusGeometry(1.05, 0.035, 12, 80),
    materialPlataforma
);

aroPlataforma.rotation.x = Math.PI / 2;
aroPlataforma.position.set(0, -1.55, 0);

escena.add(aroPlataforma);

// SEGUNDO ARO LUMINOSO
const segundoAro = new THREE.Mesh(
    new THREE.TorusGeometry(1.25, 0.015, 8, 80),
    materialPlataforma
);

segundoAro.rotation.x = Math.PI / 2;
segundoAro.position.set(0, -1.53, 0);

escena.add(segundoAro);

    // PARTÍCULAS TECNOLÓGICAS
const particulasGeometria = new THREE.BufferGeometry();
const posiciones = [];

for (let i = 0; i < 80; i++) {
    posiciones.push(
        (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 2
    );
}

particulasGeometria.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(posiciones, 3)
);

const particulasMaterial = new THREE.PointsMaterial({
    color: 0x00dfff,
    size: 0.035,
    transparent: true,
    opacity: 0.8
});

const particulas = new THREE.Points(
    particulasGeometria,
    particulasMaterial
);

escena.add(particulas);

    // SOMBRA DEL PANDA
const geometriaSombra = new THREE.CircleGeometry(0.85, 48);

const materialSombra = new THREE.MeshBasicMaterial({
    color: 0x001c35,
    transparent: true,
    opacity: 0.25
});

const sombra = new THREE.Mesh(geometriaSombra, materialSombra);

sombra.rotation.x = 0;
sombra.position.set(0, -1.55, 0);
sombra.scale.set(1.2, 0.45, 1);

escena.add(sombra);

    // MATERIALES
    const blanco = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.8
    });

    const negro = new THREE.MeshStandardMaterial({
        color: 0x101522,
        roughness: 0.5
    });

    const azul = new THREE.MeshStandardMaterial({
        color: 0x00dfff,
        metalness: 0.7,
        roughness: 0.2,
        emissive: 0x006688,
        emissiveIntensity: 1
    });

    const ojosAzules = new THREE.MeshStandardMaterial({
        color: 0x00eaff,
        emissive: 0x00aaff,
        emissiveIntensity: 2
    });

    // FUNCIÓN PARA CREAR ESFERAS
    function crearEsfera(x, y, z, sx, sy, sz, material) {

        const geometria = new THREE.SphereGeometry(1, 32, 32);

        const objeto = new THREE.Mesh(geometria, material);

        objeto.position.set(x, y, z);
        objeto.scale.set(sx, sy, sz);

        panda.add(objeto);

        return objeto;
    }

    // CUERPO
    crearEsfera(0, -0.75, 0, 0.65, 0.75, 0.55, blanco);
    
    // EMBLEMA CYBER PANDA
const materialEmblema = new THREE.MeshStandardMaterial({
    color: 0x00dfff,
    emissive: 0x007799,
    emissiveIntensity: 1.5,
    metalness: 0.7,
    roughness: 0.2
});

crearEsfera(0, -0.85, 0.53, 0.18, 0.18, 0.06, materialEmblema);

// ESCUDO DE CIBERSEGURIDAD
const formaEscudo = new THREE.Shape();

formaEscudo.moveTo(0, 0.22);
formaEscudo.lineTo(0.18, 0.12);
formaEscudo.lineTo(0.15, -0.10);
formaEscudo.lineTo(0, -0.24);
formaEscudo.lineTo(-0.15, -0.10);
formaEscudo.lineTo(-0.18, 0.12);
formaEscudo.closePath();

const geometriaEscudo = new THREE.ShapeGeometry(formaEscudo);

const materialEscudo = new THREE.MeshBasicMaterial({
    color: 0x00eaff,
    transparent: true,
    opacity: 0.85,
    side: THREE.DoubleSide
});

const escudo = new THREE.Mesh(geometriaEscudo, materialEscudo);

escudo.position.set(0, -0.85, 0.64);

panda.add(escudo);

    // CENTRO DEL EMBLEMA
    crearEsfera(0, -0.85, 0.60, 0.07, 0.07, 0.025, blanco);
    
    // BRAZOS
    crearEsfera(-0.65, -0.65, 0, 0.25, 0.55, 0.3, negro);
    crearEsfera(0.65, -0.65, 0, 0.25, 0.55, 0.3, negro);
    
    // PATITAS DEL PANDA
    crearEsfera(-0.40, -1.35, 0.20, 0.32, 0.20, 0.35, negro);
    crearEsfera(0.40, -1.35, 0.20, 0.32, 0.20, 0.35, negro);
    // CABEZA
    crearEsfera(0, 0.55, 0, 0.9, 0.85, 0.75, blanco);

    // OREJAS
    crearEsfera(-0.65, 1.25, 0, 0.3, 0.35, 0.25, negro);
    crearEsfera(0.65, 1.25, 0, 0.3, 0.35, 0.25, negro);

    // INTERIOR DE LAS OREJAS
    crearEsfera(-0.65, 1.27, 0.20, 0.16, 0.20, 0.08, azul);
    crearEsfera(0.65, 1.27, 0.20, 0.16, 0.20, 0.08, azul);

    // MANCHAS DE LOS OJOS
    crearEsfera(-0.35, 0.65, 0.65, 0.25, 0.32, 0.12, negro);
    crearEsfera(0.35, 0.65, 0.65, 0.25, 0.32, 0.12, negro);

    // OJOS AZULES
const ojoIzquierdo = crearEsfera(
    -0.35, 0.67, 0.77, 0.09, 0.11, 0.07, ojosAzules
);

const ojoDerecho = crearEsfera(
    0.35, 0.67, 0.77, 0.09, 0.11, 0.07, ojosAzules
);


    // VISOR HOLOGRÁFICO
const visor = new THREE.Mesh(
    new THREE.TorusGeometry(0.48, 0.018, 8, 64),
    new THREE.MeshBasicMaterial({
        color: 0x00eaff,
        transparent: true,
        opacity: 0.8
    })
);

visor.position.set(0, 0.67, 0.76);
visor.scale.set(1, 0.55, 1);

panda.add(visor);

    // REFLEJOS DE LUZ EN LOS OJOS
const brilloOjos = new THREE.MeshBasicMaterial({
    color: 0xffffff
});

crearEsfera(-0.38, 0.72, 0.835, 0.025, 0.025, 0.015, brilloOjos);
crearEsfera(0.32, 0.72, 0.835, 0.025, 0.025, 0.015, brilloOjos);

    // HOCICO
    crearEsfera(0, 0.20, 0.72, 0.27, 0.18, 0.15, blanco);

    // BOCA ANIMADA
const boca = crearEsfera(
    0, 0.09, 0.88,
    0.10, 0.025, 0.035,
    negro
);

    // MEJILLAS SUAVES
    const materialMejillas = new THREE.MeshStandardMaterial({
    color: 0xffa6b8,
    roughness: 0.9
});

crearEsfera(-0.55, 0.25, 0.68, 0.13, 0.09, 0.06, materialMejillas);
crearEsfera(0.55, 0.25, 0.68, 0.13, 0.09, 0.06, materialMejillas);

    // NARIZ
    crearEsfera(0, 0.32, 0.86, 0.12, 0.08, 0.07, negro);
    
    // SONRISA CURVA DEL PANDA
const curvaSonrisa = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-0.16, 0.14, 0.89),
    new THREE.Vector3(0, 0.02, 0.92),
    new THREE.Vector3(0.16, 0.14, 0.89)
);

const geometriaSonrisa = new THREE.TubeGeometry(
    curvaSonrisa,
    24,
    0.025,
    8,
    false
);

const sonrisa = new THREE.Mesh(
    geometriaSonrisa,
    new THREE.MeshStandardMaterial({
        color: 0x171717,
        roughness: 0.6
    })
);

panda.add(sonrisa);

    // AURICULARES FUTURISTAS
    crearEsfera(-0.88, 0.55, 0, 0.18, 0.3, 0.25, azul);
    crearEsfera(0.88, 0.55, 0, 0.18, 0.3, 0.25, azul);
    


    // AROS LUMINOSOS DE LOS AURICULARES
const materialAro = new THREE.MeshBasicMaterial({
    color: 0x00eaff
});

const aroIzquierdo = new THREE.Mesh(
    new THREE.TorusGeometry(0.22, 0.025, 12, 48),
    materialAro
);

aroIzquierdo.position.set(-0.88, 0.55, 0.22);
panda.add(aroIzquierdo);

const aroDerecho = new THREE.Mesh(
    new THREE.TorusGeometry(0.22, 0.025, 12, 48),
    materialAro
);

aroDerecho.position.set(0.88, 0.55, 0.22);
panda.add(aroDerecho);
    // ANIMACIÓN DEL MOUSE
    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener("mousemove", (evento) => {

        mouseX = (evento.clientX / window.innerWidth - 0.5) * 2;

        mouseY = (evento.clientY / window.innerHeight - 0.5) * 2;

    });

    // AJUSTAR TAMAÑO
    function ajustarPanda() {

        const ancho = canvasPanda.clientWidth;
        const alto = canvasPanda.clientHeight;

        if (!ancho || !alto) return;

        renderizador.setSize(ancho, alto, false);

        camara.aspect = ancho / alto;
        camara.updateProjectionMatrix();

    }

    window.addEventListener("resize", ajustarPanda);

    ajustarPanda();

    
    // ANIMACIÓN PRINCIPAL
function animarPanda() {

    requestAnimationFrame(animarPanda);

    const tiempo = performance.now() * 0.001;

 // ANIMACIÓN DE LA PLATAFORMA HOLOGRÁFICA
aroPlataforma.rotation.z += 0.008;
segundoAro.rotation.z -= 0.005;

// PULSO DE ENERGÍA
aroPlataforma.scale.setScalar(
    1 + Math.sin(tiempo * 2) * 0.04
);   


    // PARPADEO AUTOMÁTICO
const parpadeo = Math.max(
    0.15,
    Math.abs(Math.cos(tiempo * 1.5))
);

ojoIzquierdo.scale.y = 0.11 * parpadeo;
ojoDerecho.scale.y = 0.11 * parpadeo;

    // Movimiento de cabeza siguiendo el mouse
    panda.rotation.y += (mouseX * 0.45 - panda.rotation.y) * 0.04;
    panda.rotation.x += (-mouseY * 0.20 - panda.rotation.x) * 0.04;

    // Respiración suave
    panda.position.y = Math.sin(tiempo * 2) * 0.035;

    // Movimiento natural
    panda.rotation.z = Math.sin(tiempo) * 0.015;

    renderizador.render(escena, camara);

    // MOVIMIENTO DE PARTÍCULAS
    particulas.rotation.y += 0.001;
    particulas.rotation.x += 0.0005;


    // MOVIMIENTO DEL ARO DE ENERGÍA
aroEnergia.rotation.z += 0.002;
aroEnergia.rotation.y = Math.sin(tiempo) * 0.12;

}
// CARGAR EL NUEVO PANDA GLB

let modeloPandaGLB = null;
cargadorGLB.load(
    "modelos/panda.glb",
    

    function (resultado) {
        const modeloPanda = resultado.scene;
        modeloPandaGLB = modeloPanda;

        // MEJORAR EL ACABADO NATURAL DEL PANDA
modeloPanda.traverse((objeto) => {
    if (objeto.isMesh && objeto.material) {
        objeto.material.roughness = 0.9;
        objeto.material.metalness = 0;
        objeto.material.needsUpdate = true;
    }
});

        // Ajustar automáticamente el tamaño
        const caja = new THREE.Box3().setFromObject(modeloPanda);
        const tamaño = caja.getSize(new THREE.Vector3());
        const mayor = Math.max(tamaño.x, tamaño.y, tamaño.z);

        modeloPanda.scale.setScalar(2.5 / mayor);

        // Centrar el modelo
        const centro = caja.getCenter(new THREE.Vector3());
        modeloPanda.position.set(
            -centro.x * modeloPanda.scale.x,
            -centro.y * modeloPanda.scale.y,
            -centro.z * modeloPanda.scale.z
        );

        // Ocultar las piezas del panda antiguo
panda.children.forEach(objeto => {
    objeto.visible = false;
});

// MOSTRAR EL PANDA NUEVO
        panda.add(modeloPanda);
        panda.visible = true;

        console.log("¡Nuevo panda GLB cargado!");
    },

    undefined,

    function (error) {
        console.error("Error al cargar el panda GLB:", error);
    }
);

    animarPanda();

    // =====================================
    // ALIMENTAR A CYBER PANDA
    // =====================================

    const botonBambu = document.getElementById("boton-bambu");
    const mensajePanda = document.getElementById("mensaje-panda");

    if (botonBambu && mensajePanda) {

        botonBambu.addEventListener("click", () => {

            botonBambu.disabled = true;
            mensajePanda.textContent = "¡Qué rico bambú! 🎋";

            // SONIDO AL COMER
            const sonidoComida = new Audio(
                "https://www.soundjay.com/food/sounds/eating-01.mp3"
            );

            sonidoComida.volume = 0.35;
            sonidoComida.play().catch(() => {});

            // CREAR EL BAMBÚ
            const bambu = new THREE.Group();

            const tallo = new THREE.Mesh(
                new THREE.CylinderGeometry(0.035, 0.045, 0.65, 12),
                new THREE.MeshStandardMaterial({
                    color: 0x39b54a,
                    roughness: 0.7
                })
            );

            bambu.add(tallo);

            // HOJAS
            const hojaMaterial = new THREE.MeshStandardMaterial({
                color: 0x168b38
            });

            const hoja = new THREE.Mesh(
                new THREE.ConeGeometry(0.07, 0.3, 8),
                hojaMaterial
            );

            hoja.position.set(0.08, 0.25, 0);
            hoja.rotation.z = -1;

            bambu.add(hoja);

            // POSICIÓN DEL BAMBÚ
            bambu.position.set(1.3, -0.5, 1);
            bambu.rotation.z = -0.7;

            panda.add(bambu);

            const inicio = performance.now();

            function animarComida(tiempoActual) {

                const progreso = Math.min(
                    (tiempoActual - inicio) / 1200,
                    1
                );

                // MOVER LA BOCA
                boca.scale.y = 0.025 +
                    Math.abs(Math.sin(progreso * 20)) * 0.12;

                // MOVIMIENTO DEL NUEVO PANDA AL COMER
if (modeloPandaGLB) {
    modeloPandaGLB.rotation.x =
        Math.sin(progreso * 20) * 0.08;
}

                // ACERCAR EL BAMBÚ
                bambu.position.x = 1.3 - progreso * 1.15;
                bambu.position.y = -0.5 + progreso * 0.65;

                if (progreso < 1) {

                    requestAnimationFrame(animarComida);

                } else {

                    panda.remove(bambu);

                    panda.rotation.x = 0;
                    boca.scale.y = 0.025;

                    mensajePanda.textContent =
                        "¡Ñam, ñam! ¡Me encanta el bambú! 🐼";

                    setTimeout(() => {

                        mensajePanda.textContent =
                            "¡Hola! Soy Ciber Panda.";

                        botonBambu.disabled = false;

                    }, 2000);
                }
            }

            requestAnimationFrame(animarComida);
       });
    }
});