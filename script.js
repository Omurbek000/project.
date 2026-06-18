// Тема
const body = document.body;
const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "light") {
  body.classList.add("light");
  themeToggle.textContent = "☀️";
}

themeToggle.onclick = () => {
  body.classList.toggle("light");
  const isLight = body.classList.contains("light");
  themeToggle.textContent = isLight ? "☀️" : "🌙";
  localStorage.setItem("theme", isLight ? "light" : "dark");
};

// Модалка
const modalBackdrop = document.getElementById("modalBackdrop");
const modalClose = document.getElementById("modalClose");
const modalContent = document.getElementById("modalContent");
const dayDoneCheckbox = document.getElementById("dayDoneCheckbox");
const dayNote = document.getElementById("dayNote");
const dayButtons = document.querySelectorAll(".day-btn");

const doneCountEl = document.getElementById("doneCount");
const totalCountEl = document.getElementById("totalCount");
const progressBar = document.getElementById("progressBar");

let currentDay = null;

function openModal(day) {
  currentDay = day;
  modalBackdrop.classList.add("show");

  fetch(`days/day${day}.html`)
    .then(res => res.text())
    .then(html => modalContent.innerHTML = html);

  dayDoneCheckbox.checked = localStorage.getItem(`day_done_${day}`) === "true";
  dayNote.value = localStorage.getItem(`day_note_${day}`) || "";
}

function closeModal() {
  modalBackdrop.classList.remove("show");
}

modalClose.onclick = closeModal;
modalBackdrop.onclick = e => { if (e.target === modalBackdrop) closeModal(); };

dayButtons.forEach(btn => {
  const day = btn.dataset.day;
  if (localStorage.getItem(`day_done_${day}`) === "true") btn.classList.add("done");

  btn.onclick = () => openModal(day);
});

dayDoneCheckbox.onchange = () => {
  if (!currentDay) return;
  localStorage.setItem(`day_done_${currentDay}`, dayDoneCheckbox.checked);

  const btn = document.querySelector(`.day-btn[data-day="${currentDay}"]`);
  if (dayDoneCheckbox.checked) btn.classList.add("done");
  else btn.classList.remove("done");

  updateProgress();
};

dayNote.oninput = () => {
  if (!currentDay) return;
  localStorage.setItem(`day_note_${currentDay}`, dayNote.value);
};

function updateProgress() {
  let done = 0;
  for (let d = 1; d <= 30; d++) {
    if (localStorage.getItem(`day_done_${d}`) === "true") done++;
  }
  doneCountEl.textContent = done;
  progressBar.style.width = (done / 30 * 100) + "%";
}

updateProgress();
