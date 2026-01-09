const expertImages = document.querySelectorAll('.cont-expert img');
const lightbox = document.querySelector('.imagen-light');
const lightImage = document.querySelector('.agregar-imagen');
const closeBtn = document.querySelector('.close');

/* Abrir imagen */
expertImages.forEach(img => {
    img.addEventListener('click', () => {
        lightbox.classList.add('show');
        lightImage.classList.add('showImage');
        lightImage.src = img.src;
    });
});

/* Cerrar con botón */
closeBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // 🔑 evita conflictos
    cerrarLightbox();
});

/* Cerrar al hacer click fuera de la imagen */
lightbox.addEventListener('click', (e) => {
    if (e.target !== lightImage) {
        cerrarLightbox();
    }
});

/* Función cerrar */
function cerrarLightbox() {
    lightbox.classList.remove('show');
    lightImage.classList.remove('showImage');
}
