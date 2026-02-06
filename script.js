// =======================
// Countdown Timer
// =======================
const countdownEl = document.getElementById("countdown");

function updateCountdown() {
  const now = new Date();

  // Feb is month 1 (0=Jan, 1=Feb)
  let valentine = new Date(now.getFullYear(), 1, 14, 0, 0, 0);

  // If Feb 14 already passed, set next year
  if (now > valentine) {
    valentine = new Date(now.getFullYear() + 1, 1, 14, 0, 0, 0);
  }

  const diff = valentine - now;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  countdownEl.innerHTML = `${days}d ${hours}h ${mins}m ${secs}s`;
}

setInterval(updateCountdown, 1000);
updateCountdown();


// =======================
// Floating Hearts
// =======================
const heartsContainer = document.getElementById("hearts");

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");

  const hearts = ["❤️", "💗", "💖", "💘"];
  heart.innerText = hearts[Math.floor(Math.random() * hearts.length)];

  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.bottom = "-20px";

  heart.style.fontSize = Math.floor(Math.random() * 18 + 18) + "px";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 6000);
}

setInterval(createHeart, 250);


// =======================
// Yes / No Buttons
// =======================
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const messageEl = document.getElementById("message");

yesBtn.addEventListener("click", () => {
  messageEl.innerHTML = "MUHEHEHE 😈 AS YOU SHOULD, Prepare that kitty";

  // Confetti burst
  for (let i = 0; i < 120; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");

    confetti.style.left = Math.random() * window.innerWidth + "px";
    confetti.style.top = "-10px";

    confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
    confetti.style.animationDuration = Math.random() * 2 + 2 + "s";

    document.body.appendChild(confetti);

    setTimeout(() => confetti.remove(), 4000);
  }
});


// =======================
// Music (requires click)
// =======================
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let playing = false;

musicBtn.addEventListener("click", async () => {
  if (!playing) {
    await music.play();
    playing = true;
    musicBtn.innerText = "Pause Music ⏸️";
  } else {
    music.pause();
    playing = false;
    musicBtn.innerText = "Play Music 🎵";
  }
});
let noX = 0;
let noY = 0;

noBtn.addEventListener("mouseover", () => {
  noX = Math.random() * 300 - 150;
  noY = Math.random() * 300 - 150;

  noBtn.style.transform = `translate(${noX}px, ${noY}px)`;
});
noBtn.addEventListener("click", () => {
  noX = Math.random() * 300 - 150;
  noY = Math.random() * 300 - 150;
  noBtn.style.transform = `translate(${noX}px, ${noY}px)`;
});