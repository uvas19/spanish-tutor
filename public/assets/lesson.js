// Adds the course bar and the previous/next links to a lesson page.
// Use at the end of a lesson: <script src="../assets/course.js"></script>
//                             <script src="../assets/lesson.js" data-lesson="1"></script>
{
  const n = Number(document.currentScript.dataset.lesson);
  const prev = LESSONS[n - 2], next = LESSONS[n];
  const css = document.createElement('style');
  css.textContent = `
.course-nav{background:#14204a;color:#fff;padding:0 max(5vw,16px);font:600 16px/1.4 "Nunito Sans",system-ui,sans-serif}
.course-nav div{max-width:1000px;margin:auto;display:flex;flex-wrap:wrap;gap:0 28px;justify-content:space-between}
.course-nav a,.course-nav span{color:#fff;padding:12px 0;min-height:44px}
.course-nav a{text-decoration:none}.course-nav a:hover{text-decoration:underline}
.course-nav a:focus-visible{outline:3px solid #ff86bd;outline-offset:3px}
.course-nav i{font-style:normal}`;
  document.head.append(css);
  const link = (l, label) => l?.file ? `<a href="${l.file}.html">${label}: ${l.title}</a>` : '';
  const bar = (inner, name) => {
    const nav = document.createElement('nav');
    nav.className = 'course-nav';
    nav.setAttribute('aria-label', name);
    nav.innerHTML = `<div>${inner}</div>`;
    return nav;
  };
  document.body.prepend(bar(`<a href="../index.html">Spanish with Maya</a><a href="../index.html#lessons">All lessons</a>`, 'Course'));
  document.body.append(bar(
    link(prev, 'Previous') + (link(next, 'Next') || (next ? `<span>Lesson ${n + 1} is coming soon</span>` : '')) + `<a href="../index.html#lessons">All lessons</a>`,
    'Lessons'));
}
