
let password = "";
let verificando = false;

const casillas = document.querySelectorAll("#password-display span");
const botones = document.querySelectorAll(".keypad button");

const errorPopup = document.getElementById("error-popup");
const successPopup = document.getElementById("success-popup");

botones.forEach(boton => {
    boton.addEventListener("click", () => {

        if (verificando) return;

        const tecla = boton.dataset.key;

        if (tecla === "clear") {
            password = "";
        } else if (tecla === "delete") {
            password = password.slice(0, -1);
        } else if (password.length < 8) {
            password += tecla;
        }

        actualizarPantalla();

        if (password.length === 8) {
            verificando = true;
            setTimeout(verificarPassword, 200);
        }
    });
});

function actualizarPantalla() {
    casillas.forEach((casilla, i) => {
        casilla.textContent = i < password.length ? "●" : "";
    });
}

function verificarPassword() {
    if (password === CONFIG.password) {
        successPopup.style.display = "flex";
    } else {
        errorPopup.style.display = "flex";
    }
}


// TRANSICIÓN A LA PANTALLA DE CUMPLEAÑOS

document.getElementById("next-button").addEventListener("click", () => {

    successPopup.style.display = "none";

    document.getElementById("lock-screen").style.display = "none";

    document.getElementById("birthday-screen").style.display = "flex";

    iniciarCuentaAtras();
});

// CUENTA ATRÁS ACELERADA

function iniciarCuentaAtras() {

    const duracion = 3000;
    const inicio = performance.now();

    function animar(ahora) {

        const progreso = Math.min((ahora - inicio) / duracion, 1);

        const restante = Math.floor(86399 * (1 - progreso));

        const horas = Math.floor(restante / 3600);
        const minutos = Math.floor((restante % 3600) / 60);
        const segundos = restante % 60;

        document.getElementById("hours").textContent =
            String(horas).padStart(2, "0");

        document.getElementById("minutes").textContent =
            String(minutos).padStart(2, "0");

        document.getElementById("seconds").textContent =
            String(segundos).padStart(2, "0");

        if (progreso < 1) {
            requestAnimationFrame(animar);
        } else {
            mostrarCumpleanos();
        }
    }

    requestAnimationFrame(animar);
}

// MOSTRAR FELICITACIÓN Y REGALOS


function mostrarCumpleanos() {

    document.getElementById("countdown-title").style.display = "none";

    document.getElementById("birthday-content").style.display = "block";

    lanzarConfeti();
}



document.getElementById("next-button").addEventListener("click", () => {
    successPopup.style.display = "none";
    password = "";
    verificando = false;
    actualizarPantalla();
});

// GENERAR CONFETI

function lanzarConfeti() {

    const colores = [
        "#B76E79",
        "#FFD700",
        "#FFB6C1",
        "#FFFFFF",
        "#C8A2C8",
        "#FF69B4"
    ];

    for (let i = 0; i < 100; i++) {

        const confeti = document.createElement("div");

        confeti.className = "confetti";

        confeti.style.left = Math.random() * 100 + "vw";

        confeti.style.backgroundColor =
            colores[Math.floor(Math.random() * colores.length)];

        confeti.style.width = Math.random() * 8 + 5 + "px";
        confeti.style.height = Math.random() * 12 + 5 + "px";

        confeti.style.animationDuration =
            Math.random() * 2 + 2 + "s";

        confeti.style.animationDelay =
            Math.random() * 0.8 + "s";

        document.body.appendChild(confeti);

        setTimeout(() => confeti.remove(), 5000);
    }
}

// ABRIR LOS REGALOS

const regalos = document.querySelectorAll(".gift");

regalos.forEach(regalo => {

    regalo.addEventListener("click", () => {

        const numero = regalo.dataset.gift;

        document.getElementById("birthday-screen").style.display = "none";

        document.getElementById("gift-" + numero).style.display = "flex";

        window.scrollTo(0, 0);

    });

});

// VOLVER A LA PANTALLA PRINCIPAL

const botonesVolver = document.querySelectorAll(".back-button");

botonesVolver.forEach(boton => {

    boton.addEventListener("click", () => {

        document.querySelectorAll(".gift-screen").forEach(pantalla => {

            pantalla.style.display = "none";

        });

        document.getElementById("birthday-screen").style.display = "flex";

        window.scrollTo(0, 0);

    });

});

// ANIMACIÓN PROGRESIVA DE LOS RECUERDOS

