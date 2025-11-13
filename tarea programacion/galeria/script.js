// Datos de las imágenes para la galería de BTS
const galleryData = [
    {
        id: 1,
        title: "BTS - Butter Photoshoot",
        image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8QlRTfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
        description: "Sesión fotográfica para el exitoso sencillo 'Butter' con looks elegantes.",
        likes: 125
    },
    {
        id: 2,
        title: "BTS - Dynamite Concept",
        image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fEJUU3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
        description: "Concepto retro y colorido para el hit 'Dynamite', inspirado en los años 70.",
        likes: 98
    },
    {
        id: 3,
        title: "BTS - MOTS:7 Album Shoot",
        image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fEJUU3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
        description: "Sesión para el álbum 'Map of the Soul: 7' con conceptos filosóficos y artísticos.",
        likes: 156
    },
    {
        id: 4,
        title: "BTS - BE Deluxe Edition",
        image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8QlRTfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
        description: "Fotografías íntimas y caseras para el álbum 'BE' creado durante la pandemia.",
        likes: 142
    },
    {
        id: 5,
        title: "BTS - Love Yourself Era",
        image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8QlRTfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
        description: "Sesión para la serie 'Love Yourself' con mensajes de autoaceptación y amor propio.",
        likes: 113
    },
    {
        id: 6,
        title: "BTS - Wings Concept Photos",
        image: "https://images.unsplash.com/photo-1511735111819-9a3f7709049c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fEJUU3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
        description: "Concepto oscuro y literario para el álbum 'Wings' inspirado en 'Demian' de Hermann Hesse.",
        likes: 134
    },
    
];

// Variables globales
let galleryContainer;
let imageModal;
let modalImage;
let modalTitle;
let closeModal;
let backToTop;

// Inicialización cuando el DOM está cargado
document.addEventListener('DOMContentLoaded', function() {
    inicializarGaleria();
});

function inicializarGaleria() {
    // Obtener elementos del DOM
    galleryContainer = document.getElementById('gallery');
    imageModal = document.getElementById('imageModal');
    modalImage = document.getElementById('modalImage');
    modalTitle = document.getElementById('modalTitle');
    closeModal = document.getElementById('closeModal');
    backToTop = document.getElementById('backToTop');
    
    // Generar las tarjetas de la galería
    generarTarjetasGaleria();
    
    // Configurar eventos con delegación
    configurarDelegacionEventos();
    
    // Configurar eventos del modal
    configurarEventosModal();
    
    // Configurar evento scroll
    configurarEventoScroll();
}

