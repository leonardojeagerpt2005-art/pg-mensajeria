document.addEventListener('DOMContentLoaded', function() {
 const slides = document.querySelectorAll('.carousel-slide');
 const prevButton = document.querySelector('.prev-button');
 const nextButton = document.querySelector('.next-button');
 let currentIndex = 0;

 function showSlide(index) {
  slides.forEach((slide) => slide.classList.remove('active'));
  slides[(index + slides.length) % slides.length].classList.add('active');
 }

 function nextSlide() {
  currentIndex++;
  showSlide(currentIndex);
 }

 function prevSlide() {
  currentIndex--;
  showSlide(currentIndex);
 }

 if (nextButton) {
  nextButton.addEventListener('click', nextSlide);
 }
 if (prevButton) {
  prevButton.addEventListener('click', prevSlide);
 }

 // Mostrar el primer slide al cargar la página
 showSlide(currentIndex);

 // Opcional: Autoplay del carrusel (cambia de slide cada 3 segundos)
 setInterval(nextSlide, 3000);
});