if ("IntersectionObserver" in window) {

    const observadorRecuerdos = new IntersectionObserver(
        (elementos) => {

            elementos.forEach(elemento => {

                if (elemento.isIntersecting) {

                    elemento.target.classList.add("visible");

                    observadorRecuerdos.unobserve(elemento.target);

                }

            });

        },
        { threshold: 0.1 }
    );

    document.querySelectorAll(".memory-card").forEach(recuerdo => {

        recuerdo.classList.add("reveal-pending");

        observadorRecuerdos.observe(recuerdo);

    });

}


// BARRA DE PROGRESO

const pantallaLore = document.getElementById("gift-1");
const progresoLore = document.getElementById("lore-progress");
const barraLore = document.getElementById("lore-progress-bar");

function actualizarProgresoLore() {

    const abierto = pantallaLore.style.display === "flex";

    progresoLore.style.display = abierto ? "block" : "none";

    if (!abierto) return;

    const altura = document.documentElement.scrollHeight
        - window.innerHeight;

    const porcentaje = altura > 0
        ? (window.scrollY / altura) * 100
        : 0;

    barraLore.style.width =
        Math.max(0, Math.min(100, porcentaje)) + "%";

}

window.addEventListener("scroll", actualizarProgresoLore);
window.addEventListener("resize", actualizarProgresoLore);
window.addEventListener("load", actualizarProgresoLore);

const observadorPantalla = new MutationObserver(actualizarProgresoLore);

observadorPantalla.observe(pantallaLore, {
    attributes: true,
    attributeFilter: ["style"]
});

pantallaLore.querySelectorAll("img").forEach(imagen => {
    imagen.addEventListener("load", actualizarProgresoLore);
});

// =========================================
// REGALO 02 — FIRMA DEL CONTRATO
// =========================================

const signaturePad = document.getElementById("signature-pad");
const signatureContext = signaturePad.getContext("2d");

const acceptContract = document.getElementById("accept-contract");
const signContract = document.getElementById("sign-contract");

let dibujandoFirma = false;
let firmaRealizada = false;

signatureContext.strokeStyle = "#382E27";
signatureContext.lineWidth = 2.5;
signatureContext.lineCap = "round";
signatureContext.lineJoin = "round";


// OBTENER POSICIÓN DEL DEDO O RATÓN

function obtenerPosicionFirma(evento) {

    const rect = signaturePad.getBoundingClientRect();

    return {
        x: (evento.clientX - rect.left) *
            (signaturePad.width / rect.width),

        y: (evento.clientY - rect.top) *
            (signaturePad.height / rect.height)
    };
}


// COMENZAR A FIRMAR

signaturePad.addEventListener("pointerdown", evento => {

    evento.preventDefault();

    dibujandoFirma = true;

    signaturePad.setPointerCapture(evento.pointerId);

    const posicion = obtenerPosicionFirma(evento);

    signatureContext.beginPath();

    signatureContext.moveTo(posicion.x, posicion.y);

});


// DIBUJAR LA FIRMA

signaturePad.addEventListener("pointermove", evento => {

    if (!dibujandoFirma) return;

    const posicion = obtenerPosicionFirma(evento);

    signatureContext.lineTo(posicion.x, posicion.y);

    signatureContext.stroke();

    firmaRealizada = true;

    comprobarContrato();

});


// TERMINAR DE FIRMAR

function terminarFirma() {

    dibujandoFirma = false;

    signatureContext.closePath();

}

signaturePad.addEventListener("pointerup", terminarFirma);

signaturePad.addEventListener("pointercancel", terminarFirma);

signaturePad.addEventListener("lostpointercapture", terminarFirma);


// BORRAR LA FIRMA

document.getElementById("clear-signature").addEventListener("click", () => {

    signatureContext.clearRect(
        0,
        0,
        signaturePad.width,
        signaturePad.height
    );

    firmaRealizada = false;

    comprobarContrato();

});


// COMPROBAR LAS CONDICIONES

function comprobarContrato() {

    signContract.disabled =
        !(firmaRealizada && acceptContract.checked);

}

acceptContract.addEventListener("change", comprobarContrato);


// RATIFICAR EL CONTRATO

signContract.addEventListener("click", () => {

    if (!firmaRealizada || !acceptContract.checked) return;

    const confirmacion = document.getElementById("contract-success");

    confirmacion.style.display = "block";

    signContract.disabled = true;

    acceptContract.disabled = true;

    signaturePad.style.pointerEvents = "none";

    document.getElementById("clear-signature").disabled = true;

    lanzarConfeti();

    confirmacion.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});

