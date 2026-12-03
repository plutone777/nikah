document.documentElement.classList.add('js')</script>
<style>
/* ---------- Palette from the invitation ---------- */
:root{
  --maroon:#3a0d0d; --maroon-deep:#2a0808; --sand:#b9b19f; --ink:#38100d;
  --script:'Pinyon Script','Cormorant Garamond',cursive;
  --serif:'Cormorant Garamond',Georgia,serif;
  --sans:'Jost',system-ui,sans-serif;
  --arabic:'Amiri','Aref Ruqaa',serif;
  --ease:cubic-bezier(.22,.7,.2,1);
  /* lace-like perforated texture, reused by the page and the cover */
  --bg:radial-gradient(ellipse at 50% 40%,transparent 30%,var(--maroon-deep) 105%),
       radial-gradient(circle,rgba(0,0,0,.4) 1.3px,transparent 1.8px) 0 0/10px 10px,
       radial-gradient(circle,rgba(0,0,0,.24) 1.3px,transparent 1.8px) 5px 5px/10px 10px,
       var(--maroon);
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{background:var(--bg);color:var(--sand);font-family:var(--sans);text-align:center;overflow-x:hidden;min-height:100vh}
.js:not(.opened) body{overflow:hidden;height:100vh}
.eyebrow{font-size:.78rem;letter-spacing:.22em;text-transform:uppercase;line-height:1.8;text-wrap:balance}
.arabic{font-family:var(--arabic);direction:rtl;line-height:2.1}

/* Reusable ornament: line — eight-point star — line */
.orn{display:flex;align-items:center;justify-content:center;gap:12px;color:currentColor;opacity:.7;margin:22px auto;width:min(220px,70%)}
.orn::before,.orn::after{content:"";flex:1;height:1px;background:currentColor;opacity:.5}
.orn svg{width:16px;height:16px;flex:none}

/* ---------- Cover (tap to open) ---------- */
.cover{position:fixed;inset:0;z-index:50;background:var(--bg);display:none;flex-direction:column;align-items:center;justify-content:center;gap:18px;
  transition:opacity 1.1s var(--ease),transform 1.4s var(--ease),visibility 0s 1.4s}
.js .cover{display:flex}
.opened .cover{opacity:0;transform:scale(1.08);visibility:hidden;pointer-events:none}
.cover .mono{font-family:var(--script);font-size:clamp(5rem,30vw,8rem);line-height:1;animation:float 5s ease-in-out infinite alternate}
.cover .open{margin-top:18px;background:none;border:1px solid rgba(185,177,159,.55);color:var(--sand);font:500 .76rem var(--sans);letter-spacing:.3em;text-transform:uppercase;
  padding:16px 30px;border-radius:999px;cursor:pointer;transition:transform .4s var(--ease),background .4s,color .4s}
.cover .open:hover{background:var(--sand);color:var(--maroon)}
.cover .open:active{transform:scale(.96)}
@keyframes float{to{transform:translateY(-8px)}}

/* ---------- Hero ---------- */
.hero{position:relative;min-height:100svh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:48px 20px;overflow:hidden}
.hero::before{ /* soft breathing glow behind the names */
  content:"";position:absolute;width:120vmin;height:120vmin;max-width:900px;max-height:900px;left:50%;top:50%;margin:-60vmin 0 0 -60vmin;
  background:radial-gradient(circle,rgba(185,177,159,.13),transparent 62%);animation:breathe 8s ease-in-out infinite alternate;pointer-events:none}
@keyframes breathe{from{transform:scale(.9);opacity:.5}to{transform:scale(1.08);opacity:1}}
.frame{position:absolute;inset:3% 4%;width:92%;height:94%;pointer-events:none;opacity:0;transform:scale(.97);animation:frameIn 2s var(--ease) .3s forwards;animation-play-state:paused}
.opened .frame{animation-play-state:running}
.frame path{fill:rgba(20,2,2,.2);stroke:var(--sand);stroke-opacity:.5;stroke-width:2.4;stroke-dasharray:1 7;stroke-linecap:round;vector-effect:non-scaling-stroke}
@keyframes frameIn{to{opacity:1;transform:none}}
.hero-inner{position:relative;width:100%;max-width:440px;display:flex;flex-direction:column;align-items:center;gap:22px}
.bismillah{font-family:'Aref Ruqaa',serif;font-size:2rem;line-height:1.5;direction:rtl}
.names{font-family:var(--script);font-weight:400;line-height:.9;font-size:clamp(4.4rem,25vw,7.8rem);margin:4px 0}
.names span{display:block}
.names .amp{font-size:.6em;margin:.05em 0}
.date{font-family:var(--serif);font-style:italic;font-weight:500;font-size:1.3rem;letter-spacing:.16em;text-transform:uppercase}
.scroll-hint{position:absolute;bottom:20px;left:0;right:0;font-size:.64rem;letter-spacing:.32em;text-transform:uppercase;opacity:.55}
.scroll-hint::after{content:"";display:block;width:1px;height:28px;background:var(--sand);margin:8px auto 0;transform-origin:top;animation:drip 2.4s var(--ease) infinite}
@keyframes drip{0%{transform:scaleY(0);opacity:1}60%{transform:scaleY(1);opacity:1}100%{transform:scaleY(1);opacity:0}}
.spark{position:absolute;width:3px;height:3px;border-radius:50%;background:var(--sand);opacity:0;animation:twinkle 5s ease-in-out infinite}
@keyframes twinkle{0%,100%{opacity:0;transform:scale(.5)}50%{opacity:.7;transform:scale(1.4)}}

/* entrance: staggered fade + upward drift, held until the cover is opened */
.rise{opacity:0;transform:translateY(24px);animation:rise 1.3s var(--ease) forwards;animation-delay:calc(var(--i,0)*.25s + .35s)}
.js .rise{animation-play-state:paused}
.opened .rise{animation-play-state:running}
@keyframes rise{to{opacity:1;transform:none}}

/* ---------- Sections ---------- */
.wrap{width:100%;max-width:460px;margin:0 auto;padding:0 20px}
.block{padding:56px 0}
.verse{font-size:1.65rem}
.trans{font-family:var(--serif);font-style:italic;font-size:1.2rem;line-height:1.7;margin-top:6px;opacity:.9}
.cite{font-size:.68rem;letter-spacing:.26em;text-transform:uppercase;opacity:.6;margin-top:14px}

.panel{background:var(--sand);color:var(--ink);border-radius:28px;padding:44px 24px;position:relative;box-shadow:0 22px 50px rgba(0,0,0,.4)}
.panel::before{content:"";position:absolute;inset:9px;border:1.5px dotted rgba(56,16,13,.45);border-radius:20px;pointer-events:none}
.panel h2{font-family:var(--script);font-weight:400;font-size:2.8rem;line-height:1.1}
.bigdate{display:flex;align-items:center;justify-content:center;gap:18px;margin-top:6px}
.bigdate .n{font-family:var(--serif);font-style:italic;font-weight:600;font-size:5.6rem;line-height:1}
.bigdate .t{text-align:left;font-family:var(--serif);font-style:italic;font-size:1.5rem;line-height:1.3;padding-left:18px;border-left:1px solid rgba(56,16,13,.4)}
.venue{font-family:var(--serif);font-style:italic;font-weight:600;font-size:1.6rem;line-height:1.3}

/* countdown sits on the maroon */
.countdown{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:22px}
.unit{border:1px dotted rgba(185,177,159,.5);border-radius:18px;padding:16px 4px 12px;background:rgba(20,2,2,.25)}
.unit b{display:block;font-family:var(--serif);font-style:italic;font-weight:600;font-size:clamp(2rem,10vw,2.8rem);line-height:1;font-variant-numeric:tabular-nums}
.unit b.pop{animation:pop .5s var(--ease)}
@keyframes pop{from{opacity:.2;transform:translateY(-8px)}to{opacity:1;transform:none}}
.unit small{display:block;margin-top:8px;font-size:.6rem;letter-spacing:.2em;text-transform:uppercase;opacity:.7}
.married{display:none;font-family:var(--script);font-size:3rem;line-height:1.15;margin-top:18px}
.is-over .countdown{display:none}
.is-over .married{display:block}

.actions{display:flex;flex-direction:column;gap:12px;margin-top:26px}
.btn{appearance:none;border:1.5px solid var(--ink);background:var(--ink);color:var(--sand);font:500 .76rem var(--sans);letter-spacing:.18em;text-transform:uppercase;text-decoration:none;
  padding:16px 22px;border-radius:999px;cursor:pointer;transition:transform .35s var(--ease),background .35s,color .35s}
.btn.ghost{background:transparent;color:var(--ink)}
.btn:hover{transform:translateY(-2px)}
.btn:active{transform:scale(.97)}
.btn.ghost:hover{background:var(--ink);color:var(--sand)}
.btn:focus-visible,.open:focus-visible{outline:2px solid currentColor;outline-offset:3px}

.dua{border:1px dotted rgba(185,177,159,.5);border-radius:24px;padding:30px 20px;background:rgba(20,2,2,.25);margin-top:18px}
.dua .arabic{font-size:1.55rem}

footer{padding:30px 20px 64px}
footer .script{font-family:var(--script);font-size:2.6rem}

/* ---------- Scroll reveals (transform + opacity) ---------- */
.reveal{opacity:0;transform:translateY(32px) scale(.985);transition:opacity 1.1s var(--ease),transform 1.1s var(--ease);will-change:transform,opacity}
.reveal.in{opacity:1;transform:none}

@media (min-width:700px){.actions{flex-direction:row;justify-content:center}.hero-inner,.wrap{max-width:520px}}
@media (prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  *,*::before,*::after{animation:none!important;transition:none!important}
  .rise,.reveal,.frame{opacity:1;transform:none}
  .spark{display:none}
}
</style>
</head>
<body>

<!-- Eight-point star (Khatam) used in dividers -->
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="star" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.3"><rect x="5" y="5" width="14" height="14"/><rect x="5" y="5" width="14" height="14" transform="rotate(45 12 12)"/></g><circle cx="12" cy="12" r="1.6" fill="currentColor"/></symbol>
</svg>

<!-- ============ COVER ============ -->
<div class="cover" id="cover">
  <div class="mono" aria-hidden="true">A <span style="font-size:.5em">&amp;</span> M</div>
  <p class="eyebrow">The Nikah of Abyan &amp; Mayan</p>
  <button class="open" id="openBtn" type="button">Open Invitation</button>
</div>

<!-- ============ HERO ============ -->
<header class="hero" id="hero">
  <svg class="frame" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    <path d="M14,6 C30,6 40,3 50,3 C60,3 70,6 86,6 Q94,6 94,14 C94,30 97,40 97,50 C97,60 94,70 94,86 Q94,94 86,94 C70,94 60,97 50,97 C40,97 30,94 14,94 Q6,94 6,86 C6,70 3,60 3,50 C3,40 6,30 6,14 Q6,6 14,6 Z"/>
  </svg>
  <div class="hero-inner">
    <div class="bismillah rise" style="--i:0" lang="ar" aria-label="Bismillah ir-Rahman ir-Raheem">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>
    <p class="eyebrow rise" style="--i:1">We request your duas and presence<br>at our Nikah</p>
    <h1 class="names" aria-label="Abyan and Mayan">
      <span class="rise" style="--i:2">Abyan</span>
      <span class="amp rise" style="--i:3" aria-hidden="true">&amp;</span>
      <span class="rise" style="--i:4">Mayan</span>
    </h1>
    <p class="date rise" style="--i:5"><time datetime="2026-12-22T15:00+05:00">December 22 2026</time></p>
  </div>
  <div class="scroll-hint rise" style="--i:7" aria-hidden="true">Scroll</div>
</header>

<main>
  <!-- ============ VERSE ============ -->
  <section class="block reveal">
    <div class="wrap">
      <p class="arabic verse" lang="ar">وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً</p>
      <div class="orn"><svg><use href="#star"/></svg></div>
      <p class="trans">“And among His signs is that He created for you spouses from among yourselves, that you may find tranquility in them, and He placed between you affection and mercy.”</p>
      <p class="cite">Surah Ar-Rum · 30:21</p>
    </div>
  </section>

  <!-- ============ DETAILS ============ -->
  <section class="block" style="padding-top:8px">
    <div class="wrap">
      <div class="panel reveal">
        <h2>The Nikah</h2>
        <div class="orn"><svg><use href="#star"/></svg></div>
        <div class="bigdate">
          <span class="n">22</span>
          <span class="t">December<br>2026</span>
        </div>
        <p class="eyebrow" style="margin-top:16px">Tuesday · 3:00 PM · Maldives Time</p>
        <div class="actions"><button class="btn ghost" id="calBtn" type="button">Add to Calendar</button></div>
      </div>
    </div>
  </section>

  <!-- ============ COUNTDOWN ============ -->
  <section class="block reveal" style="padding-top:8px" id="countdownBox">
    <div class="wrap">
      <p class="eyebrow">Counting down to our Nikah</p>
      <div class="countdown" role="timer" aria-label="Countdown to the Nikah">
        <div class="unit"><b id="d">00</b><small>Days</small></div>
        <div class="unit"><b id="h">00</b><small>Hours</small></div>
        <div class="unit"><b id="m">00</b><small>Minutes</small></div>
        <div class="unit"><b id="s">00</b><small>Seconds</small></div>
      </div>
      <p class="married" role="status">We're Married!<br><span class="eyebrow">The celebration has begun</span></p>
    </div>
  </section>

  <!-- ============ VENUE ============ -->
  <section class="block" style="padding-top:8px">
    <div class="wrap">
      <div class="panel reveal">
        <h2>Venue</h2>
        <div class="orn"><svg><use href="#star"/></svg></div>
        <p class="venue">9th floor, H. Veheli</p>
        <p class="eyebrow" style="margin-top:8px">K. Male'</p>
        <div class="actions">
          <a class="btn" href="https://maps.app.goo.gl/FKVHL5oHULEjba6J9" target="_blank" rel="noopener">Open in Google Maps</a>
          <button class="btn ghost" id="copyBtn" type="button">Copy Address</button>
        </div>
      </div>
    </div>
  </section>

  <!-- ============ DUAS ============ -->
  <section class="block">
    <div class="wrap">
      <h2 class="reveal" style="font-family:var(--script);font-weight:400;font-size:2.8rem">Duas for Us</h2>
      <div class="dua reveal">
        <p class="arabic" lang="ar">بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ</p>
        <div class="orn"><svg><use href="#star"/></svg></div>
        <p class="trans">May Allah bless you, shower His blessings upon you, and unite you both in goodness.</p>
        <p class="cite">The traditional dua for the newly married</p>
      </div>
      <div class="dua reveal">
        <p class="arabic" lang="ar">رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا</p>
        <div class="orn"><svg><use href="#star"/></svg></div>
        <p class="trans">Our Lord, grant us from our spouses and offspring comfort to our eyes, and make us leaders for the righteous.</p>
        <p class="cite">Surah Al-Furqan · 25:74</p>
      </div>
    </div>
  </section>
</main>

<footer class="reveal">
  <div class="script">Abyan &amp; Mayan</div>
  <p class="eyebrow" style="opacity:.6;margin-top:8px">Your duas mean the world to us</p>
</footer>

<script>
(() => {
  'use strict';
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Cover: tap to open, then the hero animates in ---------- */
  const open = () => { root.classList.add('opened'); scrollTo(0, 0); };
  document.getElementById('openBtn').addEventListener('click', open);
  document.getElementById('cover').addEventListener('click', e => { if (e.target.id === 'cover') open(); });

  /* ---------- Twinkling sparkles in the hero ---------- */
  if (!reduce){
    const hero = document.getElementById('hero');
    for (let i = 0; i < 16; i++){
      const s = document.createElement('i');
      s.className = 'spark';
      s.style.cssText = `left:${6 + Math.random()*88}%;top:${6 + Math.random()*88}%;animation-delay:${Math.random()*5}s;animation-duration:${4 + Math.random()*4}s`;
      hero.appendChild(s);
    }
  }

  /* ---------- Countdown ----------
     The Maldives has no daylight saving (fixed UTC+5), so an ISO string with an explicit
     +05:00 offset is the same instant on every device, whatever its timezone. */
  const TARGET = new Date('2026-12-22T15:00:00+05:00').getTime();
  const box = document.getElementById('countdownBox');
  const pad = n => String(n).padStart(2, '0');
  const set = (id, v) => {
    const el = document.getElementById(id);
    if (el.textContent !== v){
      el.textContent = v;
      if (!reduce){ el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
    }
  };
  function tick(){
    const diff = TARGET - Date.now();
    if (diff <= 0){ box.classList.add('is-over'); clearInterval(timer); return; }
    const t = Math.floor(diff / 1000);
    set('d', pad(Math.floor(t / 86400)));
    set('h', pad(Math.floor(t % 86400 / 3600)));
    set('m', pad(Math.floor(t % 3600 / 60)));
    set('s', pad(t % 60));
  }
  const timer = setInterval(tick, 1000);
  tick();

  /* ---------- Scroll-triggered reveals ---------- */
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window){
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
    }), {threshold:.12, rootMargin:'0px 0px -6% 0px'});
    items.forEach(i => io.observe(i));
  } else items.forEach(i => i.classList.add('in'));

  /* ---------- Copy address ---------- */
  const ADDRESS = "9th floor, H. Veheli, K. Male'";
  const copyBtn = document.getElementById('copyBtn');
  let reset;
  async function copy(text){
    if (navigator.clipboard && isSecureContext) return navigator.clipboard.writeText(text);
    const ta = document.createElement('textarea'); // fallback for in-app browsers
    ta.value = text; ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
  }
  copyBtn.addEventListener('click', async () => {
    try { await copy(ADDRESS); copyBtn.textContent = 'Copied!'; }
    catch { copyBtn.textContent = 'Press & hold to copy'; }
    clearTimeout(reset);
    reset = setTimeout(() => copyBtn.textContent = 'Copy Address', 1800);
  });

  /* ---------- Add to calendar (.ics) ----------
     15:00 Maldives time = 10:00 UTC. Length is set to 2 hours; change DTEND to suit. */
  document.getElementById('calBtn').addEventListener('click', () => {
    const ics = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Nikah Invitation//EN','BEGIN:VEVENT',
      'UID:nikah-abyan-mayan-20261222@invitation','DTSTAMP:20261203T000000Z',
      'DTSTART:20261222T100000Z','DTEND:20261222T120000Z',
      'SUMMARY:Nikah of Abyan & Mayan',"LOCATION:9th floor\\, H. Veheli\\, K. Male'",
      'URL:https://maps.app.goo.gl/FKVHL5oHULEjba6J9','END:VEVENT','END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], {type:'text/calendar'}));
    a.download = 'abyan-and-mayan-nikah.ics';
    document.body.appendChild(a); a.click(); a.remove();
  });
})();
