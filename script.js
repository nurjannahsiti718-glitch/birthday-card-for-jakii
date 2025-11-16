function showCard() {
  document.getElementById("msg").innerText =
    "Semoga hari kamu seindah langit galaxy ✨ dan sekeren mobil drift neon! 🚗💨";

  document.getElementById("music").play();
  startConfetti();
  startStars();

  const car = document.getElementById("car");
  car.style.animation = "drive 4s ease-in-out 1";
  car.style.opacity = 1;

  setTimeout(() => {
    document.getElementById("videoBox").style.opacity = 1;
  }, 1500);
}

// ---------------- CONFETTI -----------------
function startConfetti() {
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");
  canvas.width = innerWidth;
  canvas.height = innerHeight;

  const pieces = [];
  for (let i = 0; i < 120; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: 5 + Math.random() * 5,
      color: `hsl(${Math.random() * 360}, 100%, 70%)`,
      speed: 1 + Math.random() * 3,
    });
  }

  function update() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    pieces.forEach((p) => {
      p.y += p.speed;
      if (p.y > canvas.height) p.y = -10;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.size, p.size);
    });

    requestAnimationFrame(update);
  }
  update();
}

// ---------------- GALAXY STARS -----------------
function startStars() {
  const canvas = document.getElementById("stars");
  const ctx = canvas.getContext("2d");
  canvas.width = innerWidth;
  canvas.height = innerHeight;

  const stars = [];
  for (let i = 0; i < 80; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 1,
    });
  }

  function glow() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    stars.forEach((s) => {
      ctx.fillStyle = `rgba(255,255,255,${Math.random()})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
    });

    requestAnimationFrame(glow);
  }
  glow();
}
