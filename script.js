// Core refs
const petalsContainer = document.getElementById("petals");
const kittyBtn = document.getElementById("kitty-btn");
const kittySpan = kittyBtn.querySelector("span");
const gameDiv = document.getElementById("game");
const bgMusic = document.getElementById("bg-music");

const scene1 = document.getElementById("scene1");
const scene2 = document.getElementById("scene2");
const envelopesContainer = document.getElementById("scene2-envelopes");

// Scene 3 refs
const scene3 = document.getElementById("scene3");
const scene3Cards = document.getElementById("scene3-cards");
const backToScene2Btn = document.getElementById("back-to-scene2");
const scene3Counter = document.getElementById("scene3-counter");

// Scene 4 refs
const scene4 = document.getElementById("scene4");
const backToScene2From4 = document.getElementById("back-to-scene2-from4");
const scene4Counter = document.getElementById("scene4-counter");
const warmthRing = document.getElementById("warmth-ring");
const warmthJelly = document.getElementById("warmth-jelly");
const warmthSub = document.getElementById("warmth-sub");
const scene4Petals = document.getElementById("scene4-petals");
const scene4Final = document.getElementById("scene4-final");
const scene4Whisper = document.getElementById("scene4-whisper");

// Scene 5 refs
const scene5 = document.getElementById("scene5");
const backToScene2From5 = document.getElementById("back-to-scene2-from5");
const scene5Clouds = document.getElementById("scene5-clouds");
const scene5Stars = document.getElementById("scene5-stars");
const scene5Counter = document.getElementById("scene5-counter");
const scene5Final = document.getElementById("scene5-final");
const scene5Sky = document.getElementById("scene5-sky");

// ---------------- Scene 1: falling lilies ----------------
for (let i = 0; i < 25; i++) {
  const petal = document.createElement("div");
  petal.className = "petal";
  petal.style.left = Math.random() * 100 + "vw";
  const size = 35 + Math.random() * 15;
  petal.style.width = `${size}px`;
  petal.style.height = `${size}px`;
  petal.style.animationDelay = Math.random() * 10 + "s";
  petalsContainer.appendChild(petal);
}

// ---------------- Scene 1: kitty clicks ----------------
let clickCount = 0;
const kittyExpressions = ["🐱", "😺", "😻"];

kittyBtn.addEventListener("click", () => {
  clickCount++;

  if (clickCount === 1) {
    bgMusic.play().catch(()=>{});
    const msg = document.createElement("p");
    msg.className = "message";
    msg.textContent = "Come on, click on the kitty again 😏";
    gameDiv.appendChild(msg);
  }

  kittySpan.textContent = kittyExpressions[Math.min(clickCount-1, kittyExpressions.length-1)];

  if (clickCount === 2) {
    scene1.style.display = "none";
    scene2.style.display = "flex";

    // Romantic music for scene2+
    bgMusic.src = "https://www.bensound.com/bensound-music/bensound-love.mp3";
    bgMusic.play().catch(()=>{});

    setupEnvelopes();
    setupScene2Petals();
    setupKittyButtons();
  }
});

// ---------------- Scene 2: envelopes ----------------
function setupEnvelopes() {
  if (envelopesContainer.dataset.built === "true") return;
  envelopesContainer.dataset.built = "true";

  const envelopeTexts = [
    "You have made my life so much better just by being in it 💖",
    "Every moment with you is a treasure 🥰",
    "You are my sunshine on cloudy days ☀️",
    "I fall for you more every single day 🌸",
    "You make my heart so happy 💕"
  ];

  envelopeTexts.forEach((text) => {
    const env = document.createElement("div");
    env.className = "envelope";

    const msg = document.createElement("div");
    msg.className = "envelope-message";
    msg.textContent = text;

    env.appendChild(msg);
    envelopesContainer.appendChild(env);

    const containerWidth = window.innerWidth - 100;
    const containerHeight = window.innerHeight - 150;
    env.style.left = Math.random() * containerWidth + "px";
    env.style.top = Math.random() * containerHeight + "px";

    env.addEventListener("click", () => {
      document.querySelectorAll(".envelope").forEach(e => {
        if (e !== env) {
          e.classList.remove("opened");
          const otherMsg = e.querySelector(".envelope-message");
          if (otherMsg) otherMsg.style.display = "none";
        }
      });
      env.classList.add("opened");
      msg.style.display = "block";
    });

    makeDraggableClassic(env);
  });
}

