/**
 * Royal Tamil Wedding Invitation - Premium Gatefold & Closing Experience Engine
 * Couple: Rajalakshmi & Yogeswaran
 * Date: Friday, 22nd January 2027 • 7:00 PM – 9:00 PM
 * Venue: Kalyan’s Lawn & Banquet Hall, Pondicherry
 */

// Global State
let currentLang = "ta"; // 'ta' or 'en'
let isOpened = false;
let isOpening = false;
let gfBurstTriggered = false;

/* ==========================================================================
   TRANSLATION DICTIONARY
   ========================================================================== */
const I18N = {
  ta: {
    gateTagline: "திருமண வரவேற்பு அழைப்பிதழ்",
    gateIntro: "நிகழவிருக்கும் எங்களது திருமண வரவேற்பிற்கு வருகை தந்து வாழ்த்த வேண்டுகிறோம்",
    gateNames: "ராஜலட்சுமி & யோகேஸ்வரன்",
    envSubtitle: "திருமண வரவேற்பு",
    envDate: "வெள்ளிக்கிழமை, 22 ஜனவரி 2027",
    openBtn: "அழைப்பிதழைத் திறக்கவும்",
    kuralEyebrow: "A blessing from the Thirukkural • திருக்குறள் ஆசி",
    kuralVerse: "அன்பும் அறனும் உடைத்தாயின் இல்வாழ்க்கை<br>பண்பும் பயனும் அது.",
    kuralCite: "திருக்குறள் — அதிகாரம் 5, குறள் 45",
    lwStep1Eye: "மங்கல திருமண வரவேற்பு",
    lwStep1Title: "தங்களையும் தங்கள் குடும்பத்தினரையும் அன்புடன் அழைக்கின்றோம்",
    lwStep1Desc: "ராஜலட்சுமி &amp; யோகேஸ்வரன் ஆகியோரின் திருமண வரவேற்பு விழாவில் தாங்கள் குடும்பத்துடன் வருகை தந்து, மணமக்களை மனமார வாழ்த்திச் சிறப்பிக்குமாறு அன்புடன் அழைக்கின்றோம்.",
    lwStep1Badge: "விழாப் பூங்காவிற்குள் நுழைய உருட்டவும் ↓",
    lwStep2Eye: "பெண் வீட்டார்",
    lwStep2Parents: "தெய்வத்திரு . வேல்முருகன் – திருமதி . அபிராமி",
    lwStep2Rel: "அவர்களின் அன்பு மகள்",
    lwStep2Name: "ராஜலட்சுமி",
    lwStep3Eye: "மாப்பிள்ளை வீட்டார்",
    lwStep3Parents: "திரு . ர . ரவி – திருமதி . ர . ஸ்ரீதேவி",
    lwStep3Rel: "அவர்களின் அன்பு மகன்",
    lwStep3Name: "யோகேஸ்வரன்",
    lwStep4Eye: "மங்கல நேரம் &amp; இடம்",
    lwStep4Date: "வெள்ளிக்கிழமை, ஜனவரி 22, 2027 • இரவு 7 மணி",
    lwStep4Venue: "கல்யாண்ஸ் லான் &amp; பேங்க்வெட் ஹால், அரும்பார்த்தபுரம், புதுச்சேரி.",
    lwStep4Cue: "அரச மாளிகை வாயிலை அடைந்துவிட்டீர்கள் — கீழே உருட்டி அழைப்பிதழைத் திறக்கவும்!",
    lwScrollFoot: "பூங்காவழி நடக்க கீழே உருட்டவும் • Scroll to walk through the lawn",
    gfEyebrow: "மங்கல நன்னாள்",
    gfTitle: "திருமண வரவேற்பு அழைப்பிதழ்",
    gfHint: "கார்டைத் திறக்க கீழே உருட்டவும் • Keep scrolling to open the card",
    actCalendar: "கேலெண்டரில் சேர்க்க",
    actMap: "வழிகாட்டல் (Maps)",
    actShare: "பகிரவும் (Share)",
    btnShower: "மலர் தூவுக",
    cdTitle: "திருமண வரவேற்பிற்கு இன்னும்",
    days: "நாட்கள்",
    hours: "மணி",
    minutes: "நிமிடங்கள்",
    seconds: "வினாடிகள்",
    closingHeading: "தங்களை அன்புடன் வரவேற்க காத்திருக்கிறோம்",
    closingMessage: "தங்கள் வருகையும் ஆசிகளும் இந்த நன்னாளை முழுமையடையச் செய்யும்.",
    closingWithLove: "அன்புடன்,",
    closingFamilies: "<p>தெய்வத்திரு . வேல்முருகன் – திருமதி . அபிராமி</p><p>திரு . ர . ரவி – திருமதி . ர . ஸ்ரீதேவி</p>",
    linkCopiedToast: "அழைப்பிதழ் இணைப்பு நகலெடுக்கப்பட்டது!",
    shareText: "ராஜலட்சுமி & யோகேஸ்வரன் திருமண வரவேற்பு விழாவிற்கு அன்புடன் அழைக்கின்றோம்.\n🗓️ வெள்ளிக்கிழமை, 22 ஜனவரி 2027 • ⏰ இரவு 7:00 – 9:00 மணி\n📍 கல்யாண்ஸ் லான் & பேங்க்வெட் ஹால், புதுச்சேரி"
  },
  en: {
    gateTagline: "Wedding Reception Invitation",
    gateIntro: "Cordially invite you to celebrate the joyous wedding reception of",
    gateNames: "Rajalakshmi & Yogeswaran",
    envSubtitle: "Wedding Reception",
    envDate: "Friday, 22 January 2027",
    openBtn: "Open Invitation",
    kuralEyebrow: "A blessing from the Thirukkural",
    kuralVerse: "When love and virtue in domestic life abound,<br>Both grace and fruition are found.",
    kuralCite: "Thirukkural — Chapter 5, Kural 45",
    lwStep1Eye: "Auspicious Wedding Reception",
    lwStep1Title: "We Cordially Invite You &amp; Your Family",
    lwStep1Desc: "With joyful hearts, we invite you and your loved ones to join us for the wedding reception of Rajalakshmi &amp; Yogeswaran and bless the couple on their new journey together.",
    lwStep1Badge: "Scroll to Walk Through the Lawn ↓",
    lwStep2Eye: "The Bride &amp; Her Family",
    lwStep2Parents: "Late Mr. Velmurugan &amp; Mrs. Abirami",
    lwStep2Rel: "their beloved daughter",
    lwStep2Name: "RAJALAKSHMI",
    lwStep3Eye: "The Groom &amp; His Family",
    lwStep3Parents: "Mr. R. Ravi &amp; Mrs. R. Sridevi",
    lwStep3Rel: "their beloved son",
    lwStep3Name: "YOGESWARAN",
    lwStep4Eye: "Reception Time &amp; Venue",
    lwStep4Date: "Friday, January 22, 2027 • 7:00 PM",
    lwStep4Venue: "Kalyan’s Lawn &amp; Banquet Hall, Arumbarthapuram, Pondicherry.",
    lwStep4Cue: "You have arrived at the Palace Doors — keep scrolling to open the invitation!",
    lwScrollFoot: "Keep scrolling to walk through the wedding lawn",
    gfEyebrow: "The Auspicious Union",
    gfTitle: "Wedding Reception Invitation",
    gfHint: "Keep scrolling to reveal the invitation",
    actCalendar: "Add to Calendar",
    actMap: "Directions (Maps)",
    actShare: "Share Invite",
    btnShower: "Shower Petals",
    cdTitle: "COUNTDOWN TO THE RECEPTION",
    days: "Days",
    hours: "Hours",
    minutes: "Mins",
    seconds: "Secs",
    closingHeading: "We can't wait to celebrate with you",
    closingMessage: "Your presence and your blessings will make this day complete.",
    closingWithLove: "With love,",
    closingFamilies: "<p>Late Mr. Velmurugan &amp; Mrs. Abirami</p><p>Mr. R. Ravi &amp; Mrs. R. Sridevi</p>",
    linkCopiedToast: "Invitation link copied to clipboard!",
    shareText: "We cordially invite you and your family to grace the auspicious wedding reception of Rajalakshmi & Yogeswaran.\n🗓️ Friday, 22nd January 2027 • ⏰ 7:00 PM – 9:00 PM\n📍 Kalyan’s Lawn & Banquet Hall, Pondicherry"
  }
};