// Generar las tarjetas de la galería
function generarTarjetasGaleria() {
    galleryData.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        card.dataset.id = item.id;
        
        card.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="card-img">
            <div class="card-content">
                <h3 class="card-title">${item.title}</h3>
                <p class="card-description">${item.description}</p>
                <div class="card-actions">
                    <button class="like-btn" data-id="${item.id}">
                        ♥ <span class="like-count">${item.likes}</span>
                    </button>
                    <button class="delete-btn" data-id="${item.id}">×</button>
                </div>
            </div>
        `;
        
        galleryContainer.appendChild(card);
    });
}

// Configurar delegación de eventos
function configurarDelegacionEventos() {
    // Delegación de eventos para el contenedor de la galería
    galleryContainer.addEventListener('click', function(event) {
        const target = event.target;
        
        // Manejar clic en botón "Me gusta"
        if (target.classList.contains('like-btn') || target.parentElement.classList.contains('like-btn')) {
            event.stopPropagation(); // Prevenir event bubbling
            const likeBtn = target.classList.contains('like-btn') ? target : target.parentElement;
            manejarMeGusta(likeBtn);
        }
        
        // Manejar clic en botón "Eliminar"
        if (target.classList.contains('delete-btn')) {
            event.stopPropagation(); // Prevenir event bubbling
            manejarEliminar(target);
        }
        
        // Manejar clic en la imagen (para abrir modal)
        if (target.classList.contains('card-img')) {
            // No prevenimos el bubbling aquí para permitir otros eventos
            abrirModalImagen(target);
        }
    });
    
    // Eventos de doble clic en imágenes
    galleryContainer.addEventListener('dblclick', function(event) {
        if (event.target.classList.contains('card-img')) {
            event.stopPropagation(); // Prevenir event bubbling
            abrirModalImagen(event.target);
        }
    });
    
    // Eventos mouseover/mouseout para mostrar/ocultar descripción
    galleryContainer.addEventListener('mouseover', function(event) {
        if (event.target.classList.contains('card')) {
            // La descripción se muestra con CSS :hover, pero podríamos añadir lógica adicional aquí
        }
    });
    
    galleryContainer.addEventListener('mouseout', function(event) {
        if (event.target.classList.contains('card')) {
            // La descripción se oculta con CSS :hover, pero podríamos añadir lógica adicional aquí
        }
    });
}

// Manejar el botón "Me gusta"
function manejarMeGusta(likeBtn) {
    const cardId = likeBtn.dataset.id;
    const likeCount = likeBtn.querySelector('.like-count');
    
    // Alternar estado de "me gusta"
    likeBtn.classList.toggle('liked');
    
    // Actualizar contador
    if (likeBtn.classList.contains('liked')) {
        likeCount.textContent = parseInt(likeCount.textContent) + 1;
    } else {
        likeCount.textContent = parseInt(likeCount.textContent) - 1;
    }
    
    // Podríamos actualizar los datos en galleryData aquí
    const itemIndex = galleryData.findIndex(item => item.id == cardId);
    if (itemIndex !== -1) {
        if (likeBtn.classList.contains('liked')) {
            galleryData[itemIndex].likes += 1;
        } else {
            galleryData[itemIndex].likes -= 1;
        }
    }
}

// Manejar el botón "Eliminar"
function manejarEliminar(deleteBtn) {
    const cardId = deleteBtn.dataset.id;
    const card = document.querySelector(`.card[data-id="${cardId}"]`);
    
    // Animación de eliminación
    card.style.transform = 'scale(0.8)';
    card.style.opacity = '0';
    
    setTimeout(() => {
        card.remove();
        
        // También eliminar de los datos (opcional)
        const itemIndex = galleryData.findIndex(item => item.id == cardId);
        if (itemIndex !== -1) {
            galleryData.splice(itemIndex, 1);
        }
    }, 300);
}

// Abrir modal con imagen ampliada
function abrirModalImagen(imgElement) {
    const card = imgElement.closest('.card');
    const cardId = card.dataset.id;
    const item = galleryData.find(item => item.id == cardId);
    
    if (item) {
        modalImage.src = item.image;
        modalImage.alt = item.title;
        modalTitle.textContent = item.title;
        imageModal.classList.add('active');
        
        // Prevenir scroll del body cuando el modal está abierto
        document.body.style.overflow = 'hidden';
    }
}

// Configurar eventos del modal
function configurarEventosModal() {
    // Cerrar modal con el botón X
    closeModal.addEventListener('click', function() {
        cerrarModal();
    });
    
    // Cerrar modal al hacer clic fuera de la imagen
    imageModal.addEventListener('click', function(event) {
        if (event.target === imageModal) {
            cerrarModal();
        }
    });
    
    // Cerrar modal con la tecla Escape
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && imageModal.classList.contains('active')) {
            cerrarModal();
        }
    });
}

// Cerrar modal
function cerrarModal() {
    imageModal.classList.remove('active');
    
    // Restaurar scroll del body
    document.body.style.overflow = 'auto';
}

// Configurar evento scroll
function configurarEventoScroll() {
    window.addEventListener('scroll', function() {
        // Mostrar u ocultar botón "Volver arriba"
        if (window.scrollY > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    // Configurar clic en botón "Volver arriba"
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}