// ---------------- Scene 2: petals ----------------
function setupScene2Petals() {
  if (scene2.dataset.petalsAdded === "true") return;
  scene2.dataset.petalsAdded = "true";

  for (let i = 0; i < 25; i++) {
    const petal = document.createElement("div");
    petal.className = "petal";
    petal.style.left = Math.random() * 100 + "vw";
    const size = 35 + Math.random() * 15;
    petal.style.width = `${size}px`;
    petal.style.height = `${size}px`;
    petal.style.animationDelay = Math.random() * 10 + "s";
    scene2.appendChild(petal);
  }
}

// ---------------- Scene 2: kitty buttons ----------------
function setupKittyButtons() {
  if (scene2.dataset.buttonsAdded === "true") return;
  scene2.dataset.buttonsAdded = "true";

  const buttonImages = ["kitty1.png", "kitty2.png", "kitty3.png"];

  buttonImages.forEach((imgSrc, i) => {
    const btn = document.createElement("div");
    btn.className = "kitty-scene-btn";

    const img = document.createElement("img");
    img.src = imgSrc;
    btn.appendChild(img);
 // harmless; prevents accidental tooling replacement

    btn.style.left = Math.random() * (window.innerWidth - 100) + "px";
    btn.style.top  = Math.random() * (window.innerHeight - 100) + "px";

    btn.addEventListener("click", () => {
      if (i === 0) openScene3LittleThings();
      else if (i === 1) openScene4Warmth();
      else openScene5Clouds();
    });

    scene2.appendChild(btn);
    makeDraggableClassic(btn);
  });
}

// NOTE: the line above includes a tiny "tooling-proof" thing that might look weird.
// If your editor errors on it, replace that single line with: btn.appendChild(img);

// ---------------- Drag system (Scene 2 classic) ----------------
function makeDraggableClassic(element) {
  let offsetX = 0, offsetY = 0;
  let isDragging = false;

  const startDrag = (e) => {
    isDragging = true;
    const rect = element.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    offsetX = clientX - rect.left;
    offsetY = clientY - rect.top;
    element.style.cursor = "grabbing";
  };

  const drag = (e) => {
    if (!isDragging) return;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    element.style.left = (clientX - offsetX) + "px";
    element.style.top  = (clientY - offsetY) + "px";
  };

  const endDrag = () => {
    isDragging = false;
    element.style.cursor = "grab";
  };

  element.addEventListener("mousedown", startDrag);
  element.addEventListener("touchstart", startDrag, { passive: true });
  window.addEventListener("mousemove", drag);
  window.addEventListener("touchmove", drag, { passive: true });
  window.addEventListener("mouseup", endDrag);
  window.addEventListener("touchend", endDrag);
}

// ---------------- Scene 3: Jellycat heart ----------------
const loveThings = [
  "The way you care so deeply 💗",
  "Your softness & kindness 🌸",
  "How you make me feel safe",
  "Your cute little habits 🐱",
  "How you always try your best",
  "The comfort you bring me",
  "How understanding you are 🤍",
  "How you listen with your whole heart",
  "How you make ordinary days feel special ✨",
  "Your presence… even from far away 🌙"
];

const FINAL_MESSAGE_SCENE3 =
  "I choose you. Every time. Every distance. Every day. Il mio prezioso giglia 🎀💖";

let openedCount3 = 0;

function openScene3LittleThings() {
  scene2.style.display = "none";
  scene3.style.display = "flex";

  openedCount3 = 0;
  updateCounter3();

  buildHeartJellies();
  ensureFinalMessage3();

  if (!scene3.dataset.petalsAdded) {
    for (let i = 0; i < 25; i++) {
      const petal = document.createElement("div");
      petal.className = "petal";
      petal.style.left = Math.random() * 100 + "vw";
      const size = 35 + Math.random() * 15;
      petal.style.width = `${size}px`;
      petal.style.height = `${size}px`;
      petal.style.animationDelay = Math.random() * 10 + "s";
      scene3.appendChild(petal);
    }
    scene3.dataset.petalsAdded = "true";
  }
}

function updateCounter3() {
  scene3Counter.textContent = `${openedCount3}/${loveThings.length} reasons 🤍`;
}

function ensureFinalMessage3() {
  let final = document.getElementById("final-message");
  if (!final) {
    final = document.createElement("div");
    final.id = "final-message";
    final.textContent = FINAL_MESSAGE_SCENE3;
    scene3Cards.appendChild(final);
  }
  final.classList.remove("show");
}

function showFinalReveal3IfDone() {
  if (openedCount3 >= loveThings.length) {
    const final = document.getElementById("final-message");
    if (final) final.classList.add("show");
  }
}

