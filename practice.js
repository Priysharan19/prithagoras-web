import { PRACTICE_SET, TOPIC_NOTES, createPracticeProgress, restorePracticeProgress, savePracticeResponse } from "./practice-core.mjs";

const $ = selector => document.querySelector(selector);
const STORAGE_KEY = "prithagoras:practice:v1";
let selectedId = PRACTICE_SET[0].id;
let progress = createPracticeProgress();
let storageAvailable = true;

function readProgress() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    return restorePracticeProgress(raw);
  } catch {
    storageAvailable = false;
    return createPracticeProgress();
  }
}

function saveProgress() {
  if (!storageAvailable) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    $("#storage-status").textContent = "Saved in this browser only";
  } catch {
    storageAvailable = false;
    $("#storage-status").textContent = "Browser storage unavailable";
  }
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[character]));
}

function questionStatus(question) {
  if (progress.reviewed[question.id]) return "Reviewed";
  if (progress.answers[question.id]) return "Response saved";
  return "Not started";
}

function renderQuestionList() {
  $("#practice-list").innerHTML = PRACTICE_SET.map((question, index) => {
    const active = question.id === selectedId;
    const status = questionStatus(question);
    return `<button type="button" class="practice-list-item${active ? " active" : ""}" data-question-id="${question.id}" aria-current="${active ? "step" : "false"}">
      <span class="practice-list-number">${String(index + 1).padStart(2, "0")}</span>
      <span class="practice-list-copy"><strong>${escapeHTML(question.title)}</strong><small>${question.type === "short-response" ? "Short response · not checked" : "Written response · not marked"}</small></span>
      <span class="practice-list-status">${escapeHTML(status)}</span>
    </button>`;
  }).join("");
  $("#practice-sidebar-total").textContent = String(PRACTICE_SET.length).padStart(2, "0");
  document.querySelectorAll("[data-question-id]").forEach(button => {
    button.addEventListener("click", () => {
      selectedId = button.dataset.questionId;
      render();
    });
  });
  const completed = PRACTICE_SET.filter(question => Boolean(progress.reviewed[question.id])).length;
  $("#practice-progress").textContent = `${completed} / ${PRACTICE_SET.length} self-reviewed`;
}

function renderSolution(question) {
  if (!progress.revealed[question.id]) return "";
  const steps = question.solution.map((step, index) => `<li>
    <span class="solution-step-number">${String(index + 1).padStart(2, "0")}</span>
    <div><h4>${escapeHTML(step.title)}</h4><p>${escapeHTML(step.body)}</p></div>
  </li>`).join("");
  const review = `<div class="self-review"><h4>Self-review — no marks assigned</h4><ul>${question.selfReview.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul>
      <button type="button" class="practice-button secondary" id="reviewed-button">${progress.reviewed[question.id] ? "Reviewed ✓" : "Mark solution reviewed"}</button></div>`;
  return `<section class="solution-panel" aria-labelledby="solution-heading"><div class="solution-label">ANNOTATED SOLUTION</div><h3 id="solution-heading">Work through the reasoning.</h3><ol class="solution-steps">${steps}</ol>${review}</section>`;
}

function renderQuestion() {
  const question = PRACTICE_SET.find(item => item.id === selectedId) || PRACTICE_SET[0];
  const control = `<label class="answer-label" for="student-response">Your working or answer <span>· not checked or scored</span></label>
    <div class="answer-row"><textarea id="student-response" maxlength="2000" rows="4" autocomplete="off" aria-label="Private unmarked response for ${escapeHTML(question.title)}" aria-describedby="answer-hint response-note">${escapeHTML(progress.answers[question.id] || "")}</textarea></div>
    <p class="response-note" id="response-note">Saved only in this browser. The site does not check this answer.</p>
    <button type="button" class="text-button" id="toggle-solution">${progress.revealed[question.id] ? "Hide annotated solution" : "Show annotated solution"}</button>`;

  $("#practice-question").innerHTML = `<div class="question-overline">${question.type === "short-response" ? "SHORT RESPONSE · NOT CHECKED" : "WRITTEN RESPONSE · NOT MARKED"} <span>·</span> ORIGINAL PRACTICE</div>
    <h2>${escapeHTML(question.title)}</h2><p class="question-prompt">${escapeHTML(question.prompt)}</p>
    <p class="question-hint" id="answer-hint"><strong>Hint</strong> ${escapeHTML(question.hint)}</p>${control}
    ${progress.revealed[question.id] ? renderSolution(question) : ""}`;

  $("#student-response")?.addEventListener("input", event => {
    progress = savePracticeResponse(progress, question.id, event.target.value);
    saveProgress();
    renderQuestionList();
  });
  $("#toggle-solution")?.addEventListener("click", () => {
    progress.revealed[question.id] = !progress.revealed[question.id];
    saveProgress();
    render();
  });
  $("#reviewed-button")?.addEventListener("click", () => {
    progress.reviewed[question.id] = true;
    saveProgress();
    render();
  });
}

function render() {
  renderQuestionList();
  renderQuestion();
  renderTopicNotes();
}

function renderTopicNotes() {
  $("#topic-notes").innerHTML = TOPIC_NOTES.map(note => {
    const related = PRACTICE_SET.filter(question => note.familyIds.includes(question.familyId));
    const links = related.map(question => `<button type="button" data-topic-question="${question.id}">${escapeHTML(question.title)} ↗</button>`).join("");
    return `<article class="topic-note"><h3>${escapeHTML(note.title)}</h3><p>${escapeHTML(note.body)}</p><div>${links}</div></article>`;
  }).join("");
  document.querySelectorAll("[data-topic-question]").forEach(button => {
    button.addEventListener("click", () => {
      selectedId = button.dataset.topicQuestion;
      render();
      $("#practice-question").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  progress = readProgress();
  if (!storageAvailable) $("#storage-status").textContent = "Browser storage unavailable";
  const nav = document.querySelector(".practice-page .main-nav");
  const toggle = $("#practice-nav-toggle");
  toggle?.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    nav?.classList.toggle("open", !expanded);
  });
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
  }));
  render();
});
