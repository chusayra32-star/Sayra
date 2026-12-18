/* ==========================================================
   EDIT THIS PART ONLY. Everything below it builds the page.
   1) Put your picture files inside the "images" folder.
   2) Add one line per work in WORKS (copy an existing line).
   ========================================================== */

const PROFILE = {
  name: "Sayra Chu",
  tagline: "Student crafting thoughtful work, one lesson at a time.",
  photo: "cat.jpg",            
  about: [
    ["Who I am",   "Sayra Chu a computer science student at cvsu silang campus."],
    ["What I love","Reading Wattpad Series and Watching Kdramas."],
    ["My goals",   "To Finish My degree and to be succesful."]
  ]
};

// cat must be one of: quiz, longquiz, activity, midterm, final, project
const WORKS = [
  { cat: "quiz",     title: "Quiz 1: Algebra",      subject: "Mathematics", date: "2026-08-14", score: "18/20", note: "Reviewed factoring before the quiz.", img: "images/quiz1.jpg" },
  { cat: "quiz",     title: "Quiz 1: Algebra",      subject: "Mathematics", date: "2026-08-14", score: "18/20", note: "Reviewed factoring before the quiz.", img: "images/quiz1.jpg" },
  { cat: "quiz",     title: "Quiz 1: Algebra",      subject: "Mathematics", date: "2026-08-14", score: "18/20", note: "Reviewed factoring before the quiz.", img: "images/quiz1.jpg" },
   { cat: "longquiz", title: "Long Quiz 1",          subject: "Science",     date: "2026-09-02", score: "45/50", note: "",                                      img: "images/longquiz1.jpg" },
  { cat: "activity", title: "Activity 3: Poster",   subject: "English",     date: "2026-09-10", score: "",      note: "Group work with my classmates.",        img: "images/activity3.jpg" },
  { cat: "midterm",  title: "Midterm Exam",         subject: "Mathematics", date: "2026-10-05", score: "92/100",note: "",                                      img: "images/midterm.jpg" },
  { cat: "final",    title: "Final Exam",           subject: "Mathematics", date: "2026-12-10", score: "95/100",note: "",                                      img: "images/final.jpg" },
  { cat: "project",  title: "Research Project",     subject: "Science",     date: "2026-11-20", score: "",      note: "Studied how plants grow in sunlight.",  img: "images/project1.jpg", link: "" }
];

/* ---------- Do not edit below unless you know JavaScript ---------- */

const CATS = [
  ["quiz",     "Quizzes",      "Short checks of what I learned in class."],
  ["longquiz", "Long quizzes", "Bigger quizzes covering whole lessons."],
  ["activity", "Activities",   "Classwork, seatwork and hands-on tasks."],
  ["midterm",  "Midterms",     "My midterm exams and results."],
  ["final",    "Finals",       "My final exams and results."],
  ["project",  "Projects",     "Projects I built, designed or researched."]
];

const $ = s => document.querySelector(s);
const esc = s => String(s || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmt = d => d ? new Date(d + "T00:00").toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) : "";

document.title = PROFILE.name + " | Academic Portfolio";
$("#hName").textContent = "Hi there, I’m " + PROFILE.name;
$("#hTag").textContent = PROFILE.tagline;
$("#foot").textContent = "Made with care by " + PROFILE.name + " © " + new Date().getFullYear();

$("#nav").innerHTML =
  '<a href="#home">Home</a><a href="#about">About</a>' +
  CATS.map(c => `<a href="#${c[0]}">${c[1]}</a>`).join("");

$("#aboutBox").innerHTML = PROFILE.about
  .map(a => `<div class="box"><h3>${esc(a[0])}</h3><p>${esc(a[1])}</p></div>`).join("");

const av = document.createElement("img");
av.alt = "Photo of " + PROFILE.name;
av.src = PROFILE.photo;
av.onerror = () => { $("#avBox").innerHTML = '<div class="ph">Add images/me.jpg</div>'; };
$("#avBox").appendChild(av);

$("#sections").innerHTML = CATS.map(([id, name, desc]) => {
  const list = WORKS.filter(w => w.cat === id).sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  const cards = list.length ? list.map((w, i) => `
    <article class="card">
      <button class="pic" data-src="${esc(w.img)}" data-alt="${esc(w.title)}" aria-label="View ${esc(w.title)}">
        <img src="${esc(w.img)}" alt="${esc(w.title)}" loading="lazy"
             onerror="this.outerHTML='<div class=&quot;miss&quot;>Picture not found:<br>${esc(w.img)}</div>'">
      </button>
      <div class="in">
        <h3>${esc(w.title)}</h3>
        <div class="meta">${esc(w.subject)}${w.subject && w.date ? " • " : ""}${fmt(w.date)}</div>
        ${w.score ? `<span class="score">${esc(w.score)}</span>` : ""}
        ${w.note ? `<p class="note">${esc(w.note)}</p>` : ""}
        ${w.link ? `<a class="link" href="${esc(w.link)}" target="_blank" rel="noopener">Visit project</a>` : ""}
      </div>
    </article>`).join("") : '<div class="empty">Nothing here yet.</div>';
  return `<section id="${id}"><div class="wrap"><h2>${name}</h2><p class="sub">${desc}</p><div class="grid">${cards}</div></div></section>`;
}).join("");

document.addEventListener("click", e => {
  const b = e.target.closest(".pic");
  if (b && b.querySelector("img")) { $("#lbImg").src = b.dataset.src; $("#lbImg").alt = b.dataset.alt; $("#lb").showModal(); }
  else if (e.target.id === "lb" || e.target.id === "lbImg") $("#lb").close();
});