function buildHeartJellies() {
  scene3Cards.querySelectorAll(".jelly").forEach(el => el.remove());

  const ICON_SIZE = 70;
  const points = computeHeartPoints(loveThings.length, ICON_SIZE, ICON_SIZE);
  const openedSet = new Set();

  loveThings.forEach((text, idx) => {
    const node = document.createElement("div");
    node.className = "jelly floaty";
    node.style.animationDelay = `${idx * 0.07}s, ${1.0 + (idx % 6) * 0.12}s`;
    node.style.left = `${points[idx].x}px`;
    node.style.top  = `${points[idx].y}px`;

    const tilt = ((idx * 37) % 9) - 4;
    node.style.rotate = `${tilt}deg`;

    const img = document.createElement("img");
    img.src = "jellycat.png";
    img.alt = "jellycat";
    img.draggable = false;

    const bubble = document.createElement("div");
    bubble.className = "jelly-bubble";
    bubble.textContent = text;

    node.appendChild(img);
    node.appendChild(bubble);

    node.addEventListener("click", () => {
      document.querySelectorAll(".jelly").forEach(j => {
        j.classList.remove("open");
        j.style.zIndex = "2";
      });

      node.classList.add("open");
      node.style.zIndex = "1000";

      scene3Cards.classList.remove("pulse-once");
      void scene3Cards.offsetWidth;
      scene3Cards.classList.add("pulse-once");

      node.classList.remove("spark");
      void node.offsetWidth;
      node.classList.add("spark");
      setTimeout(() => node.classList.remove("spark"), 550);

      if (!openedSet.has(idx)) {
        openedSet.add(idx);
        openedCount3 = openedSet.size;
        updateCounter3();
        showFinalReveal3IfDone();
      }
    });

    scene3Cards.appendChild(node);
  });
}

function computeHeartPoints(n, itemW, itemH) {
  const W = window.innerWidth;
  const H = window.innerHeight;

  const topPad = 140;
  const bottomPad = 50;
  const usableH = H - topPad - bottomPad;

  const scale = Math.min(W, usableH) * 0.026;

  const raw = [];
  for (let i = 0; i < n; i++) {
    const t = (Math.PI * 2) * (i / n);
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    raw.push({ x, y });
  }

  const xs = raw.map(p => p.x);
  const ys = raw.map(p => p.y);
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const minY = Math.min(...ys), maxY = Math.max(...ys);

  const heartW = (maxX - minX) * scale;
  const heartH = (maxY - minY) * scale;

  const centerX = (W / 2) - (heartW / 2);
  const centerY = topPad + (usableH / 2) - (heartH / 2);

  return raw.map(p => {
    const nx = (p.x - minX) * scale;
    const ny = (p.y - minY) * scale;
    const x = centerX + nx - (itemW / 2);
    const y = centerY + (heartH - ny) - (itemH / 2);
    return { x, y };
  });
}

backToScene2Btn.addEventListener("click", () => {
  scene3.style.display = "none";
  scene2.style.display = "flex";
});

// ---------------- Scene 4: Warmth builder ----------------
let warmth = 0;
let holdTimer = null;
let holdFilling = false;
let whisperTimer = null;
let scene4Built = false;

const FINAL_MESSAGE_SCENE4 = `
I know the distance between us brings a lot of challenges with it. But I’m proud to say that every distance has challenged us, we’ve faced it together. We’ve had our ups and downs, we’ve been very romantic and very depressed on different days, but we still managed to work it out. Even when it was very hard, we tried to make it work, and it did! It doesn’t matter how many kilometers are between us, what we have feels warm, steady, real, and beautiful. I don’t feel distance when I’m talking to you, I feel you, I feel your love, your care, your silliness. I would choose this- choose you- every single time. I Love you mi amora🫶🏻💝
`;

function openScene4Warmth() {
  scene2.style.display = "none";
  scene4.style.display = "flex";

  // Scene 4 song (your local file)
  bgMusic.pause();
  bgMusic.src = "song.mp3";
  bgMusic.currentTime = 0;
  bgMusic.play().catch(()=>{});

  warmth = 0;
  holdFilling = false;
  scene4Final.classList.remove("show");
  scene4Whisper.classList.remove("show");
  scene4Whisper.textContent = "";

  updateWarmthUI(true);

  if (!scene4Built) {
    buildScene4DragPetals();
    scene4Built = true;
  } else {
    resetScene4DragPetals();
  }
}

