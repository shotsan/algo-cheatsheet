(function () {
  const $ = id => document.getElementById(id);
  const decksBar = $('decks'), flashcard = $('flashcard'), scene = $('scene');
  const frontEl = $('front'), backEl = $('back'), counter = $('counter'), hint = $('hint');

  const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const store = { get:k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}},
                  set:(k,v)=>localStorage.setItem(k,JSON.stringify(v)) };

  // Build the working deck list: an "All" pseudo-deck + each real deck.
  const ALL = { id:'all', name:'All', color:'#4f8cff',
                cards:window.DECKS.flatMap(d => d.cards.map(c => ({...c, _deck:d.name, _color:d.color}))) };
  window.DECKS.forEach(d => d.cards.forEach(c => { c._deck = d.name; c._color = d.color; }));
  const decks = [ALL, ...window.DECKS];

  let deck = ALL, cards = [], idx = 0, flipped = false;

  // Render deck chips
  decks.forEach(d => {
    const b = document.createElement('button');
    b.className = 'deck-chip'; b.dataset.id = d.id;
    b.innerHTML = (d.id==='all' ? '' : `<span class="dot" style="background:${d.color}"></span>`) + d.name;
    b.addEventListener('click', () => selectDeck(d));
    decksBar.appendChild(b);
  });

  function selectDeck(d) {
    deck = d; cards = d.cards.slice(); idx = 0; flipped = false;
    document.querySelectorAll('.deck-chip').forEach(c => {
      const on = c.dataset.id === d.id;
      c.classList.toggle('active', on);
      c.style.background = on ? d.color : '';
    });
    render();
  }

  function progress() { return store.get('algocards-progress'); }

  function render() {
    if (!cards.length) return;
    flipped = false; flashcard.classList.remove('flipped');
    const c = cards[idx];
    counter.textContent = `${idx+1} / ${cards.length}`;
    frontEl.innerHTML =
      `<div class="deck-label" style="color:${c._color}">${esc(c._deck)}</div>
       <div class="clue">${esc(c.front)}</div>
       <div class="tap-note">tap to flip</div>`;
    backEl.innerHTML =
      `<div class="pattern">${esc(c.pattern)}</div>
       <div class="big">${esc(c.big)}</div>
       <pre><code class="language-python">${esc(c.code)}</code></pre>`;
    hint.textContent = 'Tap the card to reveal the answer';
    // highlight after it exists in DOM
    const code = backEl.querySelector('code');
    if (window.hljs && code) window.hljs.highlightElement(code);
  }

  function flip() {
    flipped = !flipped;
    flashcard.classList.toggle('flipped', flipped);
    hint.textContent = flipped ? 'Knew it? mark it, then Next ›' : 'Tap the card to reveal the answer';
  }
  function next() { idx = (idx + 1) % cards.length; render(); }
  function prev() { idx = (idx - 1 + cards.length) % cards.length; render(); }
  function shuffle() {
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    idx = 0; render();
    hint.textContent = 'Shuffled 🔀';
  }
  function mark(status) {
    const p = progress();
    const key = deck.id + ':' + idx + ':' + cards[idx].pattern;
    p[key] = status; store.set('algocards-progress', p);
    next();
  }

  // Wire up
  flashcard.addEventListener('click', flip);
  $('nextBtn').addEventListener('click', next);
  $('prevBtn').addEventListener('click', prev);
  $('shuffleBtn').addEventListener('click', shuffle);
  $('knowBtn').addEventListener('click', () => mark('know'));
  $('reviewBtn').addEventListener('click', () => mark('review'));

  // Keyboard
  document.addEventListener('keydown', e => {
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); }
    else if (e.key === 'ArrowRight') next();
    else if (e.key === 'ArrowLeft') prev();
    else if (e.key.toLowerCase() === 'k') mark('know');
    else if (e.key.toLowerCase() === 'r') mark('review');
    else if (e.key.toLowerCase() === 's') shuffle();
  });

  // Swipe (left = next, right = prev)
  let sx = 0, sy = 0;
  scene.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, {passive:true});
  scene.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) { dx < 0 ? next() : prev(); }
  }, {passive:true});

  selectDeck(ALL);

  if ('serviceWorker' in navigator)
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
})();