/* ==========================================================================
   CANVAS PETALS ENGINE
   Produces falling pink lotus petals, marigold florets, jasmine, and gold dust
   ========================================================================== */
const Petals = (function () {
  const cv = document.getElementById("petalsCanvas");
  const ctx = cv.getContext("2d");
  let W = 0, H = 0, dpr = 1;
  let particles = [];
  let isRunning = false;
  let ambientRate = 24;
  let lastFrameTime = 0;

  function resize(force = false) {
    const newW = window.innerWidth;
    const newH = window.innerHeight;
    if (!force && newW === W && Math.abs(newH - H) < 120) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = newW;
    H = newH;
    cv.width = W * dpr;
    cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener("resize", () => resize(false), { passive: true });
  resize(true);

  const isMobile = () => W < 640;
  const rand = (min, max) => min + Math.random() * (max - min);
  const TYPES = ["bokeh", "bokeh", "sparkle", "gold", "goldDust", "lotus", "lotus", "marigold", "jasmine"];
  const BURST_TYPES = ["lotus", "lotus", "marigold", "marigold", "jasmine", "rose", "sparkle", "gold", "goldDust"];
  const getMaxParticles = () => (isMobile() ? 95 : 220);

  function createParticle(x, y, isBurst) {
    const pool = isBurst ? BURST_TYPES : TYPES;
    const type = pool[(Math.random() * pool.length) | 0];
    const isBokeh = type === "bokeh";
    const isSparkle = type === "sparkle";
    const isGoldDust = type === "goldDust";

    const p = {
      x,
      y,
      type,
      rot: rand(0, Math.PI * 2),
      vRot: rand(-0.035, 0.035),
      size: isBokeh ? rand(16, 36) : isSparkle ? rand(6, 12) : isGoldDust ? rand(1.5, 3.5) : type === "gold" ? rand(3, 5) : type === "jasmine" ? rand(6, 9) : type === "lotus" ? rand(9, 14) : rand(7, 12),
      sway: rand(0, Math.PI * 2),
      swaySpeed: rand(0.015, 0.035),
      flip: rand(0, Math.PI * 2),
      flipSpeed: rand(0.02, 0.06),
      pulse: rand(0, Math.PI * 2),
      pulseSpeed: rand(0.02, 0.05),
      alpha: 1,
      isBurst: !!isBurst
    };

    if (isBurst) {
      const angle = rand(0, Math.PI * 2);
      const speed = rand(3, 8.5);
      p.vx = Math.cos(angle) * speed;
      p.vy = Math.sin(angle) * speed - rand(2, 5.5);
      p.life = rand(240, 380);
    } else if (isBokeh) {
      // Golden bokeh rises gently upward like floating sunlight orbs
      p.vx = rand(-0.25, 0.25);
      p.vy = rand(-0.25, -0.65);
    } else if (isSparkle || isGoldDust) {
      p.vx = rand(-0.3, 0.3);
      p.vy = rand(0.2, 0.7);
    } else {
      p.vx = rand(-0.35, 0.35);
      p.vy = rand(0.6, 1.3);
    }
    return p;
  }

  function drawParticle(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.scale(Math.max(0.2, Math.abs(Math.cos(p.flip))), 1);
    
    // Twinkling / pulsing opacity
    let currentAlpha = p.alpha;
    if (p.type === "bokeh") {
      currentAlpha *= (0.35 + 0.25 * Math.sin(p.pulse));
    } else if (p.type === "sparkle") {
      currentAlpha *= (0.6 + 0.4 * Math.sin(p.pulse));
    }
    ctx.globalAlpha = Math.max(0, Math.min(1, currentAlpha));

    const s = p.size;

    if (p.type === "bokeh") {
      // Soft radial golden bokeh orb
      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, s);
      grad.addColorStop(0, "rgba(255, 248, 220, 0.85)");
      grad.addColorStop(0.35, "rgba(253, 216, 105, 0.45)");
      grad.addColorStop(0.7, "rgba(240, 180, 80, 0.18)");
      grad.addColorStop(1, "rgba(240, 180, 80, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, s, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.type === "sparkle") {
      // 4-pointed shimmering golden star (no shadowBlur for fast mobile GPU)
      ctx.fillStyle = "rgba(212, 167, 84, 0.3)";
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fff8db";
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.quadraticCurveTo(0, 0, s, 0);
      ctx.quadraticCurveTo(0, 0, 0, s);
      ctx.quadraticCurveTo(0, 0, -s, 0);
      ctx.quadraticCurveTo(0, 0, 0, -s);
      ctx.fill();
      ctx.fillStyle = "#ffe082";
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.22, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.type === "goldDust") {
      // Tiny glowing gold dust particle
      ctx.fillStyle = "rgba(255, 179, 0, 0.32)";
      ctx.beginPath();
      ctx.arc(0, 0, s * 1.9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffd54f";
      ctx.beginPath();
      ctx.arc(0, 0, s, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.type === "lotus") {
      ctx.fillStyle = "#f48fb1";
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * 0.8, -s * 0.5, s * 0.8, s * 0.6, 0, s);
      ctx.bezierCurveTo(-s * 0.8, s * 0.6, -s * 0.8, -s * 0.5, 0, -s);
      ctx.fill();
    } else if (p.type === "rose") {
      ctx.fillStyle = "#e91e63";
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * 0.9, -s * 0.4, s * 0.7, s * 0.8, 0, s);
      ctx.bezierCurveTo(-s * 0.7, s * 0.8, -s * 0.9, -s * 0.4, 0, -s);
      ctx.fill();
    } else if (p.type === "marigold") {
      ctx.fillStyle = "#ffa726";
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fb8c00";
      ctx.beginPath();
      ctx.arc(s * 0.2, 0, s * 0.4, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.type === "jasmine") {
      ctx.fillStyle = "#fffdf7";
      for (let i = 0; i < 4; i++) {
        ctx.rotate(Math.PI / 2);
        ctx.beginPath();
        ctx.ellipse(s * 0.5, 0, s * 0.4, s * 0.2, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#ffe082";
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.type === "gold") {
      ctx.fillStyle = "#ffd54f";
      ctx.fillRect(-s / 2, -s / 2, s, s);
    }
    ctx.restore();
  }

  function loop(now) {
    if (!isRunning) return;
    if (document.hidden) {
      lastFrameTime = 0;
      requestAnimationFrame(loop);
      return;
    }
    if (!lastFrameTime) lastFrameTime = now;
    const step = Math.min(2.2, Math.max(0.4, ((now - lastFrameTime) / 1000) * 60));
    lastFrameTime = now;

    ctx.clearRect(0, 0, W, H);

    const effectiveAmbient = isMobile() ? Math.min(ambientRate, 10) : ambientRate;
    if (particles.length < effectiveAmbient && Math.random() < 0.35) {
      // Spawn new ambient particle: bokeh from bottom, petals/dust from top
      const isBokehSpawn = Math.random() < 0.45;
      const spawnY = isBokehSpawn ? H + 30 : -20;
      particles.push(createParticle(rand(0, W), spawnY, false));
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.rot += p.vRot * step;
      p.sway += p.swaySpeed * step;
      p.flip += p.flipSpeed * step;
      p.pulse += p.pulseSpeed * step;

      if (p.isBurst) {
        p.x += p.vx * step;
        p.y += p.vy * step;
        p.vy += 0.08 * step; // gravity
        p.vx *= Math.pow(0.985, step);
        p.life -= step;
        if (p.life < 60) {
          p.alpha = Math.max(0, p.life / 60);
        }
        if (p.life <= 0 || p.y > H + 50) {
          particles.splice(i, 1);
          continue;
        }
      } else {
        p.x += (p.vx + Math.sin(p.sway) * 0.5) * step;
        p.y += p.vy * step;

        // Upward floating particles (bokeh)
        if (p.vy < 0) {
          if (p.y < -50) {
            p.y = H + 30;
            p.x = rand(0, W);
          }
        } else {
          // Downward falling particles (petals, dust)
          if (p.y > H + 40) {
            p.y = -20;
            p.x = rand(0, W);
          }
        }
      }

      drawParticle(p);
    }

    requestAnimationFrame(loop);
  }

  return {
    start() {
      if (!isRunning) {
        isRunning = true;
        lastFrameTime = 0;
        requestAnimationFrame(loop);
      }
    },
    stop() {
      isRunning = false;
    },
    setAmbient(count) {
      ambientRate = count;
      this.start();
    },
    burst(cx, cy, count = 80) {
      this.start();
      const cap = getMaxParticles();
      const actual = isMobile() ? Math.min(count, 42) : count;
      for (let i = 0; i < actual && particles.length < cap; i++) {
        particles.push(createParticle(cx, cy, true));
      }
    },
    shower(count = 50) {
      this.start();
      const cap = getMaxParticles();
      const actual = isMobile() ? Math.min(count, 32) : count;
      for (let i = 0; i < actual && particles.length < cap; i++) {
        particles.push(createParticle(rand(W * 0.1, W * 0.9), rand(-40, 10), true));
      }
    }
  };
})();

/* ==========================================================================
   UI CONTROLS, INITIAL POPUP & TWO ROYAL BIRDS ANIMATION
   ========================================================================== */
const envelopeGate = document.getElementById("envelopeGate");
const waxSealBtn = document.getElementById("waxSealBtn");
const gateOpenBtn = document.getElementById("gateOpenBtn");
const langToggleBtn = document.getElementById("langToggleBtn");
const showerBlessingsBtn = document.getElementById("showerBlessingsBtn");
const toastEl = document.getElementById("toastNotice");

const langChoiceModal = document.getElementById("langChoiceModal");
const chooseLangTa = document.getElementById("chooseLangTa");
const chooseLangEn = document.getElementById("chooseLangEn");

const tamilCardView = document.getElementById("tamilCardView");
const englishCardView = document.getElementById("englishCardView");

// Full-width Garland Generator (100vw coverage)
function initFestiveGarland() {
  const repeater = document.getElementById("garlandRepeater");
  if (!repeater) return;
  repeater.innerHTML = "";
  const count = window.innerWidth < 640 ? 18 : 36;
  for (let i = 0; i < count; i++) {
    const unit = document.createElement("div");
    unit.className = "garland-unit";
    unit.style.animationDelay = `${(i % 5) * 0.25}s`;

    const leaf = document.createElement("div");
    leaf.className = "garland-leaf";

    const flower = document.createElement("div");
    flower.className = "garland-flower";

    unit.appendChild(leaf);
    unit.appendChild(flower);
    repeater.appendChild(unit);
  }
}

// Initial Language Selection Modal
function handleLanguageChoice(lang) {
  applyLanguage(lang);
  if (langChoiceModal) {
    langChoiceModal.classList.add("hide-modal");
  }
  Petals.setAmbient(12);
}

if (chooseLangTa) chooseLangTa.addEventListener("click", () => handleLanguageChoice("ta"));
if (chooseLangEn) chooseLangEn.addEventListener("click", () => handleLanguageChoice("en"));

// Two Royal Carrier Birds Opening Animation
function openInvitation() {
  if (isOpening || isOpened) return;
  isOpening = true;

  // 1. Seal flares and pops open, top flap unfolds, birds swoop in to pick card corners
  envelopeGate.classList.add("s1");
  envelopeGate.classList.add("birds-arriving");

  // 2. The two birds grip and LIFT the invitation card smoothly up out of the envelope
  setTimeout(() => {
    envelopeGate.classList.add("s2");
  }, 850);

  // 3. Birds release card and soar away into the sky, flower petals shower
  setTimeout(() => {
    envelopeGate.classList.add("birds-flying-away");
    envelopeGate.classList.add("s3");

    const rect = waxSealBtn.getBoundingClientRect();
    Petals.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 95);
    Petals.setAmbient(16);
    document.body.classList.remove("locked");
  }, 2250);

  // 4. Hide gate completely and transition smoothly to the grand gatefold
  setTimeout(() => {
    isOpened = true;
    envelopeGate.classList.add("opened");
  }, 3200);
}

waxSealBtn.addEventListener("click", openInvitation);
waxSealBtn.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openInvitation();
  }
});
gateOpenBtn.addEventListener("click", openInvitation);

