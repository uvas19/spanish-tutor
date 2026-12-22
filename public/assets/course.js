// The whole course in one place. The home page and the lesson navigation are built from this list.
// To add a lesson: put its page in public/lessons/, then give its entry here a `file`.
//   file       page name inside public/lessons/, without .html. No file means "coming soon".
//   questions  number of quiz questions, used to tell when the lesson is finished.
// Lesson numbers run 1 to 25 in the order below.
const COURSE = [
  {
    title: 'Sounds and first words', stop: 'Mexico City', scene: 'city',
    goal: 'Read a short text aloud, spell your name and greet someone.',
    fact: 'Frida Kahlo’s family home, the Blue House in Coyoacán, <a href="https://mexicocity.cdmx.gob.mx/venues/frida-kahlo-museum-casa-azul/?lang=en">became a museum in 1958</a>.',
    lessons: [
      { title: 'The five vowels, and reading aloud', file: '01-vowels', questions: 8 },
      { title: 'The alphabet and spelling your name' },
      { title: 'Tricky sounds: <i lang="es">ñ, ll, rr, j, h</i>' },
      { title: 'Greetings, goodbyes and politeness' },
      { title: 'Numbers 0 to 20, stress and accent marks' },
    ],
  },
  {
    title: 'Introducing yourself', stop: 'Guadalajara', scene: 'mariachi',
    goal: 'Hold a two-minute first meeting: who you are, your family, what you like.',
    fact: 'Mariachi, the music of strings, song and trumpet, <a href="https://ich.unesco.org/en/RL/mariachi-00575">joined UNESCO’s heritage list in 2011</a>.',
    lessons: [
      { title: 'Who you are and where you’re from: <i lang="es">ser</i>' },
      { title: 'Family, and <i lang="es">el, la, los, las</i>' },
      { title: 'How you feel and where you are: <i lang="es">estar</i>' },
      { title: 'Work and daily actions: present-tense verbs' },
      { title: 'Likes and dislikes: <i lang="es">me gusta</i>' },
    ],
  },
  {
    title: 'Everyday life', stop: 'Oaxaca', scene: 'alban',
    goal: 'Order a meal, ask the way and describe your day.',
    fact: 'Monte Albán, above Oaxaca, was <a href="https://lugares.inah.gob.mx/en/node/6128">home to Olmecs, Zapotecs and Mixtecs in turn</a> over about 1,500 years.',
    lessons: [
      { title: 'Ordering food and drink: <i lang="es">quiero, me da</i>' },
      { title: 'Shopping, prices and bigger numbers' },
      { title: 'Directions and transport: <i lang="es">ir, hay, está</i>' },
      { title: 'Telling the time and daily routine' },
      { title: 'Making plans, and choosing <i lang="es">tú</i> or <i lang="es">usted</i>' },
    ],
  },
  {
    title: 'Telling stories', stop: 'Yucatán', scene: 'chichen',
    goal: 'Tell a short story about a past trip.',
    fact: 'Chichén Itzá, the Maya and Toltec city, has been <a href="https://whc.unesco.org/en/list/483/">on UNESCO’s World Heritage list since 1988</a>.',
    lessons: [
      { title: 'What happened yesterday: regular past tense' },
      { title: 'Where you went and what you did: <i lang="es">fui, hice, tuve</i>' },
      { title: 'How things used to be: the imperfect' },
      { title: 'Putting both past tenses in one story' },
      { title: 'Weather, nature and comparing places' },
    ],
  },
  {
    title: 'Real conversation', stop: 'Guanajuato', scene: 'hills',
    goal: 'Talk for ten minutes about plans, opinions and wishes.',
    fact: 'In the 18th century Guanajuato was <a href="https://lugares.inah.gob.mx/en/node/6132">the world’s leading silver-mining centre</a>, with a mineshaft 600 m deep.',
    lessons: [
      { title: 'Keeping a chat going: fillers and reactions' },
      { title: 'Opinions: <i lang="es">creo que, me parece que</i>' },
      { title: 'Future plans and possibilities' },
      { title: 'Wishes and advice: a gentle start on the subjunctive' },
      { title: 'Everyday Mexican expressions, then a full conversation' },
    ],
  },
];

// Flat list of lessons, numbered 1 to 25.
const LESSONS = COURSE.flatMap((m) => m.lessons).map((l, i) => ({ ...l, n: i + 1 }));

// Each lesson saves its quiz position in this browser as es-lesson-<number>: { n: questions answered, ... }.
function lessonState(l) {
  try {
    const s = JSON.parse(localStorage.getItem('es-lesson-' + l.n));
    if (s && s.n >= l.questions) return 'done';
    if (s && (s.n > 0 || s.pick)) return 'started';
  } catch (e) { /* storage blocked: treat as not started */ }
  return 'new';
}
