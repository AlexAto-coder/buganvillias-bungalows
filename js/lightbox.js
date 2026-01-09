const imagenes = document.querySelectorAll('.img-galeria');
const imagenLight = document.querySelector('.agregar-imagen');
const contenedorLight = document.querySelector('.imagen-light');
const closeLight = document.querySelector('.close');
const hamburger = document.querySelector('.hamburger');

imagenes.forEach(imagen => {
    imagen.addEventListener('click', () => {
        imagenLight.src = imagen.src;
        contenedorLight.classList.add('show');
        imagenLight.classList.add('showImage');
        hamburger.classList.add('hide-hamburger');
    });
});

closeLight.addEventListener('click', () => {
    contenedorLight.classList.remove('show');
    imagenLight.classList.remove('showImage');
    hamburger.classList.remove('hide-hamburger');
});

contenedorLight.addEventListener('click', (e) =>{
    if(e.target !== imagenesLight){
        contenedorLight.classList.toggle('show')
        imagenesLight.classList.toggle('showImage')
        hamburguer1.style.opacity = '1'
    }
})

let aparecerImagen = (imagen) =>{
    imagenesLight.src = imagen
    contenedorLight.classList.toggle('show')
    imagenesLight.classList.toggle('.showImage')
     hamburguer1.style.opacity = '0'
}