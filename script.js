/* ============================================================
   LANGKAH BERDAYA INDONESIA — script.js
   Handles:
     1. Intro animation (4-frame sequence)
     2. Language selection & i18n
     3. Scroll reveal
     4. Navbar scroll effect
   ============================================================ */

'use strict';

/* ──────────────────────────────────────────────
   i18n STRINGS
   ────────────────────────────────────────────── */
const i18n = {
  id: {
    'nav.tentang':       'Tentang',
    'nav.program':       'Program',
    'nav.dampak':        'Dampak',
    'nav.kontak':        'Kontak',
    'nav.donasi':        'Donasi',
    'hero.tag':          'NGO Pemberdayaan Masyarakat',
    'hero.h1a':          'Melangkah Maju',
    'hero.h1b':          'Bersama,',
    'hero.h1c':          'Tumbuh Berdaya',
    'hero.desc':         'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque vehicula libero id nunc faucibus, vel tincidunt ante laoreet. Sed vitae turpis vel orci placerat sodales a in nulla.',
    'hero.cta1':         'Lihat Program',
    'hero.cta2':         'Tentang Kami →',
    'stat.1':            'Penerima Manfaat',
    'stat.2':            'Kota Terjangkau',
    'stat.3':            'Tahun Beroperasi',
    'marquee.1':         'Pemberdayaan Masyarakat',
    'marquee.2':         'Pendidikan Inklusif',
    'marquee.3':         'Kemandirian Ekonomi',
    'marquee.4':         'Keadilan Sosial',
    'marquee.5':         'Perubahan Nyata',
    'about.tag':         'Tentang Kami',
    'about.title':       'Gerakan Pemberdayaan<br/>yang Berkelanjutan',
    'about.quote':       'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque vehicula libero id nunc faucibus vel tincidunt.',
    'about.quoteAttr':   '— Visi Langkah Berdaya Indonesia',
    'about.founded':     'Didirikan',
    'about.p1':          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque vehicula libero id nunc faucibus, vel tincidunt ante laoreet. Sed vitae turpis vel orci placerat sodales.',
    'about.p2':          'Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Donec ac urna eu ligula viverra fringilla in vitae magna.',
    'pillar.1.title':    'Edukasi',
    'pillar.1.desc':     'Lorem ipsum dolor sit amet consectetur.',
    'pillar.2.title':    'Ekonomi',
    'pillar.2.desc':     'Quisque vehicula libero id nunc faucibus.',
    'pillar.3.title':    'Advokasi',
    'pillar.3.desc':     'Vel tincidunt ante laoreet sed vitae.',
    'pillar.4.title':    'Komunitas',
    'pillar.4.desc':     'Turpis vel orci placerat sodales nulla.',
    'prog.tag':          'Program Kami',
    'prog.title':        'Apa yang<br/>Kami Kerjakan',
    'prog.cta':          'Lihat Semua',
    'prog.feat':         'Unggulan',
    'prog.eco':          'Ekonomi',
    'prog.adv':          'Advokasi',
    'prog.com':          'Komunitas',
    'prog.1.title':      'Lorem Ipsum Dolor Sit Amet',
    'prog.1.desc':       'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque vehicula libero id nunc faucibus, vel tincidunt ante laoreet et netus.',
    'prog.2.title':      'Consectetur Adipiscing UMKM',
    'prog.2.desc':       'Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.',
    'prog.3.title':      'Vehicula Libero Faucibus',
    'prog.3.desc':       'Donec ac urna eu ligula viverra fringilla in vitae magna sed porttitor neque commodo.',
    'prog.4.title':      'Tincidunt Ante Laoreet',
    'prog.4.desc':       'Sed vitae turpis vel orci placerat sodales consequat fringilla magna in nulla condimentum.',
    'impact.tag':        'Dampak Nyata',
    'impact.title':      'Angka yang<br/>Berbicara',
    'impact.desc':       'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque vehicula libero id nunc faucibus vel tincidunt ante laoreet.',
    'impact.1':          'Lorem ipsum dolor penerima manfaat seluruh Indonesia',
    'impact.2':          'Kota dan kabupaten consectetur adipiscing',
    'impact.3':          'UMKM lorem ipsum berhasil didampingi',
    'impact.4':          'Tingkat keberhasilan dolor sit amet program',
    'cta.title':         'Lorem Ipsum<br/>Dolor Sit Amet',
    'cta.desc':          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque vehicula libero faucibus.',
    'cta.donate':        'Donasi Sekarang',
    'cta.volunteer':     'Jadi Relawan',
    'footer.tagline':    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque vehicula libero id nunc faucibus vel tincidunt.',
    'footer.nav':        'Navigasi',
    'footer.prog':       'Program',
    'footer.contact':    'Kontak',
    'footer.made':       'Dibuat dengan semangat perubahan',
  },
  en: {
    'nav.tentang':       'About',
    'nav.program':       'Programs',
    'nav.dampak':        'Impact',
    'nav.kontak':        'Contact',
    'nav.donasi':        'Donate',
    'hero.tag':          'Community Empowerment NGO',
    'hero.h1a':          'Moving Forward',
    'hero.h1b':          'Together,',
    'hero.h1c':          'Grow Empowered',
    'hero.desc':         'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque vehicula libero id nunc faucibus, vel tincidunt ante laoreet. Sed vitae turpis vel orci placerat sodales a in nulla.',
    'hero.cta1':         'View Programs',
    'hero.cta2':         'About Us →',
    'stat.1':            'Beneficiaries',
    'stat.2':            'Cities Reached',
    'stat.3':            'Years Operating',
    'marquee.1':         'Community Empowerment',
    'marquee.2':         'Inclusive Education',
    'marquee.3':         'Economic Independence',
    'marquee.4':         'Social Justice',
    'marquee.5':         'Real Change',
    'about.tag':         'About Us',
    'about.title':       'A Sustainable<br/>Empowerment Movement',
    'about.quote':       'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque vehicula libero id nunc faucibus vel tincidunt.',
    'about.quoteAttr':   '— Vision of Langkah Berdaya Indonesia',
    'about.founded':     'Founded',
    'about.p1':          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque vehicula libero id nunc faucibus, vel tincidunt ante laoreet. Sed vitae turpis vel orci placerat sodales.',
    'about.p2':          'Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Donec ac urna eu ligula viverra fringilla in vitae magna.',
    'pillar.1.title':    'Education',
    'pillar.1.desc':     'Lorem ipsum dolor sit amet consectetur.',
    'pillar.2.title':    'Economy',
    'pillar.2.desc':     'Quisque vehicula libero id nunc faucibus.',
    'pillar.3.title':    'Advocacy',
    'pillar.3.desc':     'Vel tincidunt ante laoreet sed vitae.',
    'pillar.4.title':    'Community',
    'pillar.4.desc':     'Turpis vel orci placerat sodales nulla.',
    'prog.tag':          'Our Programs',
    'prog.title':        'What We<br/>Work On',
    'prog.cta':          'See All',
    'prog.feat':         'Featured',
    'prog.eco':          'Economy',
    'prog.adv':          'Advocacy',
    'prog.com':          'Community',
    'prog.1.title':      'Lorem Ipsum Dolor Sit Amet',
    'prog.1.desc':       'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque vehicula libero id nunc faucibus, vel tincidunt ante laoreet et netus.',
    'prog.2.title':      'Consectetur Adipiscing SME',
    'prog.2.desc':       'Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.',
    'prog.3.title':      'Vehicula Libero Faucibus',
    'prog.3.desc':       'Donec ac urna eu ligula viverra fringilla in vitae magna sed porttitor neque commodo.',
    'prog.4.title':      'Tincidunt Ante Laoreet',
    'prog.4.desc':       'Sed vitae turpis vel orci placerat sodales consequat fringilla magna in nulla condimentum.',
    'impact.tag':        'Real Impact',
    'impact.title':      'Numbers That<br/>Speak',
    'impact.desc':       'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque vehicula libero id nunc faucibus vel tincidunt ante laoreet.',
    'impact.1':          'Direct beneficiaries across Indonesia',
    'impact.2':          'Cities and districts reached by programs',
    'impact.3':          'SMEs successfully mentored and grown',
    'impact.4':          'Program success rate lorem ipsum',
    'cta.title':         'Lorem Ipsum<br/>Dolor Sit Amet',
    'cta.desc':          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque vehicula libero faucibus.',
    'cta.donate':        'Donate Now',
    'cta.volunteer':     'Become a Volunteer',
    'footer.tagline':    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque vehicula libero id nunc faucibus vel tincidunt.',
    'footer.nav':        'Navigation',
    'footer.prog':       'Programs',
    'footer.contact':    'Contact',
    'footer.made':       'Built with the spirit of change',
  }
};