showerBlessingsBtn.addEventListener("click", () => {
  Petals.shower(65);
  showToast(currentLang === "ta" ? "மலர் தூவி வாழ்த்துகள் பொழிகின்றன! ✨" : "Showers of blessings and petals! ✨");
});

let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 3000);
}

/* ==========================================================================
   WEDDING LAWN WALKTHROUGH SCROLL ENGINE
   Drives 3D lawn pathway, passing diya/floral pillars, and 4 step-by-step detail cards
   ========================================================================== */
(function initWalkthroughEngine() {
  const lw = document.getElementById("lawnWalkthrough");
  const lwSticky = document.getElementById("lwSticky");
  if (!lw || !lwSticky) return;

  const cards = Array.from(lw.querySelectorAll(".lw-card"));
  const pillarPairs = Array.from(lw.querySelectorAll(".lw-pillar-pair"));

  const STOPS = [
    { start: 0.00, holdStart: 0.00, holdEnd: 0.19, end: 0.24 },
    { start: 0.24, holdStart: 0.29, holdEnd: 0.44, end: 0.49 },
    { start: 0.49, holdStart: 0.54, holdEnd: 0.69, end: 0.74 },
    { start: 0.74, holdStart: 0.79, holdEnd: 1.00, end: 1.00 }
  ];

  const clamp = (val, min, max) => Math.max(min, Math.min(max, val));
  const smoothstep = x => x * x * (3 - 2 * x);

  let ticking = false;
  let cachedTotal = Math.max(1, lw.offsetHeight - window.innerHeight);
  let lastW = -1;

  function recalc() {
    cachedTotal = Math.max(1, lw.offsetHeight - window.innerHeight);
    lastW = -1;
    updateWalkthrough();
  }

  function updateWalkthrough() {
    ticking = false;
    const rect = lw.getBoundingClientRect();
    const w = clamp(-rect.top / cachedTotal, 0, 1);
    if (Math.abs(w - lastW) < 0.0004) return;
    lastW = w;

    lwSticky.style.setProperty("--w", w.toFixed(4));

    // Animate passing 3D floral pillars & glowing diyas along the lawn aisle
    pillarPairs.forEach(pair => {
      const offset = parseFloat(pair.getAttribute("data-offset") || "0");
      const z = (w * 2.4 + offset) % 1;
      const scale = 0.24 + Math.pow(z, 1.55) * 1.45;
      const yVh = -10 + Math.pow(z, 1.45) * 32;

      let alpha = 1;
      if (z < 0.18) {
        alpha = smoothstep(z / 0.18);
      } else if (z > 0.74) {
        alpha = 1 - smoothstep(clamp((z - 0.74) / 0.24, 0, 1));
      }

      pair.style.opacity = alpha.toFixed(3);
      pair.style.zIndex = String(Math.round(z * 100));
      pair.style.transform = `translate(-50%, ${yVh.toFixed(2)}vh) scale(${scale.toFixed(3)})`;
    });

    // Step detail card reveal transitions
    STOPS.forEach((s, idx) => {
      const card = cards[idx];
      if (!card) return;

      let alpha = 0;
      let yPx = 28;
      let sc = 0.92;

      if (w >= s.start && w <= s.end) {
        if (w < s.holdStart && s.holdStart > s.start) {
          const t = smoothstep((w - s.start) / (s.holdStart - s.start));
          alpha = t;
          yPx = 28 * (1 - t);
          sc = 0.92 + 0.08 * t;
        } else if (w > s.holdEnd && s.end > s.holdEnd) {
          const t = smoothstep((w - s.holdEnd) / (s.end - s.holdEnd));
          alpha = 1 - t;
          yPx = -22 * t;
          sc = 1 + 0.06 * t;
        } else {
          alpha = 1;
          yPx = 0;
          sc = 1;
        }
      }

      card.style.opacity = alpha.toFixed(3);
      card.style.transform = `translateY(${yPx.toFixed(1)}px) scale(${sc.toFixed(3)})`;
      card.classList.toggle("is-visible", alpha > 0.4);
    });
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateWalkthrough);
      }
    },
    { passive: true }
  );
  window.addEventListener("resize", recalc, { passive: true });

  updateWalkthrough();
})();

