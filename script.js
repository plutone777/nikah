
(() => {
  'use strict';

  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Cover: tap to open ---------- */
  const cover = document.getElementById('cover');
  const openBtn = document.getElementById('openBtn');

  const openInvitation = () => {
      root.classList.add('opened');
      window.scrollTo(0, 0);

      showScrollHint();
  };

  if (openBtn) {
    openBtn.addEventListener('click', openInvitation);
  }

  if (cover) {
    cover.addEventListener('click', e => {
      if (e.target === cover) {
        openInvitation();
      }
    });
  }

  /* ---------- Twinkling sparkles in the hero ---------- */
  if (!reduce) {
    const hero = document.getElementById('hero');

    if (hero) {
      for (let i = 0; i < 16; i++) {
        const s = document.createElement('i');
        s.className = 'spark';

        s.style.cssText = `
          left: ${6 + Math.random() * 88}%;
          top: ${6 + Math.random() * 88}%;
          animation-delay: ${Math.random() * 5}s;
          animation-duration: ${4 + Math.random() * 4}s;
        `;

        hero.appendChild(s);
      }
    }
  }

  /* ---------- Twinkling sparkles around cover initials ---------- */
  if (!reduce) {
      const mono = document.querySelector('.cover .mono');

      if (mono) {
          for (let i = 0; i < 12; i++) {
              const s = document.createElement('i');
              s.className = 'spark';

              s.style.cssText = `
                  left: ${Math.random() * 130 - 15}%;
                  top: ${Math.random() * 130 - 15}%;
                  animation-delay: ${Math.random() * 5}s;
                  animation-duration: ${3 + Math.random() * 4}s;
              `;

              mono.appendChild(s);
          }
      }
  }

  /* ---------- Countdown ---------- */
  // December 22, 2026 at 3 PM Maldives time (UTC+5)
  const TARGET = new Date('2026-12-22T15:00:00+05:00').getTime();

  const box = document.getElementById('countdownBox');

  const pad = n => String(n).padStart(2, '0');

  const set = (id, value) => {
    const el = document.getElementById(id);

    if (!el) return;

    if (el.textContent !== value) {
      el.textContent = value;

      if (!reduce) {
        el.classList.remove('pop');
        void el.offsetWidth;
        el.classList.add('pop');
      }
    }
  };

  let timer;

  function tick() {
    const diff = TARGET - Date.now();

    if (diff <= 0) {
      if (box) box.classList.add('is-over');
      clearInterval(timer);
      return;
    }

    const t = Math.floor(diff / 1000);

    set('d', pad(Math.floor(t / 86400)));
    set('h', pad(Math.floor(t % 86400 / 3600)));
    set('m', pad(Math.floor(t % 3600 / 60)));
    set('s', pad(t % 60));
  }

  tick();
  timer = setInterval(tick, 1000);

  /* ---------- Scroll-triggered reveals ---------- */
  const items = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -6% 0px'
    });

    items.forEach(item => io.observe(item));
  } else {
    items.forEach(item => item.classList.add('in'));
  }

  /* ---------- Copy address ---------- */
  const ADDRESS = "9th floor, H. Veheli, K. Male'";

  const copyBtn = document.getElementById('copyBtn');

  let reset;

  async function copy(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }

    // Fallback for browsers without Clipboard API
    const ta = document.createElement('textarea');

    ta.value = text;
    ta.style.cssText = 'position:fixed;opacity:0';

    document.body.appendChild(ta);
    ta.select();

    const success = document.execCommand('copy');
    ta.remove();

    if (!success) {
      throw new Error('Copy failed');
    }
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await copy(ADDRESS);
        copyBtn.textContent = 'Copied!';
      } catch {
        copyBtn.textContent = 'Press & hold to copy';
      }

      clearTimeout(reset);

      reset = setTimeout(() => {
        copyBtn.textContent = 'Copy Address';
      }, 1800);
    });
  }

  /* ---------- Add to calendar (.ics) ---------- */
  const calBtn = document.getElementById('calBtn');

  if (calBtn) {
    calBtn.addEventListener('click', () => {
      const ics = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Nikah Invitation//EN',
        'BEGIN:VEVENT',
        'UID:nikah-abyan-mayan-20261222@invitation',
        'DTSTAMP:20261203T000000Z',
        'DTSTART:20261222T100000Z',
        'DTEND:20261222T120000Z',
        'SUMMARY:Nikah of Abyan & Mayan',
        "LOCATION:9th floor\\, H. Veheli\\, K. Male'",
        'URL:https://maps.app.goo.gl/FKVHL5oHULEjba6J9',
        'END:VEVENT',
        'END:VCALENDAR'
      ].join('\r\n');

      const blob = new Blob([ics], {
        type: 'text/calendar;charset=utf-8'
      });

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');

      a.href = url;
      a.download = 'abyan-and-mayan-nikah.ics';

      document.body.appendChild(a);
      a.click();
      a.remove();

      URL.revokeObjectURL(url);
    });
  }

  /* ---------- Scroll Hint ---------- */
  const scrollHint = document.querySelector('.scroll-hint');
  let hintTimer;

  function showScrollHint() {
      if (!scrollHint) return;

      clearTimeout(hintTimer);

      hintTimer = setTimeout(() => {
          if (window.scrollY < 10) {
              scrollHint.classList.add('visible');
          }
      }, 3000);
  }

  /* ---------- Theme Switch ---------- */
  const themeToggle = document.getElementById('themeToggle');

  if (themeToggle) {
      themeToggle.addEventListener('click', () => {
          const isBlack = document.body.classList.toggle('theme-black');

          const label = themeToggle.querySelector('.theme-label');

          if (label) {
              label.textContent = isBlack
                  ? 'ORIGINAL THEME'
                  : 'CHANGE THEME';
          }

          themeToggle.setAttribute('aria-pressed', String(isBlack));

          themeToggle.setAttribute(
              'aria-label',
              isBlack
                  ? 'Switch to original maroon and sand theme'
                  : 'Switch to black and burgundy theme'
          );
      });
  }

  window.addEventListener('scroll', () => {
      if (window.scrollY > 10 && scrollHint) {
          scrollHint.classList.remove('visible');
          clearTimeout(hintTimer);
      }
  }, { passive: true });

})();
