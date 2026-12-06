/* =========================================================
   Abyan & Mayan · Nikah Invitation
   All page interactions live here (no inline scripts in index.html).
   ========================================================= */

/* Runs immediately (script is in <head>, not deferred) so the cover
   is in place before the page first paints. */
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- Cover: tap to open ---------- */
    const hint = document.querySelector('.scroll-hint');

    const open = () => {
        root.classList.add('opened');
        window.scrollTo(0, 0);

        setTimeout(() => {
            if (hint && window.scrollY < 40) hint.classList.add('visible');
        }, 2200);
    };

    document.getElementById('openBtn')?.addEventListener('click', open);

    document.getElementById('cover')?.addEventListener('click', (e) => {
        if (e.target.id === 'cover') open();
    });

    /* ---------- Scroll hint: hide once guests start scrolling ---------- */
    window.addEventListener('scroll', () => {
        if (!hint) return;
        hint.classList.toggle(
            'visible',
            window.scrollY < 40 && root.classList.contains('opened')
        );
    }, { passive: true });

    /* ---------- Twinkling sparkles ---------- */
    const addSparks = (parent, count, minPos, range) => {
        if (!parent) return;

        for (let i = 0; i < count; i++) {
            const s = document.createElement('i');
            s.className = 'spark';
            s.style.cssText = `
                left: ${minPos.x + Math.random() * range.x}%;
                top: ${minPos.y + Math.random() * range.y}%;
                animation-delay: ${Math.random() * 5}s;
                animation-duration: ${4 + Math.random() * 4}s;
            `;
            parent.appendChild(s);
        }
    };

    if (!reduce) {
        // around the lace frame
        addSparks(document.getElementById('hero'), 16, { x: 6, y: 6 }, { x: 88, y: 88 });
        // around the A & M initials on the cover
        addSparks(document.querySelector('.cover .mono'), 8, { x: 15, y: 10 }, { x: 70, y: 80 });
    }

    /* ---------- Countdown ---------- */
    // 22 December 2026, 4:30 PM Maldives time (UTC+5, no daylight saving)
    const TARGET = new Date('2026-12-22T16:30:00+05:00').getTime();

    const box = document.getElementById('countdownBox');
    const pad = (n) => String(n).padStart(2, '0');

    const set = (id, value) => {
        const el = document.getElementById(id);
        if (!el || el.textContent === value) return;

        el.textContent = value;

        // gentle animation when a number changes (needs .unit b.pop in style.css)
        if (!reduce) {
            el.classList.remove('pop');
            void el.offsetWidth;
            el.classList.add('pop');
        }
    };

    let timer;

    function tick() {
        const diff = TARGET - Date.now();

        if (diff <= 0) {
            box?.classList.add('is-over');
            clearInterval(timer);
            return;
        }

        const t = Math.floor(diff / 1000);

        set('d', pad(Math.floor(t / 86400)));
        set('h', pad(Math.floor((t % 86400) / 3600)));
        set('m', pad(Math.floor((t % 3600) / 60)));
        set('s', pad(t % 60));
    }

    tick();
    timer = setInterval(tick, 1000);

    /* ---------- Lace Doily Cards ----------
       Draws the doily (same shapes as lace-doily.svg) behind each
       card at its exact size, so it fits any amount of text. */

    let doilyCount = 0;

    function doilySVG(w, h, R0, lace, panel) {
      const id = "doily" + doilyCount++;
      const f = (v) => +v.toFixed(1);
      const m = R0 * 1.2;                         // lace overhang
      const NX = Math.max(3, Math.round((w - 2 * m) / (2 * R0)));
      const NY = Math.max(3, Math.round((h - 2 * m) / (2 * R0)));
      const X0 = m, Y0 = m, X1 = w - m, Y1 = h - m;
      const R = (X1 - X0) / (2 * NX), RY = (Y1 - Y0) / (2 * NY);

      const C = [];
      for (let i = 0; i < NX; i++) C.push([X0 + R * (2 * i + 1), Y0, 0, -1, R]);
      for (let i = 0; i < NY; i++) C.push([X1, Y0 + RY * (2 * i + 1), 1, 0, RY]);
      for (let i = 0; i < NX; i++) C.push([X1 - R * (2 * i + 1), Y1, 0, 1, R]);
      for (let i = 0; i < NY; i++) C.push([X0, Y1 - RY * (2 * i + 1), -1, 0, RY]);

      let edge = "";
      const holes = [];
      const circ = (x, y, r) => holes.push(`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}"/>`);
      const flake = (x, y, s) => {
        for (let i = 0; i < 6; i++) {
          const a = i * 60 + 90, ar = (a * Math.PI) / 180;
          const px = x + Math.cos(ar) * s * 0.55, py = y + Math.sin(ar) * s * 0.55;
          holes.push(`<ellipse cx="${f(px)}" cy="${f(py)}" rx="${f(s * 0.42)}" ry="${f(s * 0.16)}" transform="rotate(${a} ${f(px)} ${f(py)})"/>`);
          const b = ar + Math.PI / 6;
          circ(x + Math.cos(b) * s * 1.05, y + Math.sin(b) * s * 1.05, s * 0.11);
        }
      };

      C.forEach(([cx, cy, nx, ny, r], k) => {
        const tx = -ny, ty = nx;
        const a = [cx - tx * r, cy - ty * r];
        edge += (k ? "L" : "M") + f(a[0]) + " " + f(a[1]);
        let prev = a;
        for (let j = 1; j <= 5; j++) {
          const t = (Math.PI * j) / 5;
          const px = cx - tx * r * Math.cos(t) + nx * r * 0.9 * Math.sin(t);
          const py = cy - ty * r * Math.cos(t) + ny * r * 0.9 * Math.sin(t);
          const seg = Math.hypot(px - prev[0], py - prev[1]) / 2;
          edge += `A${f(seg)} ${f(seg)} 0 0 1 ${f(px)} ${f(py)}`;
          prev = [px, py];
        }
        flake(cx + nx * r * 0.15, cy + ny * r * 0.15, r * 0.62);
        circ(cx + tx * r - nx * r * 0.55, cy + ty * r - ny * r * 0.55, r * 0.1);
      });
      edge += "Z";

      const corners = [[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]];
      const cornerFill = corners.map(([x, y]) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(R * 0.9)}"/>`).join("");
      corners.forEach(([x, y]) => circ(x, y, R * 0.16));

      const P = R * 0.727, hr = R * 0.079;
      for (let i = 0; i <= NX * 2; i++) {
        const x = X0 + P + ((X1 - X0 - 2 * P) * i) / (NX * 2);
        circ(x, Y0 + R * 0.95, hr);
        circ(x, Y1 - R * 0.95, hr);
      }
      for (let i = 1; i < NY * 2; i++) {
        const y = Y0 + P + ((Y1 - Y0 - 2 * P) * i) / (NY * 2);
        circ(X0 + RY * 0.95, y, hr);
        circ(X1 - RY * 0.95, y, hr);
      }

      const inset = R * 1.25;
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f(w)} ${f(h)}" aria-hidden="true">
        <defs><mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="${f(w)}" height="${f(h)}">
          <path d="${edge}" fill="#fff"/><g fill="#fff">${cornerFill}</g><g fill="#000">${holes.join("")}</g>
        </mask></defs>
        <rect width="${f(w)}" height="${f(h)}" fill="${lace}" mask="url(#${id})"/>
        <rect x="${f(X0 + inset)}" y="${f(Y0 + inset)}" width="${f(X1 - X0 - 2 * inset)}" height="${f(Y1 - Y0 - 2 * inset)}" fill="${panel}"/>
      </svg>`;
    }

    const cards = document.querySelectorAll(".panel, .dua");

    cards.forEach((card) => {
      const layer = document.createElement("div");
      layer.className = "doily";
      card.prepend(layer);
      card.classList.add("has-lace");
      [...card.children].forEach((el, i) => el.style.setProperty("--i", i));

      let last = "";
      const draw = () => {
        const w = Math.round(card.offsetWidth), h = Math.round(card.offsetHeight);
        const cs = getComputedStyle(card);
        const R = parseFloat(cs.getPropertyValue("--lace-r")) || 17;
        const key = [w, h, R].join();
        if (key === last || !w) return;
        last = key;
        layer.innerHTML = doilySVG(
          w, h, R,
          cs.getPropertyValue("--lace-color").trim() || "#f4f2ef",
          cs.getPropertyValue("--lace-panel").trim() || "#efede9",
        );
      };

      draw();
      if ("ResizeObserver" in window) new ResizeObserver(draw).observe(card);
      else addEventListener("resize", draw);
      if (document.fonts) document.fonts.ready.then(draw);
    });


    /* ---------- Scroll-triggered reveals ---------- */
    const items = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                    io.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -6% 0px'
        });

        items.forEach((item) => io.observe(item));
    } else {
        items.forEach((item) => item.classList.add('in'));
    }

    /* ---------- Copy address ---------- */
    const ADDRESS = "10th floor, H. Veheli, K. Male'";
    const copyBtn = document.getElementById('copyBtn');
    let reset;

    async function copy(text) {
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text);
        }

        // fallback for browsers without the Clipboard API
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.cssText = 'position:fixed;opacity:0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        ta.remove();

        if (!ok) throw new Error('Copy failed');
    }

    copyBtn?.addEventListener('click', async () => {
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

    /* ---------- Add to calendar (.ics) ---------- */
    // 4:30 PM Maldives time = 11:30 UTC. Event length: 2 hours.
    document.getElementById('calBtn')?.addEventListener('click', () => {
        const ics = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'PRODID:-//Nikah Invitation//EN',
            'BEGIN:VEVENT',
            'UID:nikah-abyan-mayan-20261222@invitation',
            'DTSTAMP:20261203T000000Z',
            'DTSTART:20261222T113000Z',
            'DTEND:20261222T133000Z',
            'SUMMARY:Nikah of Abyan & Mayan',
            "LOCATION:10th floor\\, H. Veheli\\, K. Male'",
            'URL:https://maps.app.goo.gl/FKVHL5oHULEjba6J9',
            'END:VEVENT',
            'END:VCALENDAR'
        ].join('\r\n');

        const url = URL.createObjectURL(
            new Blob([ics], { type: 'text/calendar;charset=utf-8' })
        );

        const a = document.createElement('a');
        a.href = url;
        a.download = 'abyan-and-mayan-nikah.ics';
        document.body.appendChild(a);
        a.click();
        a.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
});