/* ──────────────────────────────────────────────
   GLOBAL STATE
   ────────────────────────────────────────────── */
let currentLang = 'id';

/* ──────────────────────────────────────────────
   INTRO ANIMATION — 4-frame sequence
   ────────────────────────────────────────────── */
function runIntro() {
  const logomark   = document.getElementById('introLogomark');
  const words      = document.querySelectorAll('.intro-word');
  const lockup     = document.getElementById('introLockup');
  const langPicker = document.getElementById('introLang');

  // ── FRAME 1 (t=200ms): Logomark pops in
  setTimeout(() => {
    logomark.classList.add('pop-in');
  }, 200);

  // ── FRAME 2 (t=750ms): Words slide out to the RIGHT from the logo
  //    each word is clipped inside .intro-word-clip, starts at translateX(-110%)
  setTimeout(() => {
    words.forEach((w, i) => {
      setTimeout(() => {
        w.classList.add('slide-in');
      }, i * 160);
    });
  }, 750);

  // ── FRAME 3 (t=2200ms): Lockup shifts UP, language picker rises
  setTimeout(() => {
    lockup.classList.add('shift-up');
    langPicker.classList.add('show');
  }, 2200);
}

/* ──────────────────────────────────────────────
   LANGUAGE SELECTION → FLIP to navbar
   ────────────────────────────────────────────── */
