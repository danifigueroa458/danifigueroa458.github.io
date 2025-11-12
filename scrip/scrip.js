// Espera a que el DOM esté cargado
document.addEventListener("DOMContentLoaded", function() {
    
    // (Aquí va tu código anterior del 'sticky header')

    // --- LÓGICA DEL SLIDER ---
    const track = document.querySelector('.slider-track');
    // Si no existe el slider en la página, no ejecuta el código.
    if (!track) return; 

    const slides = Array.from(track.children);
    const nextButton = document.getElementById('slider-btn-next');
    const prevButton = document.getElementById('slider-btn-prev');
    const dotsNav = document.getElementById('slider-dots');

    // 1. Crear los puntos de paginación dinámicamente
    slides.forEach((slide, index) => {
        const dot = document.createElement('button');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active'); // Activa el primer punto
        
        dot.addEventListener('click', e => {
            goToSlide(index);
            resetAutoplay(); // Reinicia el autoplay si el usuario interactúa
        });
        dotsNav.appendChild(dot);
    });

    const dots = Array.from(dotsNav.children);
    const slideWidth = slides[0].getBoundingClientRect().width;
    let currentIndex = 0;
    let autoplayInterval;

    // Función principal para mover el slider
    const goToSlide = (targetIndex) => {
        // Manejo de loop (si llega al final, vuelve al inicio)
        if (targetIndex < 0) {
            targetIndex = slides.length - 1;
        } else if (targetIndex >= slides.length) {
            targetIndex = 0;
        }

        // Mueve el 'track' usando CSS Transform
        track.style.transform = 'translateX(-' + (slideWidth * targetIndex) + 'px)';
        
        // Actualiza el punto activo (Visibilidad del estado)
        dots[currentIndex].classList.remove('active');
        dots[targetIndex].classList.add('active');
        
        currentIndex = targetIndex;
    };

    // Función para el autoplay
    const startAutoplay = () => {
        autoplayInterval = setInterval(() => {
            goToSlide(currentIndex + 1);
        }, 3000); // Cambia cada 3 segundos (3000ms)
    };

    // Función para reiniciar el autoplay (si el usuario usa los botones)
    const resetAutoplay = () => {
        clearInterval(autoplayInterval);
        startAutoplay();
    };

    // 2. Event Listeners para los botones
    nextButton.addEventListener('click', () => {
        goToSlide(currentIndex + 1);
        resetAutoplay();
    });

    prevButton.addEventListener('click', () => {
        goToSlide(currentIndex - 1);
        resetAutoplay();
    });

    // 3. (Opcional) Ajustar el ancho si la ventana cambia de tamaño
    window.addEventListener('resize', () => {
        // Recalcula el ancho y reajusta la posición (evita bugs de layout)
        const newSlideWidth = slides[0].getBoundingClientRect().width;
        track.style.transform = 'translateX(-' + (newSlideWidth * currentIndex) + 'px)';
    });

    // 4. Iniciar el autoplay
    startAutoplay();
});


// Espera a que el DOM esté cargado
document.addEventListener("DOMContentLoaded", function() {
    
    // (Aquí va tu código anterior del 'sticky header' y 'slider')

    // --- LÓGICA DE APARICIÓN (Intersection Observer) ---
    
    // 1. Selecciona todos los elementos que quieres animar
    const elementsToFadeIn = document.querySelectorAll('.fade-in-element');

    if (elementsToFadeIn.length > 0) {
        
        // 2. Opciones para el observador
        const observerOptions = {
            root: null, // Observa en relación al viewport
            rootMargin: '0px',
            threshold: 0.2 // Se activa cuando el 20% del elemento es visible
        };

        // 3. El Callback (qué hacer cuando se ve el elemento)
        const fadeInCallback = (entries, observer) => {
            entries.forEach(entry => {
                // Si el elemento está en pantalla
                if (entry.isIntersecting) {
                    // Añade la clase que activa la animación CSS
                    entry.target.classList.add('is-visible');
                    
                    // (Opcional) Deja de observar este elemento para que no anime de nuevo
                    observer.unobserve(entry.target);
                }
            });
        };

        // 4. Crea el Observador
        const fadeInObserver = new IntersectionObserver(fadeInCallback, observerOptions);

        // 5. "Observa" cada uno de los elementos
        elementsToFadeIn.forEach(el => {
            fadeInObserver.observe(el);
        });
    }
});