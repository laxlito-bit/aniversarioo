script.js
// Música
function activarMusica() {
    let iframe = document.getElementById("ytmusic");
    iframe.src = "https://www.youtube.com/embed/7LDf9-SV8mA?autoplay=1&loop=1&playlist=7LDf9-SV8mA";
}

// Frases
const frases = [
    "Eres mi persona favorita ❤️",
    "Gracias por existir en mi vida 💖",
    "Contigo todo es mejor ✨",
    "Eres mi paz en días difíciles 🫶",
    "Te elegiría siempre 💍"
];

document.getElementById("frase").innerText =
    frases[Math.floor(Math.random() * frases.length)];


// Mensajes por emoción
function mensaje(tipo) {
    let texto = "";

    if (tipo === "triste") {
        texto = "Si estás triste, recuerda que siempre estaré contigo ❤️";
    }
    if (tipo === "frustrada") {
        texto = "Respira… eres fuerte y puedes con todo 💪";
    }
    if (tipo === "feliz") {
        texto = "Me encanta verte feliz, eres hermosa así 😊";
    }

    document.getElementById("mensaje").innerText = texto;
}


// Carta
function mostrarCarta() {
    let carta = document.getElementById("carta");

    if (carta.style.display === "none") {
        carta.style.display = "block";
    } else {
        carta.style.display = "none";
    }
}