function selectLang(btn) {
  currentLang = btn.dataset.lang;

  // mark selected state briefly
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');

  setTimeout(() => {
    flyLockupToNavbar();
  }, 350);
}

function flyLockupToNavbar() {
  const intro   = document.getElementById('intro');
  const lockup  = document.getElementById('introLockup');
  const navLogo = document.getElementById('navLogomark');   // target in navbar

  // 1. Measure where the lockup is RIGHT NOW (source rect)
  const srcRect = lockup.getBoundingClientRect();

  // 2. Reveal site + navbar so we can measure the target
  const site    = document.getElementById('site');
  site.classList.remove('hidden');
  applyLang(currentLang);
  document.getElementById('langLabel').textContent = currentLang === 'id' ? 'EN' : 'ID';

  // Slide navbar in immediately (needed to measure target)
  const navbar  = document.getElementById('navbar');
  navbar.classList.add('slide-in');

  // 3. Wait one frame for navbar to be in DOM & painted
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {

      const dstRect = navLogo.getBoundingClientRect();

      // Calculate scale: how much smaller is the target vs source
      const scaleX = dstRect.width  / srcRect.width;
      const scaleY = dstRect.height / srcRect.height;

      // Calculate translation to move center→center
      const srcCX = srcRect.left + srcRect.width  / 2;
      const srcCY = srcRect.top  + srcRect.height / 2;
      const dstCX = dstRect.left + dstRect.width  / 2;
      const dstCY = dstRect.top  + dstRect.height / 2;
      const tx = dstCX - srcCX;
      const ty = dstCY - srcCY;

      // 4. Animate the lockup from its current position → navbar position
      lockup.animate([
        {
          transform: `translate(0, 0) scale(1)`,
          opacity: 1,
          transformOrigin: 'center center'
        },
        {
          transform: `translate(${tx}px, ${ty}px) scale(${scaleX})`,
          opacity: 0,
          transformOrigin: 'center center'
        }
      ], {
        duration: 600,
        easing: 'cubic-bezier(0.55, 0, 0.85, 0.15)',
        fill: 'forwards'
      });

      // 5. Fade out the intro overlay slightly after lockup starts moving
      setTimeout(() => {
        intro.classList.add('fade-out');
      }, 300);

      // 6. Pop in the navbar logo once the lockup arrives
      setTimeout(() => {
        navLogo.style.animation = 'navLogoPop 0.4s cubic-bezier(0.34,1.56,0.64,1) forwards';
      }, 550);

      // 7. Clean up intro
      setTimeout(() => {
        intro.remove();
        initReveal();
      }, 900);

    });
  });
}

/* ──────────────────────────────────────────────
   TOGGLE LANG (in navbar)
   ────────────────────────────────────────────── */
function toggleLang() {
  currentLang = currentLang === 'id' ? 'en' : 'id';
  applyLang(currentLang);
  document.getElementById('langLabel').textContent = currentLang === 'id' ? 'EN' : 'ID';
}

/* ──────────────────────────────────────────────
   APPLY TRANSLATIONS
   ────────────────────────────────────────────── */
function applyLang(lang) {
  const strings = i18n[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (strings[key] !== undefined) {
      el.innerHTML = strings[key];
    }
  });
}

/* ──────────────────────────────────────────────
   SCROLL REVEAL
   ────────────────────────────────────────────── */
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ──────────────────────────────────────────────
   NAVBAR SCROLL EFFECT
   ────────────────────────────────────────────── */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });
}

/* ──────────────────────────────────────────────
   BOOT
   ────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  runIntro();
  initNavbarScroll();
});