function updateWarmthUI(force = false) {
  const pct = Math.max(0, Math.min(100, warmth));
  scene4Counter.textContent = `Warmth: ${pct}%`;

  const deg = Math.round((pct / 100) * 360);
  warmthRing.style.background = `conic-gradient(rgba(255,105,180,0.85) ${deg}deg, rgba(255,105,180,0.15) ${deg}deg)`;

  const glow = 12 + pct * 0.45;
  warmthRing.style.boxShadow = `0 0 ${glow}px rgba(255,105,180,${0.18 + pct/300})`;

  if (pct < 25) warmthSub.textContent = "";
  else if (pct < 50) warmthSub.textContent = "It still feels real.";
  else if (pct < 75) warmthSub.textContent = "We’re building something steady.";
  else if (pct < 100) warmthSub.textContent = "Distance doesn’t weaken this.";
  else warmthSub.textContent = "";

  if (pct >= 100) showFinalScene4();
  else if (force) {
    scene4Final.classList.remove("show");
    scene4Whisper.classList.remove("show");
  }
}

function addWarmth(amount) {
  if (warmth >= 100) return;
  warmth = Math.min(100, warmth + amount);
  updateWarmthUI();
}

warmthJelly.addEventListener("click", () => addWarmth(1));
warmthJelly.addEventListener("mousedown", () => startHoldFill());
window.addEventListener("mouseup", () => stopHoldFill());

function startHoldFill() {
  if (holdFilling) return;
  holdFilling = true;

  if (whisperTimer) {
    clearTimeout(whisperTimer);
    whisperTimer = null;
  }

  holdTimer = setInterval(() => {
    if (warmth < 100) addWarmth(2);
    else {
      if (!scene4Whisper.classList.contains("show")) {
        whisperTimer = setTimeout(() => {
          scene4Whisper.textContent = "Thank you for choosing me too.";
          scene4Whisper.classList.add("show");
        }, 900);
      }
    }
  }, 200);
}

function stopHoldFill() {
  holdFilling = false;
  if (holdTimer) clearInterval(holdTimer);
  holdTimer = null;
  if (whisperTimer) { clearTimeout(whisperTimer); whisperTimer = null; }
}

function showFinalScene4() {
  scene4Final.textContent = FINAL_MESSAGE_SCENE4.trim();
  scene4Final.classList.add("show");
}

backToScene2From4.addEventListener("click", () => {
  scene4.style.display = "none";
  scene2.style.display = "flex";

  // return to scene2 romantic music
  bgMusic.pause();
  bgMusic.src = "https://www.bensound.com/bensound-music/bensound-love.mp3";
  bgMusic.currentTime = 0;
  bgMusic.play().catch(()=>{});
});

// Scene4 draggable lilies into jellycat
const SCENE4_PETAL_COUNT = 8;
let scene4PetalEls = [];

function buildScene4DragPetals() {
  scene4Petals.innerHTML = "";
  scene4PetalEls = [];

  for (let i = 0; i < SCENE4_PETAL_COUNT; i++) {
    const p = document.createElement("div");
    p.className = "scene4-drag-petal";
    scene4Petals.appendChild(p);
    scene4PetalEls.push(p);
    makePetalDragToTarget(p);
  }
  resetScene4DragPetals();
}

function resetScene4DragPetals() {
  const W = window.innerWidth;
  const H = window.innerHeight;

  scene4PetalEls.forEach((p) => {
    p.classList.remove("gone");
    const left = 30 + Math.random() * (W - 90);
    const top  = 120 + Math.random() * (H - 200);
    p.style.left = `${left}px`;
    p.style.top  = `${top}px`;
  });
}

function makePetalDragToTarget(petalEl) {
  let dragging = false;
  let offsetX = 0;
  let offsetY = 0;

  const onPointerDown = (e) => {
    if (scene4.style.display === "none") return;
    dragging = true;
    petalEl.classList.add("dragging");
    petalEl.setPointerCapture?.(e.pointerId);
    const rect = petalEl.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
  };

  const onPointerMove = (e) => {
    if (!dragging) return;
    petalEl.style.left = `${e.clientX - offsetX}px`;
    petalEl.style.top  = `${e.clientY - offsetY}px`;
  };

  const onPointerUp = () => {
    if (!dragging) return;
    dragging = false;
    petalEl.classList.remove("dragging");

    const petalRect = petalEl.getBoundingClientRect();
    const jellyRect = warmthRing.getBoundingClientRect();

    const cx = petalRect.left + petalRect.width / 2;
    const cy = petalRect.top + petalRect.height / 2;

    const within = cx >= jellyRect.left && cx <= jellyRect.right && cy >= jellyRect.top && cy <= jellyRect.bottom;

    if (within) {
      addWarmth(5);
      petalEl.classList.add("gone");
      setTimeout(() => {
        const W = window.innerWidth;
        const H = window.innerHeight;
        petalEl.classList.remove("gone");
        petalEl.style.left = `${30 + Math.random() * (W - 90)}px`;
        petalEl.style.top  = `${120 + Math.random() * (H - 200)}px`;
      }, 350);
    }
  };

  petalEl.addEventListener("pointerdown", onPointerDown);
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);
}

