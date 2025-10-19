// ===== MENÚ HAMBURGUESA =====
const hamburger = document.getElementById('hamburger');
const sideNav = document.getElementById('sideNav');

hamburger.addEventListener('click', () => {
  sideNav.classList.toggle('active');
  hamburger.classList.toggle('open');
});

// ===== CARRUSEL AUTOMÁTICO =====
let slideIndex = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
    dots[i].classList.toggle('active', i === index);
  });
}

function nextSlideAuto() {
  slideIndex = (slideIndex + 1) % slides.length;
  showSlide(slideIndex);
}

function currentSlide(index) {
  slideIndex = index;
  showSlide(slideIndex);
}

setInterval(nextSlideAuto, 3000); // Cambia cada 3 segundos

// ===== MODAL DE PRODUCTOS =====
const modal = document.getElementById('modalDetalle');
const modalImg = document.getElementById('imagenDetalle');
const modalNombre = document.getElementById('nombreDetalle');
const modalDescripcion = document.getElementById('descripcionDetalle');
const cerrarModal = document.querySelector('.cerrar');
const productos = document.querySelectorAll('.tarjeta-producto');

productos.forEach(producto => {
  producto.addEventListener('click', () => {
    modal.style.display = 'flex';
    modalImg.src = producto.dataset.imagen;
    modalNombre.textContent = producto.dataset.nombre;
    modalDescripcion.textContent = producto.dataset.descripcion;
  });
});

cerrarModal.addEventListener('click', () => {
  modal.style.display = 'none';
});

window.addEventListener('click', e => {
  if (e.target === modal) modal.style.display = 'none';
});

// ===== AÑO AUTOMÁTICO EN FOOTER =====
document.getElementById('year').textContent = new Date().getFullYear();