/* ==========================================================================
   SCROLL ENGINE (Gatefold Card Reveal on Scroll)
   ========================================================================== */
(function initScrollEngine() {
  const gf = document.getElementById("invitation");
  const gfSticky = document.getElementById("gfSticky");
  const gfCard = document.getElementById("gfCard");
  if (!gf || !gfSticky || !gfCard) return;

  const clamp = (val, min, max) => Math.max(min, Math.min(max, val));
  const ease = x => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

  let ticking = false;
  let cachedTot = Math.max(1, gf.offsetHeight - window.innerHeight);
  let lastO = -1;

  function recalc() {
    cachedTot = Math.max(1, gf.offsetHeight - window.innerHeight);
    lastO = -1;
    update();
  }

  function update() {
    ticking = false;
    const r = gf.getBoundingClientRect();
    const p = clamp(-r.top / cachedTot, 0, 1);
    const o = ease(clamp((p - 0.05) / 0.72, 0, 1));
    if (Math.abs(o - lastO) < 0.0004) return;
    lastO = o;

    gfSticky.style.setProperty("--p", o.toFixed(4));
    gfCard.style.setProperty("--p", o.toFixed(4));

    if (o > 0.88 && !gfBurstTriggered && isOpened) {
      gfBurstTriggered = true;
      const c = gfCard.getBoundingClientRect();
      Petals.burst(c.left + c.width / 2, c.top + c.height * 0.35, 75);
    }
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );

  window.addEventListener("resize", recalc, { passive: true });
  update();
})();

