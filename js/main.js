document.addEventListener("DOMContentLoaded", () => {
  // ============================
  // PALETTE POPUP SYSTEM
  // ============================
  const paletteBtn = document.getElementById("paletteBtn");
  const palettePopup = document.getElementById("palettePopup");

  if (paletteBtn && palettePopup) {
    paletteBtn.addEventListener("click", (e) => {
      palettePopup.classList.toggle("show");
      e.stopPropagation();
    });

    document.addEventListener("click", (e) => {
      if (
        palettePopup.classList.contains("show") &&
        !palettePopup.contains(e.target) &&
        e.target !== paletteBtn
      ) {
        palettePopup.classList.remove("show");
      }
    });
  }

  // HOVER SUB-MENUS
  document.querySelectorAll(".group").forEach((group) => {
    const subBtns = group.querySelector(".sub-btn-group");
    let timeout;

    group.addEventListener("mouseenter", () => {
      clearTimeout(timeout);
      subBtns.style.display = "flex";
    });

    group.addEventListener("mouseleave", () => {
      timeout = setTimeout(() => {
        subBtns.style.display = "none";
      }, 200);
    });
  });

  // ============================
  // LANGUAGE + LEVEL (original working)
  // ============================
  let selectedLanguage = null;
  let selectedLevel = null;

  ["englishbtn", "filipinobtn"].forEach((id) => {
    document.getElementById(id)?.addEventListener("click", () => {
      selectedLanguage = id === "englishbtn" ? "english" : "filipino";
    });
  });

  ["easylvl", "hardlvl", "normallvl"].forEach((id) => {
    document.getElementById(id)?.addEventListener("click", () => {
      selectedLevel = id.replace("lvl", "");
    });
  });

  // ============================
  // SELECTED BUTTON VISUAL SYSTEM (original working)
  // ============================
  const levelButtons = [
    document.getElementById("easylvl"),
    document.getElementById("normallvl"),
    document.getElementById("hardlvl"),
  ];

  levelButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      levelButtons.forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
    });
  });

  const langButtons = [
    document.getElementById("englishbtn"),
    document.getElementById("filipinobtn"),
  ];

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      langButtons.forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
    });
  });

  // ============================
  // START BUTTONS (original working)
  // ============================
  const startBtn = document.getElementById("startButton");
  const startBtn2 = document.getElementById("startButton2");

  if (startBtn) {
    startBtn.addEventListener("click", () => {
      const selectedLevel = document.querySelector(
        ".selected#easylvl, .selected#normallvl, .selected#hardlvl",
      );
      const selectedLang = document.querySelector(
        ".selected#englishbtn, .selected#filipinobtn",
      );

      if (!selectedLevel || !selectedLang) {
        alert("Please select a level and a language before starting!");
        return;
      }

      localStorage.setItem("level", selectedLevel.id.replace("lvl", ""));
      localStorage.setItem(
        "language",
        selectedLang.id === "englishbtn" ? "english" : "filipino",
      );
      localStorage.setItem("mode", "story");

      window.location.href = "game.html";
    });
  }

  if (startBtn2) {
    startBtn2.addEventListener("click", () => {
      const selectedLevel = document.querySelector(
        ".selected#easylvl, .selected#normallvl, .selected#hardlvl",
      );
      const selectedLang = document.querySelector(
        ".selected#englishbtn, .selected#filipinobtn",
      );

      if (!selectedLevel || !selectedLang) {
        alert("Please select a level and a language before starting!");
        return;
      }

      localStorage.setItem("level", selectedLevel.id.replace("lvl", ""));
      localStorage.setItem(
        "language",
        selectedLang.id === "englishbtn" ? "english" : "filipino",
      );
      localStorage.setItem("mode", "random");

      window.location.href = "gamerandom.html";
    });
  }

  // ============================
  // ACCOUNT BUTTON (FIXED)
  // ============================
  const Account = document.getElementById("Account");
  if (Account) {
    Account.addEventListener("click", () => {
      window.location.href = "Login.html";
    });
  }

  // ============================
  // THEME SYSTEM (unchanged)
  // ============================
  const themeLink = document.getElementById("themeCSS");
  if (themeLink) {
    const themes = [
      { file: "pastel-green.css" },
      { file: "pastel-beige.css" },
      { file: "pastel-pink.css" },
      { file: "dark-maroon.css" },
      { file: "dark-dblue.css" },
      { file: "dark-defaultb.css" },
      { file: "light-bblue.css" },
      { file: "light-purple.css" },
      { file: "light-turq.css" },
    ];

    function applyTheme(file) {
      themeLink.href = `../css/${file}`;
      localStorage.setItem("theme", file);

      document
        .querySelectorAll(".sub-btn")
        .forEach((btn) => btn.classList.remove("active-theme"));

      document
        .querySelector(`.sub-btn[data-theme="${file.replace(".css", "")}"]`)
        ?.classList.add("active-theme");
    }

    themes.forEach((t) => {
      const btn = document.querySelector(
        `.sub-btn[data-theme="${t.file.replace(".css", "")}"]`,
      );
      if (btn) {
        btn.addEventListener("click", () => applyTheme(t.file));
      }
    });

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) applyTheme(savedTheme);
  }

  // ============================
  // ACCOUNT DISPLAY (FIXED)
  // ============================
  // ============================
  // ACCOUNT DISPLAY (FIXED)
  // ============================
  const storedPlayer = JSON.parse(localStorage.getItem("currentPlayer"));
  const accountBtn = document.getElementById("Account");
  const accountBoard = document.getElementById("Accountboard");

  // hide info by default
  accountBoard.innerHTML = "";
  accountBtn.innerHTML = "login ;3";
  accountBtn.style.display = "flex";
  accountBtn.style.justifyContent = "center";
  accountBtn.style.alignItems = "center";
  accountBtn.style.textAlign = "center";
  accountBtn.style.fontSize = "18px";

  if (storedPlayer) {
    // only fill in the info if logged in
    accountBoard.innerHTML = `
    <div style="display:flex; flex-direction:column; align-items:center; gap:10px;">
      <p style="font-weight:bold; margin:0;">${storedPlayer.name}</p>
      <img src="../avatars/${storedPlayer.avatar}" 
           style="width:80px; height:80px; border-radius:50%;">
    </div>
  `;
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const storedPlayer = JSON.parse(localStorage.getItem("currentPlayer"));
  const accountBoard = document.getElementById("Accountboard");

  if (storedPlayer) {
    // clear board first
    accountBoard.innerHTML = "";

    // name
    const nameP = document.createElement("p");
    nameP.textContent = storedPlayer.name;
    nameP.style.fontWeight = "bold";
    nameP.style.margin = "0";

    // container for layered avatar
    const avatarContainer = document.createElement("div");
    avatarContainer.style.position = "relative";
    avatarContainer.style.width = "80px";
    avatarContainer.style.height = "80px";

    // skin
    const skinImg = document.createElement("img");
    skinImg.src = `assets/Character/${storedPlayer.avatar.skin}`;
    skinImg.style.position = "absolute";
    skinImg.style.width = "80px";
    skinImg.style.height = "80px";

    // hair
    const hairImg = document.createElement("img");
    hairImg.src = `assets/Character/${storedPlayer.avatar.hair}`;
    hairImg.style.position = "absolute";
    hairImg.style.width = "80px";
    hairImg.style.height = "80px";

    // clothes
    const clothesImg = document.createElement("img");
    clothesImg.src = `assets/Character/${storedPlayer.avatar.clothes}`;
    clothesImg.style.position = "absolute";
    clothesImg.style.width = "80px";
    clothesImg.style.height = "80px";

    avatarContainer.appendChild(skinImg);
    avatarContainer.appendChild(clothesImg);
    avatarContainer.appendChild(hairImg);

    // append name + avatar to account board
    accountBoard.appendChild(nameP);
    accountBoard.appendChild(avatarContainer);

    // styling for accountBoard
    accountBoard.style.display = "flex";
    accountBoard.style.flexDirection = "column";
    accountBoard.style.alignItems = "center";
    accountBoard.style.gap = "10px";
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const storedPlayer = JSON.parse(localStorage.getItem("currentPlayer"));
  const accountBtn = document.getElementById("Account");
  const accountBoard = document.getElementById("Accountboard");

  accountBoard.innerHTML = ""; // clear default
  accountBoard.style.display = "none"; // hide by default

  if (storedPlayer) {
    // show account board
    accountBoard.style.display = "flex";
    accountBoard.style.flexDirection = "column";
    accountBoard.style.alignItems = "center";
    accountBoard.style.gap = "10px";

    // add name
    const nameP = document.createElement("p");
    nameP.textContent = storedPlayer.name;
    nameP.style.fontWeight = "bold";
    nameP.style.margin = "0";

    // add avatar container
    const avatarContainer = document.createElement("div");
    avatarContainer.style.position = "relative";
    avatarContainer.style.width = "80px";
    avatarContainer.style.height = "80px";

    // skin
    const skinImg = document.createElement("img");
    skinImg.src = `assets/Character/${storedPlayer.avatar.skin}`;
    skinImg.style.position = "absolute";
    skinImg.style.width = "80px";
    skinImg.style.height = "80px";

    // hair
    const hairImg = document.createElement("img");
    hairImg.src = `assets/Character/${storedPlayer.avatar.hair}`;
    hairImg.style.position = "absolute";
    hairImg.style.width = "80px";
    hairImg.style.height = "80px";

    // clothes
    const clothesImg = document.createElement("img");
    clothesImg.src = `assets/Character/${storedPlayer.avatar.clothes}`;
    clothesImg.style.position = "absolute";
    clothesImg.style.width = "80px";
    clothesImg.style.height = "80px";

    avatarContainer.appendChild(skinImg);
    avatarContainer.appendChild(clothesImg);
    avatarContainer.appendChild(hairImg);

    accountBoard.appendChild(nameP);
    accountBoard.appendChild(avatarContainer);
  }
});
