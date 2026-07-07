(() => {
  "use strict";

  const config = window.DATE_SITE_CONFIG || {};
  const state = { step: 1, date: "", time: "", food: "" };
  const totalSteps = 5;

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  const stepStage = $("#stepStage");
  const progressBar = $("#progressBar");
  const noButton = $("#noButton");
  const yesButton = $("#yesButton");
  const choiceZone = $("#choiceZone");
  const noHint = $("#noHint");
  const dateInput = $("#dateInput");
  const timeInput = $("#timeInput");
  const scheduleForm = $("#scheduleForm");
  const foodContinue = $("#foodContinue");
  const floatingHearts = $("#floatingHearts");
  const confetti = $("#confetti");
  const copyStatus = $("#copyStatus");

  let noAttempts = 0;
  let heartTimer;

  function initializePersonalization() {
    const partnerName = config.partnerName || "My Love";
    document.title = `A Date With ${partnerName}? 💌`;
    const initials = partnerName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(word => word[0].toUpperCase())
      .join("") || "♥";

    $("#portraitInitials").textContent = initials;
    $("#accentEmoji").textContent = config.accentEmoji || "🌷";
    $("#finalHeading").textContent = `Perfect, ${partnerName}.`;
    $("#pickupMessage").textContent = config.pickupMessage || "Be ready — I’m coming to get you 💕";
    $("#finalNote").textContent = config.finalNote || "I built this because you deserve a proper invitation.";

    if (config.photoUrl) {
      const portrait = $("#portrait");
      portrait.style.backgroundImage = `url("${config.photoUrl}")`;
      portrait.classList.add("has-photo");
    }

    const times = Array.isArray(config.availableTimes) && config.availableTimes.length
      ? config.availableTimes
      : ["6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM"];

    times.forEach(time => {
      const option = document.createElement("option");
      option.value = time;
      option.textContent = time;
      timeInput.appendChild(option);
    });

    const today = new Date();
    today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    dateInput.min = today.toISOString().split("T")[0];
  }

  function showStep(stepNumber) {
    state.step = stepNumber;
    $$(".step", stepStage).forEach(step => {
      step.classList.toggle("is-active", Number(step.dataset.step) === stepNumber);
    });
    progressBar.style.width = `${(stepNumber / totalSteps) * 100}%`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function moveNoButton() {
    noAttempts += 1;
    const zoneRect = choiceZone.getBoundingClientRect();
    const buttonRect = noButton.getBoundingClientRect();
    const maxX = Math.max(0, zoneRect.width - buttonRect.width - 8);
    const maxY = Math.max(0, zoneRect.height - buttonRect.height - 8);

    noButton.style.position = "absolute";
    noButton.style.left = `${Math.random() * maxX}px`;
    noButton.style.top = `${Math.random() * maxY}px`;
    noButton.style.transform = `rotate(${(Math.random() * 10) - 5}deg) scale(${Math.max(.72, 1 - noAttempts * .035)})`;

    const hints = [
      "Nice try 😌",
      "That button seems unavailable.",
      "Maybe the universe is telling you something…",
      "The ‘Yes’ button is much better behaved.",
      "I admire the commitment, honestly."
    ];
    noHint.textContent = hints[Math.min(noAttempts - 1, hints.length - 1)];
  }

  function burstConfetti(amount = 70) {
    const palette = ["#cb5d88", "#f2a7bf", "#9f3f68", "#d9b7ec", "#f4cf82"];
    for (let i = 0; i < amount; i += 1) {
      const piece = document.createElement("i");
      piece.className = "confetti-piece";
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = palette[Math.floor(Math.random() * palette.length)];
      piece.style.setProperty("--drift", `${(Math.random() - .5) * 280}px`);
      piece.style.animationDelay = `${Math.random() * .25}s`;
      piece.style.transform = `rotate(${Math.random() * 180}deg)`;
      confetti.appendChild(piece);
      setTimeout(() => piece.remove(), 2300);
    }
  }

  function addHeart(extra = false) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = ["♥", "♡", "💗", "✦"][Math.floor(Math.random() * 4)];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${extra ? 16 + Math.random() * 22 : 10 + Math.random() * 15}px`;
    heart.style.color = ["#b84d78", "#d77fa1", "#8f5a9d"][Math.floor(Math.random() * 3)];
    heart.style.animationDuration = `${extra ? 3.8 + Math.random() * 2 : 7 + Math.random() * 5}s`;
    floatingHearts.appendChild(heart);
    setTimeout(() => heart.remove(), 12500);
  }

  function startAmbientHearts() {
    clearInterval(heartTimer);
    heartTimer = setInterval(() => addHeart(false), 1100);
  }

  function formatDate(dateString) {
    if (!dateString) return "—";
    const [year, month, day] = dateString.split("-").map(Number);
    return new Intl.DateTimeFormat(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric"
    }).format(new Date(year, month - 1, day));
  }

  function renderSummary() {
    $("#summaryDate").textContent = formatDate(state.date);
    $("#summaryTime").textContent = state.time;
    $("#summaryFood").textContent = state.food;
  }

  function datePlanText() {
    const partner = config.partnerName || "My Love";
    const inviter = config.inviterName || "Me";
    return `Date night confirmed 💌\nFor: ${partner}\nDate: ${formatDate(state.date)}\nTime: ${state.time}\nDinner vibe: ${state.food}\nFrom: ${inviter}`;
  }

  yesButton.addEventListener("click", () => {
    burstConfetti();
    showStep(2);
  });

  ["mouseenter", "pointerdown", "focus"].forEach(eventName => {
    noButton.addEventListener(eventName, event => {
      if (eventName === "pointerdown") event.preventDefault();
      moveNoButton();
    });
  });

  noButton.addEventListener("click", event => {
    event.preventDefault();
    moveNoButton();
  });

  $$(".next-button").forEach(button => {
    button.addEventListener("click", () => showStep(Number(button.dataset.next)));
  });

  scheduleForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!dateInput.value || !timeInput.value) return;
    state.date = dateInput.value;
    state.time = timeInput.value;
    showStep(4);
  });

  $$(".food-card").forEach(card => {
    card.addEventListener("click", () => {
      state.food = card.dataset.food;
      $$(".food-card").forEach(item => {
        const selected = item === card;
        item.classList.toggle("is-selected", selected);
        item.setAttribute("aria-checked", String(selected));
      });
      foodContinue.disabled = false;
    });
  });

  foodContinue.addEventListener("click", () => {
    if (!state.food) return;
    renderSummary();
    showStep(5);
    burstConfetti(100);
    for (let i = 0; i < 14; i += 1) setTimeout(() => addHeart(true), i * 95);
  });

  $("#celebrateButton").addEventListener("click", () => {
    burstConfetti(45);
    for (let i = 0; i < 20; i += 1) setTimeout(() => addHeart(true), i * 70);
  });

  $("#copyButton").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(datePlanText());
      copyStatus.textContent = "Copied! Send it to your calendar—or keep it as evidence. 💗";
    } catch {
      copyStatus.textContent = datePlanText().replaceAll("\n", " • ");
    }
  });

  $("#restartButton").addEventListener("click", () => {
    state.date = "";
    state.time = "";
    state.food = "";
    dateInput.value = "";
    timeInput.value = "";
    noAttempts = 0;
    noButton.removeAttribute("style");
    noHint.textContent = "Choose carefully. One button is a little shy.";
    foodContinue.disabled = true;
    copyStatus.textContent = "";
    $$(".food-card").forEach(card => {
      card.classList.remove("is-selected");
      card.setAttribute("aria-checked", "false");
    });
    showStep(1);
  });

  initializePersonalization();
  startAmbientHearts();
  showStep(1);
})();