/* ==========================================================================
   LANGUAGE SWITCHER (Tamil Original Card vs English Translated Card)
   ========================================================================== */
function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const t = I18N[lang];

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) {
      el.innerHTML = t[key];
    }
  });

  if (lang === "ta") {
    tamilCardView.classList.add("active");
    englishCardView.classList.remove("active");
    langToggleBtn.textContent = "EN";
  } else {
    tamilCardView.classList.remove("active");
    englishCardView.classList.add("active");
    langToggleBtn.textContent = "தமிழ்";
  }
}

langToggleBtn.addEventListener("click", () => {
  applyLanguage(currentLang === "ta" ? "en" : "ta");
});

/* ==========================================================================
   ACTION BUTTONS: Add to Calendar, Share
   ========================================================================== */
const btnAddToCalendar = document.getElementById("btnAddToCalendar");
const btnShareInvite = document.getElementById("btnShareInvite");

if (btnShareInvite) {
  btnShareInvite.addEventListener("click", () => {
    const shareData = {
      title: currentLang === "ta" ? "ராஜலட்சுமி & யோகேஸ்வரன் — திருமண வரவேற்பு அழைப்பிதழ்" : "Rajalakshmi & Yogeswaran Wedding Reception Invitation",
      text: I18N[currentLang].shareText,
      url: window.location.href
    };

    if (navigator.share && window.isSecureContext) {
      navigator.share(shareData).catch(() => {});
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(window.location.href).then(() => {
        showToast(I18N[currentLang].linkCopiedToast);
      }).catch(() => {
        showToast(I18N[currentLang].linkCopiedToast);
      });
    } else {
      const ta = document.createElement("textarea");
      ta.value = window.location.href;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
      showToast(I18N[currentLang].linkCopiedToast);
    }
  });
}

