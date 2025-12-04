// Hardcoded Data
const smallCollection = [
    'diseño1.jpg', 'diseño2.jpg', 'diseño3.jpg', 'diseño4.jpg',
    'diseño5.jpg', 'diseño6.jpg', 'diseño7.jpg'
];

const largeCollection = [
    'diseño1.jpg', 'diseño2.jpg', 'diseño3.jpg', 'diseño4.jpg',
    'diseño5.jpg', 'diseño6.jpg', 'diseño7.jpg', 'diseño8.jpg'
];

const CONFIG = {
    pathSmall: 'img_diseños/25x25',
    pathLarge: 'img_diseños/30x30 y 25x35',
    priceSmall: '$110.000 COP',
    priceLarge: '$120.000 COP',
    phone: '573042063327'
};

// DOM Elements
const galleryGrid = document.getElementById('gallery-grid');
const modal = document.getElementById('purchase-modal');
const orderForm = document.getElementById('order-form');

// Init
document.addEventListener('DOMContentLoaded', () => {
    if (galleryGrid) {
        // Render both collections initially
        renderCollection(smallCollection, CONFIG.pathSmall, 'Colección 25x25', CONFIG.priceSmall, 'small');
        renderCollection(largeCollection, CONFIG.pathLarge, 'Colección Mixta', CONFIG.priceLarge, 'large');

        // Setup Filters
        setupFilters();
    }
});

// Render Function
function renderCollection(images, path, collectionName, price, category) {
    images.forEach(img => {
        const name = img.split('.')[0];

        const card = document.createElement('div');
        card.className = `break-inside-avoid group relative bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-manda-accent/50 transition-all duration-500 gallery-item`;
        card.setAttribute('data-category', category);

        card.innerHTML = `
            <div class="relative overflow-hidden">
                <img src="${path}/${img}" alt="${name}" class="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy">
                
                <!-- Hover Overlay -->
                <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center">
                    <h3 class="font-serif font-bold text-white text-lg mb-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">${name}</h3>
                    <p class="text-xs text-manda-accent font-bold mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">${price}</p>
                    
                    <button onclick="openModal('${name}', '${collectionName}', '${price}', '${path}/${img}')" 
                            class="bg-white text-black hover:bg-manda-accent hover:text-white font-bold py-2 px-6 rounded-full transform scale-90 group-hover:scale-100 transition-all duration-300 shadow-lg">
                        Adquirir
                    </button>
                </div>
            </div>
        `;

        galleryGrid.appendChild(card);
    });
}

function setupFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    const items = document.querySelectorAll('.gallery-item');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            buttons.forEach(b => {
                b.classList.remove('bg-manda-accent', 'shadow-lg', 'scale-105');
                b.classList.add('bg-white/5', 'hover:bg-white/10');
            });

            // Add active class to clicked
            btn.classList.remove('bg-white/5', 'hover:bg-white/10');
            btn.classList.add('bg-manda-accent', 'shadow-lg', 'scale-105');

            const filter = btn.getAttribute('data-filter');

            items.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// Modal Logic
window.openModal = function (name, collection, price, src) {
    document.getElementById('modal-img').src = src;
    document.getElementById('modal-title').innerText = name;
    document.getElementById('modal-collection').innerText = collection;
    document.getElementById('modal-price').innerText = price;

    document.getElementById('hidden-name').value = name;
    document.getElementById('hidden-price').value = price;

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

window.closeModal = function () {
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// Form Handler
if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('hidden-name').value;
        const price = document.getElementById('hidden-price').value;
        const city = document.getElementById('city').value;
        const country = document.getElementById('country').value;
        const finish = document.getElementById('finish').value;
        const qty = document.getElementById('quantity').value;
        const notes = document.getElementById('notes').value;

        // Message Construction
        const message = `Hola Manda! 🎻 Me enamoré de la obra *${name}* de la colección *${document.getElementById('modal-collection').innerText}*.
        
Precio: *${price}*
Mis datos:
📍 ${city}, ${country}
🖼 Acabado: ${finish}
📦 Cantidad: ${qty}
📝 Dedicatoria: ${notes}`;

        const url = `https://api.whatsapp.com/send?phone=${CONFIG.phone}&text=${encodeURIComponent(message)}`;

        window.open(url, '_blank');
        closeModal();
    });
}
