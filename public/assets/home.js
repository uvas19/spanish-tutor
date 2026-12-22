// Draws the home page from the course list in course.js.
{
  // One picture per stop, 400 x 300.
  const SCENES = {
    city: ['The Blue House in Coyoacán', `<path fill="#ffd9ea" d="M0 0h400v300H0z"/><circle cx="330" cy="58" r="26" fill="#fff"/>
<path fill="#1d4ed0" d="M30 100h340v160H30z"/><path fill="#17389c" d="M320 100h50v160h-50z"/><path fill="#c4186c" d="M22 88h356v16H22zM30 236h340v24H30z"/>
<path fill="#0d6b43" d="M66 134h58v80H66zM276 134h58v80h-58z"/><path fill="#cfe3ff" d="M74 142h18v64H74zM98 142h18v64H98zM284 142h18v64h-18zM308 142h18v64h-18z"/>
<path fill="#0d6b43" d="M168 260V160a32 32 0 0164 0v100z"/><path fill="#0a5133" d="M199 130h2v130h-2z"/>
<path fill="#e8b27a" d="M0 258h400v42H0z"/><path fill="#b5622f" d="M128 240h34l-5 32h-24zM240 240h34l-5 32h-24z"/><g fill="#2f8f5b"><path d="M138 242V196q7-10 14 0v46zM250 242V188q7-10 14 0v54z"/><path d="M126 206q0-8 6-8t6 8v10h8v8h-14q-6 0-6-6zM276 200q0-8-6-8t-6 8v10h-6v8h12q6 0 6-6z"/></g>`],
    mariachi: ['A mariachi hat, guitar and trumpet', `<path fill="#ffc53d" d="M0 0h400v300H0z"/><path fill="#ffdd85" d="M200 150L-60-40H60zM200 150L140-40H260zM200 150L340-40H460zM200 150L460 90V200zM200 150L-60 90V200z"/><path fill="#e0801f" d="M0 246h400v54H0z"/>
<ellipse cx="200" cy="262" rx="160" ry="10" fill="#b95f10"/>
<g transform="rotate(14 120 170)"><path fill="#5a230b" d="M112 46h16v110h-16zM106 28h28v24h-28z"/><path fill="#b5622f" d="M120 138c34 0 36 28 26 44 26 18 22 72-26 72s-52-54-26-72c-10-16-8-44 26-44z"/><path fill="#8a4319" d="M120 138c34 0 36 28 26 44 26 18 22 72-26 72 34-20 24-60 6-72 10-16 8-34-6-44z"/><circle cx="120" cy="190" r="14" fill="#3a1505"/><path fill="#3a1505" d="M102 224h36v7h-36z"/><path stroke="#fff3c4" stroke-width="1.5" d="M116 46v180M120 46v180M124 46v180"/></g>
<path fill="#14204a" d="M168 212Q170 246 268 246T368 212Q340 226 306 222L292 132Q268 112 244 132L230 222Q196 226 168 212z"/><path fill="#0b1433" d="M306 222L292 132Q280 122 268 121 284 160 284 224z"/><path fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="3 7" d="M172 220Q190 240 268 240T364 220"/><path fill="#e0196f" d="M234 196Q268 208 302 196L306 222Q268 232 230 222z"/>
<g fill="#fff3c4" stroke="#a65a00" stroke-width="3"><path d="M238 78h78q34-2 56-24v70q-22-22-56-24h-78z"/><path d="M262 78V66M278 78V66M294 78V66" /><rect x="256" y="100" width="46" height="18" rx="9" fill="none"/></g>`],
    alban: ['The stepped platforms of Monte Albán', `<path fill="#ff9a62" d="M0 0h400v300H0z"/><circle cx="292" cy="92" r="40" fill="#fff0c2"/><path fill="#d9628a" d="M0 170Q80 110 160 150T300 130T400 160V300H0z"/><path fill="#a53f78" d="M0 200Q120 160 230 186T400 180V300H0z"/>
<path fill="#f6d2a0" d="M96 222V198h14v-24h16v-24h16v-22h116v22h16v24h16v24h14v24z"/><path fill="#cf9560" d="M234 222V128h24v22h16v24h16v24h14v24z"/><path fill="#fff0d4" d="M168 128h64l10 94h-84z"/><path stroke="#cf9560" stroke-width="3" d="M167 140h66M166 152h68M165 164h70M163 176h74M162 188h76M161 200h78M160 212h80"/>
<path fill="#4b8f4a" d="M0 222h400v78H0z"/><path fill="#397539" d="M0 262Q120 236 240 262T400 256V300H0z"/><g fill="#1f5c46"><path d="M52 286Q40 250 24 240 50 246 56 272 54 236 46 214 70 240 64 272 74 246 98 240 78 256 72 286zM336 290Q324 254 308 244 334 250 340 276 338 240 330 218 354 244 348 276 358 250 382 244 362 260 356 290z"/></g>`],
    chichen: ['The pyramid of Chichén Itzá', `<path fill="#0e8f94" d="M0 0h400v300H0z"/><path fill="#5fd0c5" d="M0 110h400v190H0z"/><circle cx="84" cy="70" r="28" fill="#fff3c4"/><path fill="#1c6e4c" d="M0 214q20-30 44-14 18-30 46-8 26-22 50 4h140q20-30 48-8 24-24 46 0 14-10 26 0v50H0z"/>
<path fill="#f7efdc" d="M172 60h56v28h12v22h16v22h16v22h16v22h16v22h16v26H80v-26h16v-22h16v-22h16v-22h16v-22h16V88h12z"/><path fill="#c9b68c" d="M220 60h8v28h12v22h16v22h16v22h16v22h16v22h16v26h-60z"/><path fill="#fff" d="M184 88h32l14 136h-60z"/><path stroke="#c9b68c" stroke-width="2.5" d="M183 98h34M182 108h36M181 118h38M180 128h40M179 138h42M178 148h44M177 158h46M176 168h48M175 178h50M174 188h52M173 198h54M172 208h56M171 218h58"/><path fill="#5c4a2a" d="M192 68h16v20h-16z"/>
<path fill="#79b83f" d="M0 222h400v78H0z"/><path fill="#5a9a2e" d="M0 268q100-26 200-6t200-8v46H0z"/>`],
    hills: ['Painted houses on a hill in Guanajuato', `<path fill="#8f6be0" d="M0 0h400v300H0z"/><path fill="#b79cf2" d="M0 90Q100 30 210 70T400 60V300H0z"/><path fill="#5d3fb0" d="M0 180Q90 60 200 66T400 150V300H0z"/><g id="houses"></g>
<path fill="#ffc53d" d="M160 300V176h80v124z"/><path fill="#d99a12" d="M218 176h22v124h-22z"/><path fill="#c4186c" d="M164 176a36 40 0 0172 0z"/><path fill="#ff86bd" d="M172 176a28 34 0 0120-34 60 60 0 00-6 34z"/><path fill="#fff" d="M154 172h92v10h-92zM197 118h6v20h-6zM191 123h18v5h-18z"/><path fill="#7a3414" d="M184 300v-44a16 16 0 0132 0v44z"/><circle cx="200" cy="208" r="12" fill="#fff"/><path stroke="#14204a" stroke-width="2" fill="none" d="M200 200v8h6"/>`],
  };
  // Hillside houses, back row first.
  const cols = ['#ff7a4d', '#ffc53d', '#1aa6a0', '#f0569b', '#fff3c4', '#4a7fe8'];
  const houses = [[120, 100, 6, 30], [80, 135, 8, 32], [36, 172, 10, 34], [4, 212, 11, 36], [-10, 254, 12, 36]]
    .flatMap(([x0, y, n, w], r) => Array.from({ length: n }, (_, i) => {
      const x = x0 + i * w, top = y + ((i * 7 + r * 5) % 4) * 4, c = cols[(i * 5 + r * 3 + (i >> 1)) % 6];
      return `<path fill="${c}" d="M${x} ${top}h${w}v60h-${w}z"/><path opacity=".18" d="M${x + w - 7} ${top}h7v60h-7z"/><path fill="#14204a" d="M${x + 7} ${top + 9}h7v10h-7z"/>`;
    })).join('');
  SCENES.hills[1] = SCENES.hills[1].replace('<g id="houses"></g>', houses);

  const LABEL = { new: 'Start', started: 'Continue', done: 'Done' };
  let n = 0;
  document.getElementById('stops').innerHTML = COURSE.map((m, i) => {
    const [alt, art] = SCENES[m.scene];
    const rows = m.lessons.map(() => {
      const l = LESSONS[n++];
      if (!l.file) return `<li><span><span>${l.n}</span><span>${l.title}</span><small>Coming soon</small></span></li>`;
      const s = lessonState(l);
      return `<li><a href="lessons/${l.file}.html"><span>${l.n}</span><span class="t">${l.title}</span><b class="${s}">${LABEL[s]}</b></a></li>`;
    }).join('');
    return `<article class="stop"><svg viewBox="0 0 400 300" role="img" aria-label="${alt}">${art}</svg>
<div><h3>${i + 1}. ${m.stop}: ${m.title.toLowerCase()}</h3><p>${m.goal}</p><p class="soft">${m.fact}</p><ol>${rows}</ol></div></article>`;
  }).join('');

  // The main button goes to the first lesson that is not finished.
  const ready = LESSONS.filter((l) => l.file);
  const next = ready.find((l) => lessonState(l) !== 'done');
  const cta = document.getElementById('cta'), to = next || ready[ready.length - 1];
  cta.href = `lessons/${to.file}.html`;
  cta.textContent = next ? `${lessonState(next) === 'started' ? 'Continue' : 'Start'} lesson ${next.n}` : `Review lesson ${to.n}`;

  // Paper flags along the string in the header picture.
  const flag = ['#f0569b', '#ffc53d', '#fff', '#ff7a4d', '#5fd0c5'];
  const path = document.querySelector('.hero path[stroke="#fff"][fill="none"]'), len = path.getTotalLength();
  document.getElementById('flags').innerHTML = Array.from({ length: 60 }, (_, i) => {
    const p = path.getPointAtLength((len * (i + .5)) / 60);
    return `<path transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})" fill="${flag[i % 5]}" d="M-16 0h32v24l-5.3-5-5.3 5-5.4-5-5.4 5-5.3-5-5.3 5z"/>`;
  }).join('');
}
