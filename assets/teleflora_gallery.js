document.addEventListener('DOMContentLoaded', function() {
  const slideGallery = document.querySelector('.slides');
  const slides = slideGallery.querySelectorAll('img');
  const scrollbarThumb = document.querySelector('.thumb');
  const thumbnailsContainer = document.querySelector('.thumbnails');
  const slideCount = slides.length;
  const slideHeight = 545;
  const marginTop = 0;

  const updateActiveThumbnail = (index) => {
    thumbnailsContainer.querySelectorAll('img').forEach(img => {
      img.classList.remove('active');
    });
    thumbnailsContainer.querySelector(`img[data-id="${index}"]`).classList.add('active');
  };

  const scrollThumb = () => {
    const index = Math.floor((slideGallery.scrollTop + slideHeight / 2) / slideHeight);
    const thumbHeight = slideGallery.clientHeight / slideCount; // Altura del thumb proporcional
    scrollbarThumb.style.height = `${thumbHeight}px`;
    scrollbarThumb.style.transform = `translateY(${index * thumbHeight}px)`;
    updateActiveThumbnail(index);
  };

  const scrollToElement = el => {
    const index = parseInt(el.dataset.id, 10);
    slideGallery.scrollTo(0, index * slideHeight + marginTop);
    updateActiveThumbnail(index);
  };

  // Añadir miniaturas al contenedor de miniaturas
  thumbnailsContainer.innerHTML = [...slides]
    .map((slide, i) => `<img src="${slide.src}" data-id="${i}">`)
    .join('');

  // Función para manejar clic en las miniaturas
  thumbnailsContainer.querySelectorAll('img').forEach(el => {
    el.addEventListener('click', () => scrollToElement(el));
  });

  // Función para actualizar la posición del scrollbar
  slideGallery.addEventListener('scroll', e => scrollThumb());

  // Función inicial para actualizar el scrollbar al cargar la página
  scrollThumb();

  // Marcar la primera miniatura como activa al cargar la página
  thumbnailsContainer.querySelector('img').classList.add('active');
});
