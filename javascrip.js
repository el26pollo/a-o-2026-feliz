// Generar confeti dinámico
const contenedor = document.getElementById("confeti");

// Función para generar un lote de confeti
function crearConfeti() {
    for (let i = 0; i < 50; i++) {
        const confeti = document.createElement("div");
        confeti.classList.add("confetti-piece");

        // Posición aleatoria en el ancho de la pantalla
        confeti.style.left = Math.random() * 100 + "vw";

        // Color aleatorio vibrante
        confeti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;

        // Duración de la animación aleatoria
        confeti.style.animationDuration = (Math.random() * 3 + 2) + "s";

        contenedor.appendChild(confeti);

        // Eliminar confeti después de terminar animación
        setTimeout(() => confeti.remove(), 5000);
    }
}

// Llama a la función para crear confeti cada segundo
setInterval(crearConfeti, 1000);

