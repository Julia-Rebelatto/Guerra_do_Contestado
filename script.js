function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleInfo() {
  const info = document.getElementById("extraInfo");
  if (info.style.display === "none") {
    info.style.display = "block";
  } else {
    info.style.display = "none";
  }
}


document.addEventListener('DOMContentLoaded', function () {
  const carrossel = document.querySelector('#carrosselImagens');
  const bootstrapCarousel = new bootstrap.Carousel(carrossel, {
      interval: 3000, 
      ride: 'carousel', 
      pause: 'hover',  
      wrap: true        
  });

  document.getElementById('topBtn')?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

function mostrarAutores() {

  const autoresDiv = document.getElementById('autores');

  if (autoresDiv.style.display === "none") {
      autoresDiv.style.display = "block";
  } else {
      autoresDiv.style.display = "none";
  }
}