// GUARDAR EL CONTRATO FIRMADO

document.getElementById("save-contract").addEventListener("click", () => {

    document.body.classList.add("printing-contract");

    window.print();

});

window.addEventListener("afterprint", () => {

    document.body.classList.remove("printing-contract");

});

// =========================================
// REGALO 03 — APERTURA DE LA CARTA
// =========================================

const openEnvelope = document.getElementById("open-envelope");
const letterCover = document.getElementById("letter-cover");
const letterContent = document.getElementById("letter-content");
const envelope = document.querySelector(".envelope");

let cartaAbierta = false;

openEnvelope.addEventListener("click", () => {

    if (cartaAbierta) return;

    cartaAbierta = true;

    openEnvelope.disabled = true;

    // Abrir el sobre

    envelope.classList.add("open");

    // Mostrar la carta después de la animación

    setTimeout(() => {

        letterCover.style.display = "none";

        letterContent.style.display = "block";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 2200);

});

// =========================================
// REGALO 04 — MAKE A WISH
// =========================================

const birthdayCake = document.getElementById("birthday-cake");
const blowButton = document.getElementById("blow-button");
const cakeMessage = document.getElementById("cake-message");
const cakeTitle = document.getElementById("cake-title");
const cakeInstruction = document.getElementById("cake-instruction");
const wishReminder = document.getElementById("wish-reminder");
const relightCandles = document.getElementById("relight-candles");

let velasApagadas = false;
const birthdaySong = document.getElementById("birthday-song");

birthdaySong.volume = 0.7;
// SOPLAR LAS VELAS

blowButton.addEventListener("click", () => {

    if (velasApagadas) return;

    velasApagadas = true;

    blowButton.disabled = true;
// Reproducir Happy Birthday

birthdaySong.currentTime = 0;

birthdaySong.play().catch(error => {
    console.warn("No se pudo reproducir la canción:", error);
});
    // Apagar las llamas y generar humo

    birthdayCake.classList.add("blown");

    blowButton.style.display = "none";

    wishReminder.style.display = "none";

    cakeInstruction.textContent = "Wish granted. ♡";

    // Celebración y mensaje final

    setTimeout(() => {

        cakeTitle.textContent = "Happy Birthday!";

        cakeMessage.style.display = "block";

        lanzarConfeti();

        if (document.getElementById("gift-4").style.display === "flex") {
            cakeMessage.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    }, 1200);

});

// VOLVER A ENCENDER LAS VELAS

relightCandles.addEventListener("click", () => {
birthdaySong.pause();
birthdaySong.currentTime = 0;
    velasApagadas = false;

    birthdayCake.classList.remove("blown");

    cakeMessage.style.display = "none";

    blowButton.style.display = "block";

    blowButton.disabled = false;

    wishReminder.style.display = "block";

    cakeTitle.textContent = "Make a Wish";

    cakeInstruction.textContent =
        "Cierra los ojos y pide un deseo.";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
// =========================================
// VOLVER A INTENTAR LA CONTRASEÑA
// =========================================

document.getElementById("retry-button").addEventListener("click", () => {

    window.location.reload();

});

// =========================================
// REGALO 05 — DESBLOQUEO SECRETO
// =========================================

const secretUnlock = document.getElementById("secret-unlock");
const openSecretGift = document.getElementById("open-secret-gift");

// Desbloquear después de soplar las velas

blowButton.addEventListener("click", () => {

    setTimeout(() => {

        secretUnlock.style.display = "block";

    }, 3500);

});

// Entrar en el quinto regalo

openSecretGift.addEventListener("click", () => {

    birthdaySong.pause();
    birthdaySong.currentTime = 0;

    document.querySelectorAll(".gift-screen").forEach(screen => {
        screen.style.display = "none";
    });

    document.getElementById("gift-5").style.display = "flex";

    window.scrollTo(0, 0);

});

// =========================================
// PREMIOS DE LA RULETA
// =========================================

const secretPrizes = [

    {
        icon: "✒️",
        name: "The Ink Wish",
        description: "Un tatuaje a tu elección."
    },

    {
        icon: "💎",
        name: "The Sparkle Wish",
        description: "Un piercing con pendiente incluido."
    },

    {
        icon: "✈️",
        name: "The Mystery Escape",
        description: "Un viaje todo incluido a un destino sorpresa."
    },

    {
        icon: "🏔️",
        name: "The Adrenaline Wish",
        description: "Una experiencia de deporte de aventura."
    },

    {
        icon: "💸",
        name: "The Cash Wish",
        description: "100 euros para gastarlos como quieras."
    }

];

const giftWheel = document.getElementById("gift-wheel");
const spinWheel = document.getElementById("spin-wheel");
const wheelResult = document.getElementById("wheel-result");

let ruletaGirada = false;

// =========================================
// EFECTOS DE SONIDO
// =========================================

let wheelAudioContext;

function iniciarAudioRuleta() {

    try {

        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContextClass) return;

        if (!wheelAudioContext) {
            wheelAudioContext = new AudioContextClass();
        }

        wheelAudioContext.resume().catch(() => {});

    } catch (error) {
        console.warn("Audio no disponible:", error);
    }

}

// Sonido mecánico de cada clic

function sonidoClicRuleta() {

    if (!wheelAudioContext) return;

    const oscillator = wheelAudioContext.createOscillator();
    const gain = wheelAudioContext.createGain();

    oscillator.type = "triangle";

    oscillator.frequency.setValueAtTime(
        950,
        wheelAudioContext.currentTime
    );

    oscillator.frequency.exponentialRampToValueAtTime(
        180,
        wheelAudioContext.currentTime + 0.045
    );

    gain.gain.setValueAtTime(
        0.15,
        wheelAudioContext.currentTime
    );

    gain.gain.exponentialRampToValueAtTime(
        0.001,
        wheelAudioContext.currentTime + 0.05
    );

    oscillator.connect(gain);
    gain.connect(wheelAudioContext.destination);

    oscillator.start();
    oscillator.stop(wheelAudioContext.currentTime + 0.06);

}

// Sonido mágico al descubrir el premio

function sonidoVictoria() {

    if (!wheelAudioContext) return;

    const notas = [523.25, 659.25, 783.99, 1046.50];

    notas.forEach((nota, index) => {

        const oscillator = wheelAudioContext.createOscillator();
        const gain = wheelAudioContext.createGain();

        const inicio =
            wheelAudioContext.currentTime + index * 0.15;

        oscillator.type = "sine";
        oscillator.frequency.value = nota;

        gain.gain.setValueAtTime(0.12, inicio);

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            inicio + 0.5
        );

        oscillator.connect(gain);
        gain.connect(wheelAudioContext.destination);

        oscillator.start(inicio);
        oscillator.stop(inicio + 0.5);

    });

}

// =========================================
// GIRAR LA RULETA
// =========================================

spinWheel.addEventListener("click", () => {

    if (ruletaGirada) return;

    ruletaGirada = true;

    spinWheel.disabled = true;

    spinWheel.textContent = "El destino está decidiendo...";

    iniciarAudioRuleta();

    // Elegir uno de los cinco premios

    const ganador = Math.floor(Math.random() * 5);

    const premio = secretPrizes[ganador];

    // Ocho vueltas completas y posición del premio

    const rotacion = 360 * 8 + (360 - ganador * 72) % 360;

    const movimientoReducido = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const duracion = movimientoReducido ? 200 : 6000;

    giftWheel.style.transform = `rotate(${rotacion}deg)`;

    // Sincronizar los clics con el giro real

    const inicioGiro = performance.now();

    let ultimoSegmento = 0;

    function sincronizarSonido() {

        const transformacion =
            getComputedStyle(giftWheel).transform;

        if (transformacion !== "none") {

            const matriz = new DOMMatrixReadOnly(transformacion);

            const angulo =
                (Math.atan2(matriz.b, matriz.a) *
                180 / Math.PI + 360) % 360;

            const segmento =
                Math.floor((angulo + 36) / 72) % 5;

            if (segmento !== ultimoSegmento) {

                sonidoClicRuleta();

                ultimoSegmento = segmento;

            }

        }

        if (performance.now() - inicioGiro < duracion) {

            requestAnimationFrame(sincronizarSonido);

        }

    }

    sonidoClicRuleta();

    requestAnimationFrame(sincronizarSonido);

    // Revelar el premio

    setTimeout(() => {

        sonidoClicRuleta();

        sonidoVictoria();

        document.getElementById("prize-icon").textContent =
            premio.icon;

        document.getElementById("prize-name").textContent =
            premio.name;

        document.getElementById("prize-description").textContent =
            premio.description;

        spinWheel.textContent = "El destino ha hablado ✦";

        wheelResult.style.display = "block";

        if (document.getElementById("gift-5").style.display === "flex") {

            lanzarConfeti();

            wheelResult.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    }, duracion + 100);

});
