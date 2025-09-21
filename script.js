document.addEventListener('DOMContentLoaded', () => {
  const overlay = document.getElementById('overlay');
  const dedicatoria = document.getElementById('dedicatoria');

  // 1️⃣ Mostrar primero la dedicatoria
  setTimeout(() => {
    dedicatoria.classList.add('active');
  }, 1000); // aparece al 1s

  // 2️⃣ Luego mostrar el mensaje después de 4s
  setTimeout(() => {
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
  }, 4000);

  // 🌼 Flor amarilla SVG
  const yellowFlowerSVG = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72">
      <circle cx="36" cy="12" r="10" fill="#FFD700"/>
      <circle cx="36" cy="60" r="10" fill="#FFD700"/>
      <circle cx="12" cy="36" r="10" fill="#FFD700"/>
      <circle cx="60" cy="36" r="10" fill="#FFD700"/>
      <circle cx="18" cy="18" r="10" fill="#FFD700"/>
      <circle cx="54" cy="18" r="10" fill="#FFD700"/>
      <circle cx="18" cy="54" r="10" fill="#FFD700"/>
      <circle cx="54" cy="54" r="10" fill="#FFD700"/>
      <circle cx="36" cy="36" r="12" fill="#DAA520"/>
    </svg>
  `;

  function createFlower() {
    const f = document.createElement('div');
    f.className = 'flower';
    f.innerHTML = yellowFlowerSVG;

    // tamaño aleatorio
    const size = 24 + Math.random() * 28;
    f.style.width = size + 'px';
    f.style.height = size + 'px';

    // posición horizontal aleatoria
    f.style.left = Math.random() * (window.innerWidth - size) + 'px';

    // duración de caída y giro
    const fallDuration = 3 + Math.random() * 5;
    const spinDuration = 2 + Math.random() * 3;
    f.style.setProperty('--fallDuration', fallDuration + 's');
    f.style.setProperty('--spinDuration', spinDuration + 's');

    document.body.appendChild(f);

    setTimeout(() => f.remove(), fallDuration * 1000 + 500);
  }

  // Lanzar flores constantemente
  setInterval(createFlower, 500);
});


document.addEventListener('DOMContentLoaded', () => {
  const heartsContainer = document.querySelector('.hearts');
  const colors = ["rojo", "rosado", "dorado"];

  function createHeart() {
    const heart = document.createElement('span');
    heart.classList.add('heart', colors[Math.floor(Math.random()*colors.length)]);

    // Posición inicial aleatoria dentro de la caja
    heart.style.left = Math.random() * 100 + "%";
    heart.style.top = Math.random() * 100 + "%";

    // Duración aleatoria
    const duration = 6 + Math.random() * 4;
    heart.style.setProperty('--dur', duration + "s");

    heartsContainer.appendChild(heart);

    // Remover después de la animación
    setTimeout(() => heart.remove(), duration * 1000);
  }

  // Crear corazones cada 800ms
  setInterval(createHeart, 800);
});
