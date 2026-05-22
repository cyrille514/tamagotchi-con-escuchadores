// Configuración inicial de las estadísticas del Tamagotchi
const stats = {
    felicidad: 9,
    salud: 7,
    limpieza: 9,
    energia: 5
};

const MAX_STAT = 10;

// 1. Función flecha para renderizar los soles en la interfaz visual
const modificarInterface = () => {
    for (const key in stats) {
        const conteneur = document.getElementById(`jauge-${key}`);
        if (conteneur) {
            conteneur.innerHTML = '☀️'.repeat(stats[key]);
        }
    }
};

// 2. Función flecha matemática para limitar los soles entre 0 y 10
const modificarStat = (nom, valeur) => {
    stats[nom] = Math.max(0, Math.min(MAX_STAT, stats[nom] + valeur));
};

// 3. Función flecha para enlazar los eventos clic a los botones
const configurarEscuchadores = () => {
    const imagenPatoso = document.getElementById('imagen-patoso');

    // Escuchador del botón Duchar
    document.getElementById("btn-duchar").addEventListener("click", () => {
        imagenPatoso.src = 'duchar.jpg';
        modificarStat('limpieza', 3);
        modificarStat('felicidad', -1);
        modificarInterface();
    });

    // Escuchador del botón Alimentar
    document.getElementById("btn-alimentar").addEventListener("click", () => {
        imagenPatoso.src = 'alimentar.jpg';
        modificarStat('energia', 2);
        modificarStat('felicidad', 2);
        modificarStat('limpieza', -1);
        modificarInterface();
    });

    // Escuchador del botón Jugar
    document.getElementById("btn-jugar").addEventListener("click", () => {
        imagenPatoso.src = 'jugar.png';
        modificarStat('felicidad', 2);
        modificarStat('energia', -2);
        modificarStat('limpieza', -1);
        modificarInterface();
    });

    // Escuchador del botón Dormir
    document.getElementById("btn-dormir").addEventListener("click", () => {
        imagenPatoso.src = 'dormir.jpg';
        modificarStat('energia', 4);
        modificarStat('felicidad', -2);
        modificarInterface();
    });

    // Escuchador del botón Reprender
    document.getElementById("btn-reprender").addEventListener("click", () => {
        imagenPatoso.src = 'reprender.jpg';
        modificarStat('felicidad', -2);
        modificarStat('salud', 1);
        modificarInterface();
    });

    // Escuchador del botón Acariciar
    document.getElementById("btn-acariciar").addEventListener("click", () => {
        imagenPatoso.src = 'acariciar.jpg';
        modificarStat('felicidad', 1);
        modificarInterface();
    });
};

// 4. Escuchador maestro: Inicializa la interfaz y las acciones al cargar la página
document.addEventListener("DOMContentLoaded", () => {
    modificarInterface();       // Dibuja los soles iniciales
    configurarEscuchadores();   // Activa los escuchadores de los botones
});