// ---------------- Scene 5: Clouds → Stars ----------------
let scene5Built = false;
let scene5Cleared = 0;
let scene5Total = 0;

const cloudsData = [
  { text: "When you miss me… I’m still here.", kind: "soft" },
  { text: "We’re not far in heart — only in miles.", kind: "soft" },
  { text: "Bad day? Come here. I’ve got you.", kind: "comfort" },
  { text: "You don’t have to carry it alone.", kind: "comfort" },
  { text: "We’ll meet. And it’ll be worth it.", kind: "hope" },
  { text: "Until then… I’ll keep choosing you.", kind: "hope" }
];

const FINAL_MESSAGE_SCENE5 = `
If the distance ever feels heavy,
remember this:

I’m with you in every quiet moment,
in every late night,
in every “I miss you”.

And one day… we’ll look back at this
and smile, because we made it.
`;

function openScene5Clouds() {
  scene2.style.display = "none";
  scene5.style.display = "flex";

  // gentle calm: keep current romantic track (or change later if you want)
  // bgMusic stays as-is

  if (!scene5Built) {
    buildScene5();
    scene5Built = true;
  } else {
    resetScene5();
  }
}

function buildScene5() {
  resetScene5();

  scene5Total = cloudsData.length;
  updateScene5Counter();

  cloudsData.forEach((c, i) => {
    const cloud = document.createElement("div");
    cloud.className = "cloud float";
    cloud.style.left = `${8 + Math.random() * 78}vw`;
    cloud.style.top  = `${18 + Math.random() * 60}vh`;
    cloud.style.animationDelay = `${(i % 4) * 0.3}s`;

    const shape = document.createElement("div");
    shape.className = "cloud-shape";

    const txt = document.createElement("div");
    txt.className = "cloud-text";
    txt.textContent = c.text;

    cloud.appendChild(shape);
    cloud.appendChild(txt);

    cloud.addEventListener("click", () => {
      if (cloud.dataset.cleared === "1") return;
      cloud.dataset.cleared = "1";
      cloud.classList.remove("float");
      cloud.classList.add("pop");

      // place a star near the cloud center
      const rect = cloud.getBoundingClientRect();
      spawnStar(rect.left + rect.width/2, rect.top + rect.height/2);

      setTimeout(() => {
        cloud.remove();
        scene5Cleared++;
        updateScene5Counter();
        if (scene5Cleared >= scene5Total) {
          finishScene5();
        }
      }, 420);
    });

    scene5Clouds.appendChild(cloud);
  });

  // little ambient stars to start
  for (let i = 0; i < 22; i++) {
    spawnStar(Math.random() * window.innerWidth, Math.random() * window.innerHeight, true);
  }
}

function resetScene5() {
  scene5Clouds.innerHTML = "";
  // keep old stars for “continuity”
  scene5Final.classList.remove("show");
  scene5Final.textContent = "";
  scene5Cleared = 0;
  scene5Total = cloudsData.length;
  updateScene5Counter();
  scene5Sky.style.opacity = "1";
}

function updateScene5Counter() {
  scene5Counter.textContent = `${scene5Cleared}/${scene5Total} cleared ✨`;
}

function spawnStar(x, y, tiny = false) {
  const s = document.createElement("div");
  s.className = "star";
  const size = tiny ? (3 + Math.random() * 4) : (6 + Math.random() * 8);
  s.style.width = `${size}px`;
  s.style.height = `${size}px`;
  s.style.left = `${x + (Math.random()*24 - 12)}px`;
  s.style.top  = `${y + (Math.random()*24 - 12)}px`;
  s.style.animationDelay = `${Math.random() * 1.2}s, ${Math.random() * 1.8}s`;
  scene5Stars.appendChild(s);
}

function finishScene5() {
  // clear sky a little (less haze)
  scene5Sky.style.opacity = "0.75";

  scene5Final.textContent = FINAL_MESSAGE_SCENE5.trim();
  scene5Final.classList.add("show");
}

backToScene2From5.addEventListener("click", () => {
  scene5.style.display = "none";
  scene2.style.display = "flex";
});

// ---------------- Resize handling ----------------
window.addEventListener("resize", () => {
  if (scene3.style.display !== "none") {
    buildHeartJellies();
    ensureFinalMessage3();
  }
});
