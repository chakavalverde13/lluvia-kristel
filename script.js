const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
let particlesArray = [];

// Establece el tamaño del canvas al tamaño de la ventana
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Un arreglo de frases que se mostrarán en la animación
const phrases = [
   "Eres hermosa",
    "Me encantas",
    "Amo tu sonrisa",
    "Eres increíble",
    "Enamorado de ti",
    "Tienes un corazon hermoso",
    "Amo tus ojos",
    "Por ti haría cualquier cosa",
    "💜",
    "❤️‍🔥", 
    "😍",
    "🌹",
    "🌸",
    "🌸",
    "🌸",
    "💜",
    "Brillas mas que las estrellas",
];

// Constructor para crear cada "partícula" (frase)
class Particle {
    constructor() {
        this.text = phrases[Math.floor(Math.random() * phrases.length)];
        this.x = Math.random() * canvas.width;
        this.y = -50; // Inicia la frase fuera de la pantalla, arriba
        this.speedY = Math.random() * 1.5 + 1.5; // Velocidad de caída
        this.font_size = Math.random() * 15 + 15; // Tamaño del texto
    }
    // Método para mover la frase
    update() {
        this.y += this.speedY; // La frase "cae"
    }
    // Método para dibujar la frase
    draw() {
        ctx.font = `${this.font_size}px Arial`;
        ctx.fillStyle = `white`; // Color de la frase
        ctx.fillText(this.text, this.x, this.y);
    }
}

// Función para crear partículas
function createParticles() {
    // Añade una nueva partícula
    particlesArray.push(new Particle());
}

// Llama a la función una vez para generar la primera frase
createParticles();

// Bucle principal de la animación
function animate() {
    ctx.fillStyle = 'purple'; // Fondo de color sólido
    ctx.fillRect(0, 0, canvas.width, canvas.height); // Limpia el canvas con el fondo
    
    // Si la cantidad de partículas es menor a 50, crea una nueva cada pocos frames
    if (particlesArray.length < 50) {
        createParticles();
    }
    
    // Dibuja y actualiza cada partícula
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
    }
    
    // Elimina las partículas que salieron de la pantalla por la parte de abajo
    particlesArray = particlesArray.filter(p => p.y < canvas.height);
    
    requestAnimationFrame(animate);
}

// Inicia la animación
animate();