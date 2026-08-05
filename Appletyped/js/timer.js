// -----------------------------
// UNIVERSAL TIMER.JS - KEEPS PASSAGE VISIBLE AFTER TIME ENDS
// -----------------------------
document.addEventListener("DOMContentLoaded", () => {

  const startButtons = document.querySelectorAll(".gameTimer, .gamerandomTimer");

  startButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const parent = btn.closest(".content1");
      const timerSpan = parent.querySelector(".timerDisplaygame, .timerDisplayergamerandom");
      startUniversalTimer(timerSpan, btn);
    });
  });

  function startUniversalTimer(timerSpan, startBtn) {
    const level = localStorage.getItem("level") || "easy";
    let maxTime = level === "easy" ? 90 : 180; // easy = 1.5 min, normal/hard = 3 min
    let remainingTime = maxTime;

    timerSpan.style.display = "inline";
    timerSpan.textContent = formatTime(remainingTime);
    startBtn.disabled = true;

    // Set flag to prevent typing input
    window.typingStopped = false;

    const interval = setInterval(() => {
      remainingTime--;
      timerSpan.textContent = formatTime(remainingTime);

      if (remainingTime <= 0) {
        clearInterval(interval);
        
        // STOP TYPING but keep passage visible
        window.typingStopped = true;
        document.dispatchEvent(new CustomEvent("typingStop"));

        // Show results message
        if (startBtn.classList.contains("gameTimer")) {
            const quizHouse = document.getElementById("quizHouse");
            if (quizHouse) {
              // move quizHouse to appear below controls (content1) so it won't overlap
              const content1 = document.querySelector('.content1');
              if (content1 && content1.parentNode) {
                content1.parentNode.insertBefore(quizHouse, content1.nextSibling);
              }
              setTimeout(() => {
                quizHouse.style.display = "block";
                quizHouse.style.marginTop = '20px';
              }, 300);
            }
          alert("⏰ Time's up! Your results are below.\n\nYou can still see the passage with your typing progress!");
        } else if (startBtn.classList.contains("gamerandomTimer")) {
          alert("⏰ Time's up!\n\nYou can still see your typing progress highlighted on the passage!\n\nRefresh to try again.");
        }
      }
    }, 1000);
    
    // If typing finishes early, other scripts will dispatch `typingStop`.
    // Clear the interval when that happens so timer stops immediately.
    function onTypingStop() {
      clearInterval(interval);
      // keep the timer visible so user can see final time
      document.removeEventListener("typingStop", onTypingStop);
    }
    document.addEventListener("typingStop", onTypingStop);
  }

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs.toString().padStart(2, "0")}`;
  }

});
