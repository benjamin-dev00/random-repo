/* RandomRepo — a playful playground of randomness.
   Plain vanilla JS. No backend, no dependencies, no tracking. */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = (arr) => arr[randInt(0, arr.length - 1)];

  /* ---------------- Data ---------------- */

  const QUOTES = [
    { text: 'The only way to do great work is to love what you do.', author: 'Steve Jobs' },
    { text: 'Stay hungry, stay foolish.', author: 'Steve Jobs' },
    { text: 'Talk is cheap. Show me the code.', author: 'Linus Torvalds' },
    { text: 'Programs must be written for people to read, and only incidentally for machines to execute.', author: 'Harold Abelson' },
    { text: 'First, solve the problem. Then, write the code.', author: 'John Johnson' },
    { text: 'Make it work, make it right, make it fast.', author: 'Kent Beck' },
    { text: 'The best error message is the one that never shows up.', author: 'Thomas Fuchs' },
    { text: 'Simplicity is the ultimate sophistication.', author: 'Leonardo da Vinci' },
    { text: 'It is not a bug; it is an undocumented feature.', author: 'Unknown' },
    { text: 'The most disastrous thing you can ever learn is your first programming language.', author: 'Alan Kay' },
    { text: 'Every moment is a fresh beginning.', author: 'T. S. Eliot' },
    { text: 'Not all those who wander are lost.', author: 'J. R. R. Tolkien' },
    { text: 'Fortune favors the bold.', author: 'Virgil' },
    { text: 'Chance favors the prepared mind.', author: 'Louis Pasteur' },
    { text: 'In the middle of difficulty lies opportunity.', author: 'Albert Einstein' },
    { text: 'Keep your face always toward the sunshine.', author: 'Walt Whitman' },
    { text: 'The journey of a thousand miles begins with a single step.', author: 'Lao Tzu' },
    { text: 'The unexamined life is not worth living.', author: 'Socrates' },
    { text: 'The universe is full of magical things, patiently waiting for our wits to grow sharper.', author: 'Eden Phillpotts' },
    { text: 'Roll the dice and see what happens.', author: 'RandomRepo' },
  ];

  const FACTS = [
    'Honey never spoils — archaeologists found 3,000-year-old honey in Egyptian tombs that was still edible.',
    'Octopuses have three hearts and blue blood.',
    'Bananas are berries, but strawberries are not.',
    'A day on Venus is longer than a year on Venus.',
    'Wombat poop is cube-shaped.',
    'The Eiffel Tower can grow about 15 cm taller in summer due to thermal expansion.',
    'Sea otters hold hands while sleeping so they do not drift apart.',
    'There are more possible games of chess than atoms in the observable universe.',
    'The shortest war in history lasted just 38 minutes.',
    'Snails can sleep for up to three years.',
    'The unicorn is the national animal of Scotland.',
    'A group of flamingos is called a flamboyance.',
    'The first computer bug was an actual moth found stuck in a relay in 1947.',
    'Humans share roughly 60% of their DNA with bananas.',
    'The Great Wall of China is not visible from the Moon with the naked eye.',
    'Under certain conditions, hot water can freeze faster than cold water — the Mpemba effect.',
    'The dot over the letters i and j is called a tittle.',
    'There are more ways to shuffle a deck of cards than atoms on Earth.',
    'Cows have best friends and get stressed when separated from them.',
    'The word set has the most definitions of any English word.',
    'Some turtles can breathe through their rear end.',
    'The Moon has moonquakes.',
    'The inventor of the Pringles can is buried in one.',
    'A jiffy is a real unit of time: one hundredth of a second.',
    'The first 1 GB hard drive, released in 1980, weighed over 500 pounds.',
  ];

  const EMOJIS = [
    '😀', '😎', '🤖', '👽', '👻', '🎃', '🤠', '🥳', '😴', '🤔',
    '😅', '😂', '🥹', '😇', '🤯', '🥷', '🧙', '🧚', '🦄', '🐙',
    '🐝', '🦊', '🐼', '🐸', '🦖', '🐳', '🦉', '🐢', '🦜', '🦩',
    '🐲', '🦕', '🐧', '🦔', '🐌', '🦋', '🐞', '🍕', '🚀', '🌈',
    '⚡', '🔥', '💎', '🎲',
  ];

  const DECISIONS = [
    { text: 'Yes', emoji: '✅' },
    { text: 'No', emoji: '❌' },
    { text: 'Maybe', emoji: '🤷' },
    { text: 'Absolutely', emoji: '💯' },
    { text: 'Not a chance', emoji: '🙅' },
    { text: 'Ask again later', emoji: '⏳' },
    { text: '100% yes', emoji: '🔥' },
    { text: 'Nah', emoji: '🥱' },
  ];

  const DICE_FACES = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
  const DICE_SIDES = [4, 6, 8, 10, 12, 20];
  const PW_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*?-_=+';

  /* ---------------- Helpers ---------------- */

  function hslToHex(h, s, l) {
    s /= 100;
    l /= 100;
    const k = (n) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    const to = (x) => Math.round(255 * x).toString(16).padStart(2, '0');
    return `#${to(f(0))}${to(f(8))}${to(f(4))}`;
  }

  function randomPassword(len) {
    const buf = new Uint32Array(len);
    crypto.getRandomValues(buf);
    let out = '';
    for (let i = 0; i < len; i++) out += PW_CHARS[buf[i] % PW_CHARS.length];
    return out;
  }

  /* ---------------- Generators ---------------- */

  const generators = [
    {
      id: 'quote',
      icon: '💬',
      title: 'Random Quote',
      blurb: 'Wisdom and whimsy from the void.',
      generate: () => pick(QUOTES),
      render: (el, q) => {
        el.innerHTML = `<p class="quote-text">“${q.text}”</p><p class="quote-author">— ${q.author}</p>`;
      },
      copyText: (q) => `“${q.text}” — ${q.author}`,
    },
    {
      id: 'color',
      icon: '🎨',
      title: 'Random Color',
      blurb: 'A fresh hue, ready to copy.',
      generate: () => {
        const h = randInt(0, 359);
        const s = randInt(62, 95);
        const l = randInt(46, 64);
        return { h, s, l, hex: hslToHex(h, s, l) };
      },
      render: (el, c) => {
        el.innerHTML = `
          <div class="color-row">
            <span class="color-swatch" style="background:${c.hex}"></span>
            <span class="color-hex">${c.hex.toUpperCase()}</span>
          </div>
          <p class="color-sub">hsl(${c.h}, ${c.s}%, ${c.l}%)</p>`;
      },
      copyText: (c) => c.hex.toUpperCase(),
    },
    {
      id: 'fact',
      icon: '🧠',
      title: 'Random Fact',
      blurb: 'Stranger than fiction.',
      generate: () => pick(FACTS),
      render: (el, f) => {
        el.innerHTML = `<p class="fact-text">${f}</p>`;
      },
      copyText: (f) => f,
    },
    {
      id: 'number',
      icon: '🔢',
      title: 'Random Number',
      blurb: 'Pick a number in your range.',
      controls: `
        <div class="controls">
          <label>Min <input type="number" class="num-min" value="1"></label>
          <label>Max <input type="number" class="num-max" value="100"></label>
        </div>`,
      init(card) {
        this.min = $('.num-min', card);
        this.max = $('.num-max', card);
      },
      generate() {
        let a = parseInt(this.min.value, 10);
        let b = parseInt(this.max.value, 10);
        if (Number.isNaN(a)) a = 1;
        if (Number.isNaN(b)) b = 100;
        if (a > b) [a, b] = [b, a];
        return randInt(a, b);
      },
      render: (el, n) => {
        el.innerHTML = `<span class="big-number">${n.toLocaleString()}</span>`;
      },
      copyText: (n) => String(n),
    },
    {
      id: 'password',
      icon: '🔐',
      title: 'Random Password',
      blurb: 'Cryptographically random.',
      controls: `
        <div class="controls">
          <label for="pw-len">Length</label>
          <input type="range" id="pw-len" class="pw-len" min="8" max="32" value="16">
          <span class="pw-len-val">16</span>
        </div>`,
      init(card) {
        this.range = $('.pw-len', card);
        this.val = $('.pw-len-val', card);
        this.range.addEventListener('input', () => {
          this.val.textContent = this.range.value;
        });
      },
      generate() {
        return randomPassword(parseInt(this.range.value, 10));
      },
      render: (el, p) => {
        el.innerHTML = `<span class="password">${p}</span>`;
      },
      copyText: (p) => p,
    },
    {
      id: 'dice',
      icon: '🎲',
      title: 'Dice Roll',
      blurb: 'Roll a polyhedral die.',
      controls: `
        <div class="controls">
          <label for="dice-sides">Sides</label>
          <select id="dice-sides" class="dice-sides">
            ${DICE_SIDES.map((s) => `<option value="${s}"${s === 6 ? ' selected' : ''}>d${s}</option>`).join('')}
          </select>
        </div>`,
      init(card) {
        this.sel = $('.dice-sides', card);
      },
      generate() {
        const sides = parseInt(this.sel.value, 10);
        return { sides, value: randInt(1, sides) };
      },
      render: (el, d) => {
        el.innerHTML = d.sides === 6
          ? `<span class="dice-face">${DICE_FACES[d.value - 1]}</span>`
          : `<span class="big-number">${d.value}</span>`;
      },
      copyText: (d) => `d${d.sides}: ${d.value}`,
    },
    {
      id: 'decision',
      icon: '🧭',
      title: 'Decision Maker',
      blurb: 'Let the void decide for you.',
      generate: () => pick(DECISIONS),
      render: (el, d) => {
        el.innerHTML = `<span class="decision-emoji">${d.emoji}</span><span class="decision-text">${d.text}</span>`;
      },
      copyText: (d) => `${d.emoji} ${d.text}`,
    },
    {
      id: 'emoji',
      icon: '✨',
      title: 'Random Emoji',
      blurb: 'A symbol from the universe.',
      generate: () => pick(EMOJIS),
      render: (el, e) => {
        el.innerHTML = `<span class="big-emoji">${e}</span>`;
      },
      copyText: (e) => e,
    },
  ];

  /* ---------------- Card rendering ---------------- */

  const grid = $('#grid');

  generators.forEach((g) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.dataset.generator = g.id;
    card.innerHTML = `
      <div class="card-top">
        <span class="card-icon" aria-hidden="true">${g.icon}</span>
        <div>
          <h3 class="card-title">${g.title}</h3>
          <p class="card-blurb">${g.blurb}</p>
        </div>
      </div>
      ${g.controls || ''}
      <div class="card-value" data-value></div>
      <div class="card-actions">
        <button class="btn btn-primary btn-sm" type="button" data-generate>Generate</button>
        <button class="btn btn-ghost btn-sm" type="button" data-copy${g.copyText ? '' : ' disabled'}>Copy</button>
      </div>`;
    grid.appendChild(card);

    g.card = card;
    g.valueEl = $('[data-value]', card);
    if (g.init) g.init(card);

    $('[data-generate]', card).addEventListener('click', () => runGenerator(g));
    if (g.copyText) {
      $('[data-copy]', card).addEventListener('click', () => copyText(g.copyText(g.value), g));
    }

    runGenerator(g, true);
  });

  /* ---------------- Actions ---------------- */

  function runGenerator(g, immediate = false) {
    const finish = () => {
      g.value = g.generate();
      g.render(g.valueEl, g.value);
      g.valueEl.classList.remove('pop');
      void g.valueEl.offsetWidth; // restart animation
      g.valueEl.classList.add('pop');
    };

    if (!immediate && g.id === 'decision') {
      let i = 0;
      const cycles = 12;
      g.valueEl.classList.add('cycling');
      const timer = setInterval(() => {
        const d = pick(DECISIONS);
        g.valueEl.innerHTML = `<span class="decision-emoji">${d.emoji}</span><span class="decision-text">${d.text}</span>`;
        if (++i >= cycles) {
          clearInterval(timer);
          g.valueEl.classList.remove('cycling');
          finish();
        }
      }, 70);
      return;
    }

    if (!immediate && g.id === 'dice') {
      let i = 0;
      const cycles = 10;
      const sides = parseInt(g.sel.value, 10);
      const timer = setInterval(() => {
        const v = randInt(1, sides);
        g.valueEl.innerHTML = sides === 6
          ? `<span class="dice-face">${DICE_FACES[v - 1]}</span>`
          : `<span class="big-number">${v}</span>`;
        if (++i >= cycles) {
          clearInterval(timer);
          finish();
        }
      }, 60);
      return;
    }

    finish();
  }

  function randomizeAll() {
    generators.forEach((g, i) => {
      setTimeout(() => {
        g.card.classList.add('shake');
        runGenerator(g);
        setTimeout(() => g.card.classList.remove('shake'), 400);
      }, i * 70);
    });
    toast('Shuffled all generators ✨');
  }

  async function copyText(text, g) {
    try {
      await navigator.clipboard.writeText(text);
      toast(`Copied ${g.title.toLowerCase()} to clipboard`);
    } catch (err) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'absolute';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        toast(`Copied ${g.title.toLowerCase()} to clipboard`);
      } catch (e) {
        toast('Copy failed — select the text manually');
      }
      ta.remove();
    }
  }

  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  /* ---------------- Wiring ---------------- */

  $('#randomize-all-nav').addEventListener('click', randomizeAll);
  $('#randomize-all-hero').addEventListener('click', randomizeAll);
  $('#year').textContent = new Date().getFullYear();

  document.addEventListener('keydown', (e) => {
    if (e.code !== 'Space' || e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target.tagName || '').toUpperCase();
    if (['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A'].includes(tag)) return;
    if (e.target.isContentEditable) return;
    e.preventDefault();
    randomizeAll();
  });

  // Reveal cards on scroll.
  const revealTargets = $$('.card, .section-head, .about-card');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('in-view'));
  }
})();
