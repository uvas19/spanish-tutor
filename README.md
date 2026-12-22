# Spanish with Maya: the course website

Plain HTML, CSS and JavaScript for Firebase Hosting. There is nothing to build.

## Put it online

You need a Google account, and Node.js 22 or newer from https://nodejs.org.

1. Create a project at https://console.firebase.google.com and note its **project ID** (for example `spanish-with-maya-1a2b`).
2. Open a terminal in this folder, the one that contains `firebase.json`.
3. Install the Firebase tool and sign in:

       npm install -g firebase-tools
       firebase login

4. Deploy, with your own project ID in place of `YOUR-PROJECT-ID`:

       firebase deploy --only hosting --project YOUR-PROJECT-ID

The command prints the web address, usually `https://YOUR-PROJECT-ID.web.app`. Run step 4 again whenever you change something.

Skip `firebase init`. This folder is already set up, and init can overwrite `firebase.json` and the home page.

## Look at it first

Open `public/index.html` in a browser, or run it the way Firebase will:

    firebase emulators:start --only hosting --project demo-spanish

## Add a lesson

1. Save the lesson page in `public/lessons/`, for example `02-alphabet.html`.
2. Put these two lines just before `</body>`, with the lesson's number:

       <script src="../assets/course.js"></script>
       <script src="../assets/lesson.js" data-lesson="2"></script>

3. In `public/assets/course.js`, add the file name and the number of quiz questions to that lesson:

       { title: 'The alphabet and spelling your name', file: '02-alphabet', questions: 8 },

4. Deploy again.

For the home page to show "Continue" and "Done", the lesson saves its quiz position in the browser under `es-lesson-2`, as lesson 1 does under `es-lesson-1`.

## What is where

- `firebase.json`: hosting settings
- `public/index.html`: home page
- `public/404.html`: page shown for a wrong address
- `public/lessons/`: one page per lesson
- `public/assets/course.js`: the list of stops and lessons
- `public/assets/`: styles, home page pictures and lesson navigation
