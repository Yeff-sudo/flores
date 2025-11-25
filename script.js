// Datos de las flores disponibles
const flowers = [
    {
        id: 1,
        emoji: "🌹",
        name: "Rosa Roja",
        meaning: "Amor apasionado y admiración profunda",
        message: "Como una rosa roja, tu amor ilumina cada rincón de mi vida. Eres la belleza que florece en mi jardín."
    },
    {
        id: 2,
        emoji: "🌸",
        name: "Cerezo",
        meaning: "Belleza efímera y renovación",
        message: "Como los pétalos de cerezo, tu presencia es un recordatorio de que la belleza verdadera perdura en el corazón."
    },
    {
        id: 3,
        emoji: "🌺",
        name: "Hibisco",
        meaning: "Pasión y belleza exótica",
        message: "Tu espíritu vibrante y apasionado se asemeja a la flor de hibisco, siempre radiante y llena de vida."
    },
    {
        id: 4,
        emoji: "🌻",
        name: "Girasol",
        meaning: "Alegría y admiración",
        message: "Como un girasol, tu alegría ilumina cada día y tu sonigo es como el sol que guía mi camino."
    },
    {
        id: 5,
        emoji: "🌷",
        name: "Tulipán",
        meaning: "Elegancia y amor perfecto",
        message: "La elegancia con la que te mueves por la vida me recuerda a la gracia de un tulipán, siempre bella y serena."
    },
    {
        id: 6,
        emoji: "💮",
        name: "Flor de Loto",
        meaning: "Pureza y renacimiento",
        message: "Como el loto que emerge del lodo, tu pureza y fortaleza inspiran a todos los que te conocen."
    },
    {
        id: 7,
        emoji: "🏵️",
        name: "Roseta",
        meaning: "Virtud y logros",
        message: "Tu integridad y valores son como una roseta, símbolo de la virtud que defines con cada acción."
    },
    {
        id: 8,
        emoji: "🥀",
        name: "Rosa Negra",
        meaning: "Lo que te molesta",
        message: "A veces, como esta rosa negra, hay cosas que me molestan. "
    },
    {
        id: 9,
        emoji: "💐",
        name: "Ramillee",
        meaning: "Gratitud y celebración",
        message: "Cada momento a tu lado es un ramo de alegrías, como este ramillee que celebra la dicha de conocerte."
    },
    {
        id: 10,
        emoji: "💠",
        name: "Flor de Diamante",
        meaning: "Ojos hermosos",
        message: "Tus ojos son como flores de diamante que reflejan la luz más pura. En ellos puedo ver todo un universo de bondad y belleza que me hipnotiza cada día."
    }
];

// Variables globales
let selectedFlowers = [];
const flowerGrid = document.getElementById('flowerGrid');
const bouquetDisplay = document.getElementById('bouquetDisplay');
const messageContainer = document.getElementById('messageContainer');
const createBouquetBtn = document.getElementById('createBouquet');
const resetBouquetBtn = document.getElementById('resetBouquet');

// Inicializar la cuadrícula de flores
function initializeFlowerGrid() {
    flowers.forEach(flower => {
        const flowerElement = document.createElement('div');
        flowerElement.className = 'flower-option';
        flowerElement.innerHTML = `
            <div class="flower-emoji">${flower.emoji}</div>
            <div class="flower-name">${flower.name}</div>
        `;
        
        flowerElement.addEventListener('click', () => toggleFlowerSelection(flower.id, flowerElement));
        flowerGrid.appendChild(flowerElement);
    });
}

// Alternar selección de flor
function toggleFlowerSelection(flowerId, element) {
    const index = selectedFlowers.indexOf(flowerId);
    
    if (index === -1) {
        // Agregar flor seleccionada
        selectedFlowers.push(flowerId);
        element.classList.add('selected');
    } else {
        // Quitar flor seleccionada
        selectedFlowers.splice(index, 1);
        element.classList.remove('selected');
    }
    
    updateBouquetPreview();
}

// Actualizar vista previa del ramo
function updateBouquetPreview() {
    bouquetDisplay.innerHTML = '';
    
    if (selectedFlowers.length === 0) {
        bouquetDisplay.innerHTML = '<p class="placeholder">Selecciona flores para crear tu ramo especial</p>';
        return;
    }
    
    selectedFlowers.forEach(flowerId => {
        const flower = flowers.find(f => f.id === flowerId);
        const flowerElement = document.createElement('div');
        flowerElement.className = 'bouquet-flower';
        flowerElement.textContent = flower.emoji;
        bouquetDisplay.appendChild(flowerElement);
    });
}

// Crear mensaje del ramo
function createBouquetMessage() {
    if (selectedFlowers.length === 0) {
        alert('Por favor selecciona al menos una flor para crear tu ramo.');
        return;
    }
    
    // Obtener las flores seleccionadas
    const selectedFlowerObjects = selectedFlowers.map(id => flowers.find(f => f.id === id));
    
    // Crear mensaje combinado
    let messageHTML = `
        <h3 class="message-title">Mensaje Especial para Paula</h3>
        <div class="message-content">
    `;
    
    // Agregar mensajes de cada flor
    selectedFlowerObjects.forEach(flower => {
        messageHTML += `<p>${flower.message}</p>`;
    });
    
    // Mensaje final personalizado basado en las flores seleccionadas
    if (selectedFlowerObjects.some(f => f.id === 10)) {
        messageHTML += `<p><strong>Tus ojos son tu cualidad más hermosa, reflejan la profundidad de tu alma y la bondad de tu corazón.</strong></p>`;
    }
    
    if (selectedFlowerObjects.some(f => f.id === 8)) {
        messageHTML += `<p><strong>Incluso en tus momentos de molestia, tu autenticidad brilla y demuestra tu fortaleza interior.</strong></p>`;
    }
    
    messageHTML += `<p>✨ Eres una persona extraordinaria y este ramo es solo un pequeño reflejo de todo lo que significas. ✨</p>`;
    messageHTML += `</div>`;
    
    // Mostrar el mensaje
    messageContainer.innerHTML = messageHTML;
    messageContainer.style.display = 'block';
    
    // Desplazarse suavemente al mensaje
    messageContainer.scrollIntoView({ behavior: 'smooth' });
}

// Reiniciar ramo
function resetBouquet() {
    selectedFlowers = [];
    
    // Quitar selección de todas las flores
    document.querySelectorAll('.flower-option').forEach(element => {
        element.classList.remove('selected');
    });
    
    // Restablecer vista previa
    updateBouquetPreview();
    
    // Ocultar mensaje
    messageContainer.style.display = 'none';
}

// Event listeners
createBouquetBtn.addEventListener('click', createBouquetMessage);
resetBouquetBtn.addEventListener('click', resetBouquet);

// Inicializar la aplicación cuando se carga la página
document.addEventListener('DOMContentLoaded', initializeFlowerGrid);