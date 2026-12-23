// Makes the recorded Spanish audio for the course with Azure text to speech.
//
// 1. Put this file in the website folder, next to firebase.json.
// 2. Open a terminal in that folder and run:   node make-audio.mjs
// 3. Paste your Azure key when asked. It is used once and never saved.
//
// Run it again to fill in clips that failed. Finished clips are skipped.
// To remake clips, for example after changing a voice below:
//   node make-audio.mjs --redo              all of them
//   node make-audio.mjs --redo word-casa    just one

import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createInterface } from 'node:readline/promises';

// Who speaks. All are Mexican Spanish except "tourist", an American voice for Maya's first, badly read line.
const VOICES = {
  teacher: 'es-MX-DaliaNeural',
  maya: 'es-MX-BeatrizNeural',
  elisa: 'es-MX-NuriaNeural',
  beto: 'es-MX-JorgeNeural',
  tourist: 'en-US-JennyNeural',
};
const PHOTO = ['Ana y Elena.', 'Una luna,', 'una casa,', 'una amiga.'];

// [file name, speaker, text, speed change in percent]
const word = w => ['word-' + w.normalize('NFD').replace(/[\u0300-\u036f]/g, ''), 'teacher', w, -10];
const LESSON = {
  page: 'public/lessons/01-vowels.html',
  audio: 'public/lessons/audio/lesson-01',
  clips: [
    ['story-1', 'tourist', 'Ana Luna. Casa rosa. Coyoacán.', 0],
    ['story-2', 'beto', '¿Cómo?', 0],
    ['story-3', 'beto', '¡Ah! A, e, i, o, u. Así.', -10],
    ['story-4', 'maya', 'Casa rosa. Coyoacán.', -20],
    ['story-5', 'beto', '¡Sí! ¡Coyoacán!', 0],
    ['story-6', 'maya', '¿Ana Luna?', -5],
    ['story-7', 'elisa', 'No. Ana es mi mamá. Yo soy Elisa. ¿Y tú?', -5],
    ['story-8', 'maya', 'Maya.', 0],
    ['story-9', 'elisa', '¿Maya? ¿La nieta de Elena? ¡Pasa, pasa!', -5],
    ...['a', 'e', 'i', 'o', 'u'].map(v => ['vowel-' + v, 'teacher', v, -10]),
    ...['casa', 'mamá', 'nada', 'mesa', 'nene', 'café', 'sí', 'amiga', 'isla', 'no', 'rosa', 'foto', 'luna', 'tú',
      'música', 'piso', 'palo', 'tomate', 'idea', 'uno'].map(word),
    ['photo', 'elisa', PHOTO.join(' '), -5],
    ['photo-slow', 'elisa', PHOTO, -30],
  ],
};

const here = dirname(fileURLToPath(import.meta.url));
const wait = ms => new Promise(r => setTimeout(r, ms));
const stop = text => { console.error('\n' + text); process.exit(1); };
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Reads the key without showing it on screen.
function askHidden(question) {
  return new Promise(done => {
    process.stdout.write(question);
    const input = process.stdin;
    let text = '';
    input.setRawMode(true); input.setEncoding('utf8'); input.resume();
    const onData = chunk => {
      for (const c of chunk) {
        if (c === '\u0003') { input.setRawMode(false); process.stdout.write('\n'); process.exit(1); }
        if (c === '\r' || c === '\n') {
          input.setRawMode(false); input.pause(); input.off('data', onData);
          process.stdout.write('\n'); return done(text);
        }
        if (c === '\u007f' || c === '\b') text = text.slice(0, -1);
        else if (c >= ' ') text += c;
      }
    };
    input.on('data', onData);
  });
}

function ssml([, who, text, speed]) {
  const voice = VOICES[who];
  const body = Array.isArray(text) ? text.map(esc).join('<break time="600ms"/>') : esc(text);
  const lang = voice.slice(0, 5);
  return `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="${lang}"><voice name="${voice}"><prosody rate="${speed}%">${body}</prosody></voice></speak>`;
}

