/* ==========================================================
   EDIT THIS PART ONLY. Everything below it builds the page.
   1) Put your pictures AND PDF files inside the "files" folder.
   2) Add one line per work in WORKS (copy an existing line).
   "file" can be an image (.jpg .png .webp) or a PDF (.pdf).
   ========================================================== */

const PROFILE = {
  name: "Sayra Chu",
  tagline: "Student crafting thoughtful work, one lesson at a time.",
  photo: "cat.jpg",             // your profile picture
  about: [
    ["Who I am",   " Iam Sayra Chu a Computer Science Student in Cvsu Silang Campus."],
    ["What I love"," I LOVE Reading Wattpad and watching kdramas."],
    ["My goals",   "MY goal is to finish this course and to help my family."]
  ]
};

// cat must be one of: quiz, longquiz, activity, midterm, final, project
// Optional: thumb (a preview picture for a PDF), link (project website)
const WORKS = [
  // Quizzes (pictures)
  { cat: "quiz",     title: "Quiz 1: ",  score: "11/20",  note: "Reviewed factoring before the quiz.", file: "quiz1.jpg" },
   { cat: "quiz",     title: "Quiz 2: ",  score: "16/20",  note: "Reviewed factoring before the quiz.", file: "quiz2.jpg" },
    { cat: "quiz",     title: "Quiz 3: ",  score: "20/20",  note: "Reviewed factoring before the quiz.", file: "quiz3.jpg" },
    { cat: "quiz",     title: "Quiz 4: ",  score: "15/20",  note: "Reviewed factoring before the quiz.", file: "quiz4.jpg" },
    { cat: "quiz",     title: "Quiz 5: ",  score: "18/20",  note: "Reviewed factoring before the quiz.", file: "quizz5.jpg" },
  // Long quizzes (pictures)
  { cat: "longquiz", title: "Long Quiz 1",      score: "39/45",  note: "",                                      file: "longquiz1.jpg" },

  // Activities (only these two are PDFs)
  { cat: "activity", title: "Activity 1",       score: "",       note: "",                                      file: "activity 1.pdf" },
  { cat: "activity", title: "Activity 2",       score: "",       note: "",                                      file: "MODULE 2 ACTIVITY CHU SAYRA BSCS3B.pdf" },

  // Midterms (pictures)
  { cat: "midterm",  title: "Midterm Exam",     score: "33/70", note: "",                                      file: "midterms.jpg" },

  // Finals (pictures)
  { cat: "final",    title: "Final Exam 1 ",       score: "88/100", note: "",                                      file: "finalexam1.jpg" },
    { cat: "final",    title: "Final Exam 1.1",       score: "88/100", note: "",                                      file: "finalexam1.1.jpg" },
     { cat: "final",    title: "Final Exam 2 ",       score: "97/100", note: "",                                      file: "finalexam2.jpg" },
    { cat: "final",    title: "Final Exam 2.1",       score: "97/100", note: "",                                      file: "finalexam2.1.jpg" },

  // Projects (pictures)

     { cat: "project",  title: "Research Project 1", score: "", note: "Studied how plants grow in sunlight.", file: "files/project1.jpg" },
  { cat: "project",  title: "Research Project 2", score: "", note: "",                                      file: "files/project2.jpg" }
];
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
const isPdf = f => /\.pdf($|[?#])/i.test(f || "");
const src = w => w.file || w.img || "";   // old "img" lines still work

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
av.onerror = () => { $("#avBox").innerHTML = '<div class="ph">Add files/me.jpg</div>'; };
$("#avBox").appendChild(av);

function preview(w) {
  const f = src(w);
  const picture = isPdf(f) ? w.thumb : f;
  if (picture) {
    return `<img src="${esc(picture)}" alt="${esc(w.title)}" loading="lazy"
      onerror="this.outerHTML='<div class=&quot;miss&quot;>Picture not found:<br>${esc(picture)}</div>'">`;
  }
  const name = f.split("/").pop();
  return `<div class="pdfthumb"><b>PDF</b><span>${esc(name)}</span></div>`;
}

$("#sections").innerHTML = CATS.map(([id, name, desc]) => {
  const list = WORKS.filter(w => w.cat === id);
  const cards = list.length ? list.map(w => `
    <article class="card">
      <button class="pic" data-src="${esc(src(w))}" data-alt="${esc(w.title)}" aria-label="Open ${esc(w.title)}">
        ${preview(w)}
      </button>
      <div class="in">
        <h3>${esc(w.title)}</h3>
        ${w.score ? `<span class="score">${esc(w.score)}</span>` : ""}
        ${w.note ? `<p class="note">${esc(w.note)}</p>` : ""}
        ${w.link ? `<a class="link" href="${esc(w.link)}" target="_blank" rel="noopener">Visit project</a>` : ""}
      </div>
    </article>`).join("") : '<div class="empty">Nothing here yet.</div>';
  return `<section id="${id}"><div class="wrap"><h2>${name}</h2><p class="sub">${desc}</p><div class="grid">${cards}</div></div></section>`;
}).join("");

/* Viewer: shows an image or a PDF */
const lb = $("#lb"), lbImg = $("#lbImg"), lbPdf = $("#lbPdf"), lbOpen = $("#lbOpen");

function openViewer(file, title) {
  if (isPdf(file)) {
    lbImg.style.display = "none";
    lbPdf.style.display = "block";
    lbPdf.src = file;
    lbOpen.style.display = "inline-block";
    lbOpen.href = file;
  } else {
    lbPdf.style.display = "none";
    lbPdf.removeAttribute("src");
    lbOpen.style.display = "none";
    lbImg.style.display = "block";
    lbImg.src = file;
    lbImg.alt = title;
  }
  lb.showModal();
}

document.addEventListener("click", e => {
  const b = e.target.closest(".pic");
  if (b) openViewer(b.dataset.src, b.dataset.alt);
  else if (e.target.id === "lb" || e.target.id === "lbClose" || e.target.id === "lbImg") lb.close();
});
lb.addEventListener("close", () => lbPdf.removeAttribute("src"));
