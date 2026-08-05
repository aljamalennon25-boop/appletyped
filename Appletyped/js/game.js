// -----------------------------
// DEV PLAYER
// -----------------------------
let currentPlayer = {
  name: "Rukia",
  avatar: "default",
  scores: []
};

// -----------------------------
// GAME VARIABLES
// -----------------------------
let score = 0;
let selectedAnswers = {};
let storyData; // will be set during init

// -----------------------------
// SHUFFLE HELPER
// -----------------------------
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// -----------------------------
// QUIZ LOGIC
// -----------------------------
function showQuiz() {
  const quizContainer = document.getElementById("quizContainer");
  quizContainer.innerHTML = ""; // clear previous content

  storyData.questions.forEach((questionData, i) => {
    const block = document.createElement("div");
    block.classList.add("questionBlock");

    const qEl = document.createElement("p");
    qEl.textContent = `${i + 1}. ${questionData.q}`;
    block.appendChild(qEl);

    const shuffledOptions = [...questionData.options];
    shuffleArray(shuffledOptions);

    shuffledOptions.forEach((opt, j) => {
      const btn = document.createElement("button");
      btn.textContent = `${String.fromCharCode(65 + j)}) ${opt}`;
      btn.classList.add("choiceButton");
      btn.dataset.questionIndex = i;
      btn.dataset.choice = opt;
      btn.addEventListener("click", selectAnswer);
      block.appendChild(btn);
    });

    quizContainer.appendChild(block);
  });

  const submitBtn = document.createElement("button");
  submitBtn.textContent = "Submit Quiz";
  submitBtn.id = "submitQuiz";
  submitBtn.style.marginTop = "20px";
  submitBtn.addEventListener("click", finishQuiz);
  quizContainer.appendChild(submitBtn);
}

function selectAnswer(e) {
  const questionIndex = e.target.dataset.questionIndex;
  const choice = e.target.dataset.choice;
  selectedAnswers[questionIndex] = choice;

  const buttons = e.target.parentNode.querySelectorAll(".choiceButton");
  buttons.forEach(b => b.classList.remove("selectedBtn"));
  e.target.classList.add("selectedBtn");
}

function finishQuiz() {
  score = 0;
  storyData.questions.forEach((q, i) => {
    if (selectedAnswers[i] === q.options[q.answer.charCodeAt(0) - 65]) score++;
  });

  currentPlayer.scores.push({
    test: storyData.text,
    score: score
  });

  console.log(currentPlayer);

  const popup = document.getElementById("popup");
  const popupMessage = document.getElementById("popupMessage");
  const popupClose = document.getElementById("popupClose");

  // Highlight correct / incorrect answers in the quiz
  const questionBlocks = document.querySelectorAll('.questionBlock');
  storyData.questions.forEach((q, i) => {
    const correctChoice = q.options[q.answer.charCodeAt(0) - 65];
    const block = questionBlocks[i];
    if (!block) return;
    const buttons = block.querySelectorAll('.choiceButton');
    buttons.forEach(btn => {
      // disable further changes
      btn.disabled = true;
      const choice = btn.dataset.choice;
      if (choice === correctChoice) {
        btn.classList.add('correctOption');
      }
      // user selected wrong answer
      if (btn.classList.contains('selectedBtn') && choice !== correctChoice) {
        btn.classList.add('wrongOption');
      }
    });
  });

  popupMessage.textContent = `Quiz finished! Your score: ${score}/${storyData.questions.length}`;
  popup.style.display = "block";

  popupClose.onclick = () => { popup.style.display = "none"; };
  window.onclick = (e) => { if (e.target === popup) popup.style.display = "none"; };
}

// -----------------------------
// INIT GAME (lang + level detection)
// -----------------------------
(function initGame() {
  let langKey = localStorage.getItem("language");
  let levelKey = localStorage.getItem("level");

  const params = new URLSearchParams(window.location.search);

  if (!langKey) {
    const p = params.get("lang") || params.get("language");
    if (p) langKey = p.toLowerCase().startsWith("fil") ? "filipino" : "english";
  }

  if (!levelKey) {
    const p = params.get("level");
    if (p) {
      const lower = p.toLowerCase();
      if (lower.includes("easy")) levelKey = "easy";
      else if (lower.includes("normal")) levelKey = "normal";
      else if (lower.includes("hard")) levelKey = "hard";
    }
  }

  if (!langKey) langKey = "english";
  if (!levelKey) levelKey = "easy";

  console.log("Game init -> language:", langKey, "level:", levelKey);

  let source;
  if (levelKey === "easy" && typeof easyPassages !== "undefined") source = easyPassages;
  else if (levelKey === "normal" && typeof normalPassages !== "undefined") source = normalPassages;
  else if (levelKey === "hard" && typeof hardPassages !== "undefined") source = hardPassages;

  if (!source) {
    console.error("Passage data missing! Source not found for level:", levelKey);
    document.getElementById("storyHouse").textContent = "Passage data missing.";
    return;
  }

  const candidates = [langKey];
  if (langKey === "filipino") candidates.push("tagalog");
  if (langKey === "tagalog") candidates.push("filipino");

  let pool = null;
  let resolvedLang = null;

  for (const c of candidates) {
    const maybe = source?.[c]?.[levelKey];
    if (Array.isArray(maybe) && maybe.length > 0) {
      pool = maybe;
      resolvedLang = c;
      break;
    }
  }

  if (!pool) {
    for (const c of candidates) {
      const maybeObj = source?.[c]?.[levelKey];
      if (maybeObj && typeof maybeObj === "object" && !Array.isArray(maybeObj)) {
        pool = [maybeObj];
        resolvedLang = c;
        break;
      }
    }
  }

  console.log("resolvedLang:", resolvedLang, "poolLength:", pool ? pool.length : 0);

  if (pool && pool.length > 0) {
    storyData = pool[Math.floor(Math.random() * pool.length)];
  } else {
    storyData = null;
  }

  if (!storyData) {
    document.getElementById("storyHouse").textContent = "Passage data missing.";
    return;
  }

  document.getElementById("storyHouse").textContent = storyData.text || "No passage text.";
  if (storyData.questions && Array.isArray(storyData.questions) && storyData.questions.length > 0) {
    showQuiz();
  } else {
    const quizHouse = document.getElementById("quizHouse");
    if (quizHouse) quizHouse.style.display = "none";
    if (window.currentPlayer && Array.isArray(window.currentPlayer.scores)) {
      console.log("Rukia (main dev) score log:", window.currentPlayer.scores);
    }
  }
})();