async function main() {
  if (typeof fetch !== 'function') stop('Please install Node.js 22 or newer from https://nodejs.org, then try again.');
  const page = join(here, LESSON.page), folder = join(here, LESSON.audio);
  if (!existsSync(page)) stop('I can\'t find ' + LESSON.page + '. Put this file in the website folder, next to firebase.json.');
  if (!/AUDIO_READY=(true|false)/.test(readFileSync(page, 'utf8')))
    stop('Your copy of lesson 1 is from before recorded audio. Get the newest website folder, put this file in it, and try again.');

  const args = process.argv.slice(2), redo = args.includes('--redo'), only = args.filter(a => !a.startsWith('--'));
  const unknown = only.filter(n => !LESSON.clips.some(c => c[0] === n));
  if (unknown.length) stop('There is no clip called ' + unknown.join(', ') + '.');
  const file = name => join(folder, name + '.mp3');
  const todo = LESSON.clips.filter(([n]) => (!only.length || only.includes(n)) && (redo || !existsSync(file(n))));

  if (todo.length) {
    let key = process.env.SPEECH_KEY, region = process.env.SPEECH_REGION;
    if ((!key || !region) && !process.stdin.isTTY) stop('Run this in a normal terminal window so it can ask for your key.');
    if (!region) {
      const rl = createInterface({ input: process.stdin, output: process.stdout });
      region = await rl.question('Azure region (for example eastus): ');
      rl.close();
    }
    if (!key) key = await askHidden('Azure key (it stays hidden as you paste it, then press Enter): ');
    key = key.trim(); region = region.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
    if (!key || !region) stop('I need both the region and the key.');
    const base = `https://${region}.tts.speech.microsoft.com/cognitiveservices`;

    // Checks the key and region, and that the voices exist, before making anything.
    let list;
    try { list = await fetch(base + '/voices/list', { headers: { 'Ocp-Apim-Subscription-Key': key } }); }
    catch { stop('I can\'t reach Azure in the region "' + region + '". Check the region name and your internet connection.'); }
    if (list.status === 401 || list.status === 403) stop('Azure refused the key. Copy KEY 1 again, and check that the region is the one shown beside it.');
    if (!list.ok) stop('Azure answered with error ' + list.status + '. Wait a minute and try again.');
    const have = new Set((await list.json()).map(v => v.ShortName));
    for (const [who, v] of Object.entries(VOICES)) if (!have.has(v)) {
      const other = v.startsWith('es-MX') && [...have].filter(n => n.startsWith('es-MX')).join(', ');
      stop(`The voice ${v} (${who}) isn't offered in ${region}.` + (other ? ' Choose another near the top of this file: ' + other : ' Choose another near the top of this file.'));
    }

    mkdirSync(folder, { recursive: true });
    console.log(`\nMaking ${todo.length} clips. The free tier allows 20 a minute, so this takes about ${Math.max(1, Math.ceil(todo.length * 3.5 / 60))} min.`);
    const failed = [];
    for (const [i, clip] of todo.entries()) {
      let why = '';
      for (let attempt = 1; attempt <= 3; attempt++) {
        if (i || attempt > 1) await wait(3200);
        why = '';
        try {
          const res = await fetch(base + '/v1', {
            method: 'POST', body: ssml(clip),
            headers: { 'Ocp-Apim-Subscription-Key': key, 'Content-Type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': 'audio-24khz-96kbitrate-mono-mp3', 'User-Agent': 'course-audio' },
          });
          if (res.ok) {
            const data = Buffer.from(await res.arrayBuffer());
            if (data.length > 500) { writeFileSync(file(clip[0]) + '.part', data); renameSync(file(clip[0]) + '.part', file(clip[0])); break; }
            why = 'the audio came back empty';
          } else {
            why = 'error ' + res.status;
            if (res.status === 429) { console.log('  Azure asked me to slow down. Waiting a minute.'); await wait(60000); }
            else if (res.status < 500) break;
          }
        } catch { why = 'the connection dropped'; }
      }
      if (why) failed.push(clip[0]);
      console.log(`  ${i + 1}/${todo.length} ${clip[0]}${why ? ': failed, ' + why : ''}`);
    }
    if (failed.length) console.log(`\n${failed.length} clips failed. Run the same command again to retry them.`);
  }

  const missing = LESSON.clips.filter(([n]) => !existsSync(file(n)));
  if (missing.length) stop(missing.length + ' clips are still missing, so lesson 1 keeps using the browser voice for now.');
  const html = readFileSync(page, 'utf8');
  if (html.includes('AUDIO_READY=false')) writeFileSync(page, html.replace('AUDIO_READY=false', 'AUDIO_READY=true'));
  console.log('\nAll ' + LESSON.clips.length + ' clips are ready and lesson 1 now uses them. Open ' + LESSON.page + ' to listen, then deploy the site again.');
}
await main();