// Add to Calendar (Friday, 22nd January 2027 • 7:00 PM – 9:00 PM IST)
if (btnAddToCalendar) {
  btnAddToCalendar.addEventListener("click", (e) => {
    e.preventDefault();

    const title = encodeURIComponent("Rajalakshmi & Yogeswaran Wedding Reception");
    const details = encodeURIComponent("Wedding Reception of Rajalakshmi with Yogeswaran at Kalyan’s Lawn & Banquet Hall, Pondicherry.\nTime: 7:00 PM – 9:00 PM.");
    const location = encodeURIComponent("Kalyans Lawn & Banquet Hall, Villianur Main Road, Arumbarthapuram, Puducherry 605110");

    const gcalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=20270122T133000Z/20270122T153000Z&details=${details}&location=${location}`;

    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Rajalakshmi Yogeswaran Wedding//EN",
      "BEGIN:VEVENT",
      "UID:wedding-reception-20270122@rajayogi",
      "DTSTAMP:20261114T000000Z",
      "DTSTART:20270122T133000Z",
      "DTEND:20270122T153000Z",
      "SUMMARY:Rajalakshmi & Yogeswaran Wedding Reception",
      "DESCRIPTION:Wedding Reception of Rajalakshmi with Yogeswaran at Kalyan's Lawn & Banquet Hall, Pondicherry.",
      "LOCATION:Kalyan's Lawn & Banquet Hall, Pondicherry",
      "STATUS:CONFIRMED",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Rajalakshmi-Yogeswaran-Reception.ics";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    window.open(gcalUrl, "_blank", "noopener,noreferrer");
  });
}

/* ==========================================================================
   LIVE COUNTDOWN TIMER
   Target Date: January 22, 2027 19:00:00 (7:00 PM IST)
   ========================================================================== */
function initCountdown() {
  const cdDays = document.getElementById("cdDays");
  const cdHours = document.getElementById("cdHours");
  const cdMinutes = document.getElementById("cdMinutes");
  const cdSeconds = document.getElementById("cdSeconds");

  const targetDate = new Date("2027-01-22T19:00:00+05:30").getTime();

  function update() {
    const now = new Date().getTime();
    const diff = targetDate - now;

    if (diff <= 0) {
      if (cdDays) cdDays.textContent = "00";
      if (cdHours) cdHours.textContent = "00";
      if (cdMinutes) cdMinutes.textContent = "00";
      if (cdSeconds) cdSeconds.textContent = "00";
      return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    if (cdDays) cdDays.textContent = d < 10 ? "0" + d : d;
    if (cdHours) cdHours.textContent = h < 10 ? "0" + h : h;
    if (cdMinutes) cdMinutes.textContent = m < 10 ? "0" + m : m;
    if (cdSeconds) cdSeconds.textContent = s < 10 ? "0" + s : s;
  }

  update();
  setInterval(update, 1000);
}

// Initialize on page load
window.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("locked");
  initFestiveGarland();
  initCountdown();
  applyLanguage("ta");
});
