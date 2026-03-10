// ============================================================
//  8-MART SURPRISE PAGE — app.js
//  • Intro: bosilganda keyingi so'z (tap-to-advance)
//  • So'z kartalar: intro tugagach har 2 SEKUNDDA bittadan avtomatik
//  • Rasmlar: barcha so'zlar chiqqach ko'rinadi
//  • Lightbox: rasmni kattalashtirish
// ============================================================

const HEARTS           = ['💖','💗','💕','🌸','💝','🌺','💓','🌷'];
const INTRO_WORDS      = ['с твоим днем', 'моя принцесса! 💖', 'нам уже почти год🤩', ' с 8 марта!', 'моя красотка😘'];
const WORD_INTERVAL_MS = 2000; // ← 2 sekund

// ── DOM ────────────────────────────────────────────────────
const $hearts = document.getElementById('hearts-container');
const $intro  = document.getElementById('intro');
const $iword  = document.getElementById('intro-word');
const $dots   = document.getElementById('intro-dots');
const $main   = document.getElementById('main-content');
const $photos = document.getElementById('photos-section');
const $lb     = document.getElementById('lightbox');
const $lbImg  = document.getElementById('lb-img');

const wordCards = [...document.querySelectorAll('.word-card')];
const photoImgs = [...document.querySelectorAll('.photo-card .img-wrap img')];

// ══════════════════════════════════════════════════════════
//  HEARTS RAIN
// ══════════════════════════════════════════════════════════
function spawnHeart() {
  const el = document.createElement('div');
  el.className   = 'falling-heart';
  el.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)];
  const size = (Math.random() * 1.5 + 0.7).toFixed(2);
  const dur  = (Math.random() * 4 + 4).toFixed(2);
  const del  = (Math.random() * 2).toFixed(2);
  el.style.cssText = `left:${Math.random()*100}vw;font-size:${size}rem;animation-duration:${dur}s;animation-delay:${del}s;`;
  $hearts.appendChild(el);
  setTimeout(() => el.remove(), (parseFloat(dur) + parseFloat(del) + 1) * 1000);
}

for (let i = 0; i < 20; i++) setTimeout(spawnHeart, i * 140);
setInterval(spawnHeart, 380);

// ══════════════════════════════════════════════════════════
//  INTRO — tap to advance
// ══════════════════════════════════════════════════════════
let introIdx  = 0;
let introLock = false;

INTRO_WORDS.forEach((_, i) => {
  const d = document.createElement('div');
  d.className = 'dot' + (i === 0 ? ' active' : '');
  d.id = `dot-${i}`;
  $dots.appendChild(d);
});

function setIntroWord(text, idx) {
  $iword.classList.add('fade-out');
  setTimeout(() => {
    $iword.textContent = text;
    $iword.classList.remove('fade-out');
    document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === idx));
  }, 320);
}

function advanceIntro() {
  if (introLock) return;
  introLock = true;
  introIdx++;

  if (introIdx < INTRO_WORDS.length) {
    setIntroWord(INTRO_WORDS[introIdx], introIdx);
    setTimeout(() => { introLock = false; }, 450);
  } else {
    $intro.classList.add('hide');
    $main.classList.add('visible');
    startWordCards();
    introLock = false;
  }
}

$intro.addEventListener('click', advanceIntro);
document.addEventListener('keydown', e => {
  if (['Space','Enter','ArrowRight'].includes(e.code) && !$intro.classList.contains('hide')) {
    e.preventDefault();
    advanceIntro();
  }
});

// ══════════════════════════════════════════════════════════
//  WORD CARDS — har 2 sekundda bittadan avtomatik
// ══════════════════════════════════════════════════════════
function startWordCards() {
  let idx = 0;

  // Birinchisi darhol (kichik kechikish)
  setTimeout(() => revealWordCard(idx++), 600);

  const iv = setInterval(() => {
    if (idx < wordCards.length) {
      revealWordCard(idx++);
    } else {
      clearInterval(iv);
      // Barcha so'zlar tugadi → rasmlarni ko'rsat
      setTimeout(showPhotos, 1000);
    }
  }, WORD_INTERVAL_MS);
}

function revealWordCard(idx) {
  const card = wordCards[idx];
  if (!card) return;
  card.classList.add('revealed');
  card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  for (let i = 0; i < 4; i++) setTimeout(spawnHeart, i * 70);
}

// ══════════════════════════════════════════════════════════
//  PHOTOS — barcha so'zlar tugagandan keyin ko'rinadi
// ══════════════════════════════════════════════════════════
function showPhotos() {
  $photos.classList.add('visible');
  setTimeout(() => $photos.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
  for (let i = 0; i < 14; i++) setTimeout(spawnHeart, i * 70);
}

// ══════════════════════════════════════════════════════════
//  LIGHTBOX
// ══════════════════════════════════════════════════════════
function openLightbox(idx) {
  const img = photoImgs[idx];
  if (!img || !img.src) return;
  $lbImg.src = img.src;
  $lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  $lb.classList.remove('open');
  $lbImg.src = '';
  document.body.style.overflow = '';
}

$lb.addEventListener('click', e => { if (e.target === $lb) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

window.openLightbox  = openLightbox;
window.closeLightbox = closeLightbox;
