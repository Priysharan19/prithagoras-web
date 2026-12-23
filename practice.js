import { PRACTICE_SET, TOPIC_NOTES, createPracticeProgress, createPracticeSession, movePracticeSession, restorePracticeProgress, savePracticeResponse } from "./practice-core.mjs";

const $ = selector => document.querySelector(selector);
const STORAGE_KEY = "prithagoras:practice:v1";
let selectedId = PRACTICE_SET[0].id;
let progress = createPracticeProgress();
let storageAvailable = true;

function currentQuestionId() {
  return progress.activeSession?.questionIds[progress.activeSession.currentIndex] || selectedId;
}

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
  const session = progress.activeSession;
  const questions = session
    ? session.questionIds.map(id => PRACTICE_SET.find(question => question.id === id)).filter(Boolean)
    : PRACTICE_SET;
  $("#practice-list").innerHTML = questions.map((question, index) => {
    const active = question.id === currentQuestionId();
    const status = questionStatus(question);
    return `<button type="button" class="practice-list-item${active ? " active" : ""}" data-question-id="${question.id}" aria-current="${active ? "step" : "false"}">
      <span class="practice-list-number">${String(index + 1).padStart(2, "0")}</span>
      <span class="practice-list-copy"><strong>${escapeHTML(question.title)}</strong><small>${question.type === "short-response" ? "Short response · not checked" : "Written response · not marked"}</small></span>
      <span class="practice-list-status">${escapeHTML(status)}</span>
    </button>`;
  }).join("");
  $(".practice-sidebar-heading span:first-child").textContent = session
    ? (TOPIC_NOTES.find(note => note.id === session.topicId)?.title || "TOPIC SESSION").toUpperCase()
    : "QUESTION SET";
  $("#practice-sidebar-total").textContent = String(questions.length).padStart(2, "0");
  document.querySelectorAll("[data-question-id]").forEach(button => {
    button.addEventListener("click", () => {
      const questionId = button.dataset.questionId;
      if (progress.activeSession) {
        const index = progress.activeSession.questionIds.indexOf(questionId);
        if (index !== -1) progress.activeSession.currentIndex = index;
      } else {
        selectedId = questionId;
      }
      saveProgress();
      render();
    });
  });
  const completed = PRACTICE_SET.filter(question => Boolean(progress.reviewed[question.id])).length;
  $("#practice-progress").textContent = `${completed} / ${PRACTICE_SET.length} self-reviewed`;
  $("#session-progress").textContent = session
    ? `Question ${session.currentIndex + 1} of ${session.questionIds.length} · saved for resume`
    : "No topic session in progress";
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
  const question = PRACTICE_SET.find(item => item.id === currentQuestionId()) || PRACTICE_SET[0];
  const session = progress.activeSession;
  const sessionControls = session
    ? `<section class="topic-session-controls" aria-label="Topic session controls">
        <div><strong>${escapeHTML(TOPIC_NOTES.find(note => note.id === session.topicId)?.title || "Topic session")}</strong><span>Question ${session.currentIndex + 1} of ${session.questionIds.length} · learner-paced · no mastery score</span></div>
        <div class="topic-session-actions">
          <button type="button" class="practice-button secondary" id="session-previous"${session.currentIndex === 0 ? " disabled" : ""}>Previous</button>
          <button type="button" class="practice-button secondary" id="session-next"${session.currentIndex === session.questionIds.length - 1 ? " disabled" : ""}>Next</button>
          <button type="button" class="text-button session-end" id="session-end">End session</button>
        </div>
      </section>`
    : "";
  const control = `<label class="answer-label" for="student-response">Your working or answer <span>· not checked or scored</span></label>
    <div class="answer-row"><textarea id="student-response" maxlength="2000" rows="4" autocomplete="off" aria-label="Private unmarked response for ${escapeHTML(question.title)}" aria-describedby="answer-hint response-note">${escapeHTML(progress.answers[question.id] || "")}</textarea></div>
    <p class="response-note" id="response-note">Saved only in this browser. The site does not check this answer.</p>
    <button type="button" class="text-button" id="toggle-solution">${progress.revealed[question.id] ? "Hide annotated solution" : "Show annotated solution"}</button>`;

  $("#practice-question").innerHTML = `${sessionControls}<div class="question-overline">${question.type === "short-response" ? "SHORT RESPONSE · NOT CHECKED" : "WRITTEN RESPONSE · NOT MARKED"} <span>·</span> ORIGINAL PRACTICE</div>
    <h2>${escapeHTML(question.title)}</h2><p class="question-prompt">${escapeHTML(question.prompt)}</p>
    <p class="question-hint" id="answer-hint"><strong>Hint</strong> ${escapeHTML(question.hint)}</p>${control}
    ${progress.revealed[question.id] ? renderSolution(question) : ""}`;

  $("#session-previous")?.addEventListener("click", () => moveSession(-1));
  $("#session-next")?.addEventListener("click", () => moveSession(1));
  $("#session-end")?.addEventListener("click", () => {
    selectedId = currentQuestionId();
    progress.activeSession = null;
    saveProgress();
    render();
  });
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

function moveSession(offset) {
  progress.activeSession = movePracticeSession(progress.activeSession, offset);
  saveProgress();
  render();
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
    return `<article class="topic-note"><h3>${escapeHTML(note.title)}</h3><p>${escapeHTML(note.body)}</p><button type="button" class="topic-session-start" data-start-topic="${note.id}">Start topic session · ${related.length} ${related.length === 1 ? "question" : "questions"}</button><div>${links}</div></article>`;
  }).join("");
  document.querySelectorAll("[data-start-topic]").forEach(button => {
    button.addEventListener("click", () => {
      progress.activeSession = createPracticeSession(button.dataset.startTopic);
      selectedId = currentQuestionId();
      saveProgress();
      render();
      $("#practice-question").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  document.querySelectorAll("[data-topic-question]").forEach(button => {
    button.addEventListener("click", () => {
      const questionId = button.dataset.topicQuestion;
      const sessionIndex = progress.activeSession?.questionIds.indexOf(questionId) ?? -1;
      if (sessionIndex >= 0) {
        progress.activeSession.currentIndex = sessionIndex;
      } else {
        progress.activeSession = null;
        selectedId = questionId;
      }
      saveProgress();
      render();
      $("#practice-question").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  progress = readProgress();
  if (progress.activeSession) selectedId = currentQuestionId();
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