// =========================
// TYPING GAME SECTION
// =========================

// -----------------------------
// DOM ELEMENTS
// -----------------------------
const storyContainer = document.getElementById("storyHouse");
const startBtn = document.getElementById("startTypestory");
const wpmTag = document.querySelector(".wpm1 span");
const mistakeTag = document.querySelector(".mistake1 span");
const cpmTag = document.querySelector(".cpm1 span");
const progressBar = document.getElementById("progressBar");
const quizHouse = document.getElementById("quizHouse");

// -----------------------------
// GAME STATE
// -----------------------------
let storyText = storyData ? storyData.text.trim() : "";
let characters = [];
let charIndex = 0;
let mistakes = 0;
let startTime = null;
let timerRunning = false;

// -----------------------------
// HELPERS
// -----------------------------
const wait = ms => new Promise(res => setTimeout(res, ms));

function renderStory() {
    storyContainer.innerHTML = "";
    storyText.split("").forEach(char => {
        const span = document.createElement("span");
        span.textContent = char;
        storyContainer.appendChild(span);
    });
    characters = storyContainer.querySelectorAll("span");
    if(characters.length > 0) characters[0].classList.add("currentChar");
}

// -----------------------------
// TYPING LOGIC
// -----------------------------
function startTyping() {
  
    const handleTyping = e => {
        // Stop if timer has ended
        if (window.typingStopped) return;

        if (!timerRunning) {
            startTime = new Date();
            timerRunning = true;
        }

        const currentChar = characters[charIndex];
        if(!currentChar) return;
        if(e.key.length > 1) return; // skip special keys

        // check correct
        if(e.key === currentChar.textContent) {
            currentChar.classList.add("correct");
        } else {
            currentChar.classList.add("incorrect");
            mistakes++;
            mistakeTag.textContent = mistakes;
        }

        // remove old cursor
        characters.forEach(c => c.classList.remove("currentChar"));

        charIndex++;

        // next cursor
        if(charIndex < characters.length){
            characters[charIndex].classList.add("currentChar");
            characters[charIndex].scrollIntoView({ block: "center" });
        }

        // WPM / CPM calculation
        const minutes = (new Date() - startTime) / 1000 / 60;
        const cpm = Math.round(charIndex / minutes);
        const wpm = Math.round((charIndex / 5) / minutes);

        cpmTag.textContent = cpm > 0 ? cpm : 0;
        wpmTag.textContent = `${wpm > 0 ? wpm : 0} words per minute.`;

        // progress bar
        progressBar.style.width = `${(charIndex / characters.length) * 100}%`;

        // finished
        if(charIndex === characters.length){
            // STOP THE TIMER when typing is done
            window.typingStopped = true;
          // notify timer controller to stop the running interval
          document.dispatchEvent(new CustomEvent("typingStop"));
            document.removeEventListener("keydown", handleTyping);
            setTimeout(() => {
                alert("Typing complete! ✨");
                if(storyData.questions && storyData.questions.length > 0){
                  // move quizHouse to appear below controls so it doesn't overlap the progress bar
                  const content1 = document.querySelector('.content1');
                  if (content1 && content1.parentNode) {
                    content1.parentNode.insertBefore(quizHouse, content1.nextSibling);
                  }
                  quizHouse.style.marginTop = '20px';
                  quizHouse.style.display = "block";
                }                        
            }, 200);
        }
        updateMetrics();
    };

    window.handleTyping = handleTyping;
    document.addEventListener("keydown", handleTyping);
}

// -----------------------------
// START BUTTON
// -----------------------------
startBtn.addEventListener("click", async () => {
    startBtn.disabled = true;
    startBtn.textContent = "Ready...";
    await wait(1000);
    startBtn.textContent = "Set...";
    await wait(1000);
    startBtn.textContent = "Go!";
    await wait(500);
    startBtn.style.display = "none";

    // reset
    charIndex = 0;
    mistakes = 0;
    mistakeTag.textContent = "0";
    cpmTag.textContent = "0";
    wpmTag.textContent = "0";
    timerRunning = false;

    renderStory();
    startTyping();
});

const wpmDisplay = document.getElementById("wpmDisplay");

function updateMetrics() {
      // Stop updating if timer ended
      if (window.typingStopped) return;
      
      const elapsedTime = ((new Date() - startTime) / 1000 / 60) || 0.01; // minutes
      const grossWPM = Math.round((charIndex / 5) / elapsedTime);
      wpmDisplay.textContent = `${grossWPM > 0 ? grossWPM : 0} words per minute.`;
}

window.handleTyping = handleTyping;
document.addEventListener("keydown", handleTyping);

if (window.currentPlayer) {
  window.currentPlayer.scores.push({
    type: "random",
    wpm: grossWPM,
    cpm: grossCPM,
    mistakes: mistakes
  });
  console.log("Random mode score saved:", window.currentPlayer.scores);
}
 