// efecto de carga
window.addEventListener('load', function () {
  var loader = document.getElementById('loader');
  if (loader) {
    setTimeout(function () {
      loader.style.display = 'none';
    }, 1000); // Espera 1 segundo antes de ocultar el contenedor de carga
  }
});


// efecto maquina de escribir
const maquina1 = document.getElementById('maquina-escribir1');
/* const maquina2 = document.getElementById('header-habilidad'); */


const maquinaescribir1 = (text = '', tiempo = 200, etiqueta = '') => {
  let arrayCaracteres = text.split('');
  // console.log(arrayCaracteres);
  etiqueta.innerHTML = ''
  let cont = 0;
  let escribir = setInterval(function () {
    etiqueta.innerHTML += arrayCaracteres[cont]
    cont++
    if (cont === arrayCaracteres.length) {
      clearInterval(escribir)
    }
  }, tiempo);
}

// para que el efecto se ejecute luego que la pagina cargue
window.addEventListener('load', function () {
  maquinaescribir1('hola soy Anyeli Rodríguez editora. Este es mi portafolios donde veras las cosas que hago espero lo disfrutes.', 25, maquina1);

});

// jQuery para el menu
$(document).ready(main);

function main() {
  $('.menu_bar').click(function () {
    var isOpen = $('nav').hasClass('menu-abierto');
    $('nav').stop(true, true).animate({
      left: isOpen ? '-100%' : '0'
    });
    $('nav').toggleClass('menu-abierto', !isOpen);
  });

  // Cerrar el menu al elegir un enlace
  $('nav a').click(function () {
    if ($('nav').hasClass('menu-abierto')) {
      $('nav').stop(true, true).animate({
        left: '-100%'
      });
      $('nav').removeClass('menu-abierto');
    }
  });

  // Evitar que el menu quede abierto al volver a escritorio
  $(window).resize(function () {
    if ($(window).width() > 720 && $('nav').hasClass('menu-abierto')) {
      $('nav').stop(true, true).css('left', '').removeClass('menu-abierto');
    }
  });
}
// -----------

//iconos carrusel
const track = document.getElementById('skillsTrack');
    const container = document.getElementById('carouselContainer');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const tooltip = document.getElementById('skillTooltip');
    const cards = document.querySelectorAll('.skill-card');

    // 1. Configuración de Autoplay hacia la izquierda
    const speed = 1; // Velocidad de desplazamiento (aumenta para mayor velocidad)
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let isPaused = false;

    function autoPlay() {
      if (!isPaused) {
        track.scrollLeft += speed;
        
        // Si llega al final, reinicia el scroll al inicio suavemente
        if (track.scrollLeft >= (track.scrollWidth - track.clientWidth)) {
          track.scrollLeft = 0;
        }
      }
      requestAnimationFrame(autoPlay);
    }

    // Iniciar loop automático (solo si no se prefiere movimiento reducido)
    if (!reduceMotion.matches) {
      requestAnimationFrame(autoPlay);
    }

    // Pausar autoplay cuando el cursor entra al carrusel
    container.addEventListener('mouseenter', () => isPaused = true);
    container.addEventListener('mouseleave', () => isPaused = false);

    // 2. Navegación con Botones
    const stepScroll = 180;
    const scrollBehavior = reduceMotion.matches ? 'auto' : 'smooth';
    prevBtn.addEventListener('click', () => {
      track.scrollBy({ left: -stepScroll, behavior: scrollBehavior });
    });
    nextBtn.addEventListener('click', () => {
      track.scrollBy({ left: stepScroll, behavior: scrollBehavior });
    });

    // 3. Arrastre Manual (Drag & Drop)
    let isDown = false;
    let startX, scrollLeft;

    track.addEventListener('mousedown', (e) => {
      isDown = true;
      startX = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
    });

    track.addEventListener('mouseleave', () => { isDown = false; });
    track.addEventListener('mouseup', () => { isDown = false; });

    track.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - track.offsetLeft;
      const walk = (x - startX) * 1.5;
      track.scrollLeft = scrollLeft - walk;
    });

    // 4. Tooltip Flotante
    cards.forEach(card => {
      card.addEventListener('mouseenter', (e) => {
        const name = card.getAttribute('data-name');
        tooltip.textContent = name;
        tooltip.style.left = `${e.clientX}px`;
        tooltip.style.top = `${e.clientY - 10}px`;
        tooltip.classList.add('active');
      });

      card.addEventListener('mousemove', (e) => {
        tooltip.style.left = `${e.clientX}px`;
        tooltip.style.top = `${e.clientY - 10}px`;
      });

      card.addEventListener('mouseleave', () => {
        tooltip.classList.remove('active');
      });
    });