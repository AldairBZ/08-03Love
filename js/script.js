const canvas = document.getElementById("fondo");
const ctx = canvas.getContext("2d");

let W, H;

function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}

window.addEventListener("resize", resize);
resize();

/* estrellas */
const stars = Array.from({ length: 80 }, () => ({
  x: Math.random() * W,
  y: Math.random() * H,
  r: Math.random() * 1.5 + 0.3,
  alpha: Math.random(),
  speed: Math.random() * 0.02,
}));

function drawStars() {
  stars.forEach((s) => {
    s.alpha += s.speed;
    if (s.alpha > 1 || s.alpha < 0) s.speed *= -1;
    ctx.globalAlpha = s.alpha;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
}

/* corazones */
const heartImg = new Image();
heartImg.src = "img/corazon.png";

const hearts = [];

for (let i = 0; i < 25; i++) {
  hearts.push({
    x: Math.random() * W,
    y: H + Math.random() * 300,
    speed: Math.random() * 0.8 + 0.3,
    size: 40,
  });
}

function drawHearts() {
  hearts.forEach((h) => {
    h.y -= h.speed;
    ctx.drawImage(heartImg, h.x, h.y, h.size, h.size);
    if (h.y < -50) {
      h.y = H + 100;
      h.x = Math.random() * W;
    }
  });
}

/* efecto agua (ripples) */
const ripples = [];

document.addEventListener("mousemove", (e) => {
  ripples.push({
    x: e.clientX,
    y: e.clientY,
    life: 30,
  });
});

function drawRipple() {
  for (let i = ripples.length - 1; i >= 0; i--) {
    const r = ripples[i];
    ctx.beginPath();
    ctx.arc(r.x, r.y, 30 - r.life, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255,255,255,${r.life / 30})`;
    ctx.stroke();
    r.life--;
    if (r.life <= 0) ripples.splice(i, 1);
  }
}

/* loop principal */
function loop() {
  ctx.clearRect(0, 0, W, H);
  drawStars();
  if (heartImg.complete) drawHearts();
  drawRipple();
  requestAnimationFrame(loop);
}

heartImg.onload = loop;

/* abrir carta */
const btnAbrir = document.querySelector("#abrirCarta button");
const cartaMarco = document.getElementById("marco");
const musica = document.getElementById("musica");

btnAbrir.addEventListener("click", () => {
  cartaMarco.classList.add("visible");
  document.getElementById("abrirCarta").style.display = "none";
  // No reproducimos música automáticamente aquí → ahora lo controla el botón nuevo
});

/* botón de música */
const btnMusica = document.getElementById("btnMusica");

btnMusica.addEventListener("click", () => {
  if (musica.paused) {
    musica.volume = 0.3;
    musica.play();
    btnMusica.textContent = "♪ Pause";
    btnMusica.classList.add("playing");
  } else {
    musica.pause();
    btnMusica.textContent = "♪ Play";
    btnMusica.classList.remove("playing");
  }
});

/* osito lottie */
lottie.loadAnimation({
  container: document.getElementById("personaje"),
  renderer: "svg",
  loop: true,
  autoplay: true,
  path: "personaje.json",
});
