(() => {
  const cfg = window.INVITE_CONFIG;
  if (!cfg) return;

  const STORAGE_KEY = "abdel-natalie-weekend-2026";
  const state = {
    dayId: "saturday",
    planId: "horror",
    movieId: cfg.movies[0].id,
    customMovie: "",
    includeBoth: false,
    note: "",
    dodges: 0,
    submitted: false
  };

  const els = {
    countdown: document.getElementById("deadline-countdown"),
    dayButtons: [...document.querySelectorAll(".day-slot")],
    planButtons: [...document.querySelectorAll(".capsule")],
    statusText: document.getElementById("status-text"),
    lockJumpBtn: document.getElementById("lock-jump-btn"),
    dodgeArena: document.getElementById("dodge-arena"),
    dodgeBtn: document.getElementById("dodge-btn"),
    sadCard: document.getElementById("sad-card"),
    sadStickerImg: document.getElementById("sad-sticker-img"),
    sadCaption: document.getElementById("sad-caption"),
    sadSubcaption: document.getElementById("sad-subcaption"),
    forgiveBtn: document.getElementById("forgive-btn"),
    moviesGrid: document.getElementById("movies-grid"),
    customMovieInput: document.getElementById("custom-movie-input"),
    comboCheckbox: document.getElementById("combo-checkbox"),
    comboLabel: document.getElementById("combo-label"),
    summaryDay: document.getElementById("summary-day"),
    summaryPlan: document.getElementById("summary-plan"),
    summaryMovie: document.getElementById("summary-movie"),
    summaryCombo: document.getElementById("summary-combo"),
    rsvpForm: document.getElementById("rsvp-form"),
    noteInput: document.getElementById("natalie-note"),
    submitBtn: document.getElementById("submit-rsvp-btn"),
    submitBtnText: document.getElementById("submit-btn-text"),
    copyPlanBtn: document.getElementById("copy-plan-btn"),
    copyBtnText: document.getElementById("copy-btn-text"),
    submitStatus: document.getElementById("submit-status"),
    submitStatusMsg: document.getElementById("submit-status-msg"),
    whatsappLink: document.getElementById("whatsapp-share-link"),
    resetRsvpBtn: document.getElementById("reset-rsvp-btn"),
    trailerDialog: document.getElementById("trailer-dialog"),
    trailerTitle: document.getElementById("trailer-dialog-title"),
    trailerFrameWrap: document.getElementById("trailer-frame-wrap"),
    trailerCaption: document.getElementById("trailer-dialog-caption"),
    trailerYtLink: document.getElementById("trailer-youtube-link"),
    confettiLayer: document.getElementById("confetti-layer"),
    soundBtn: document.getElementById("sound-toggle-btn"),
    soundBtnLabel: document.getElementById("sound-btn-label"),
    vibeAudio: document.getElementById("vibe-audio")
  };

  function restoreSaved() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!saved) return;
      if (saved.dayId && cfg.days.some((d) => d.id === saved.dayId)) state.dayId = saved.dayId;
      if (saved.planId && cfg.plans[saved.planId]) state.planId = saved.planId;
      if (saved.movieId && cfg.movies.some((m) => m.id === saved.movieId)) state.movieId = saved.movieId;
      if (typeof saved.customMovie === "string") state.customMovie = saved.customMovie;
      if (typeof saved.includeBoth === "boolean") state.includeBoth = saved.includeBoth;
      if (typeof saved.note === "string") state.note = saved.note;
      if (saved.submitted) state.submitted = true;
    } catch {
      // Ignore storage failures in private browsing
    }
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  function updateCountdown() {
    const target = new Date(cfg.marketDeadlineISO).getTime();
    const diffMs = target - Date.now();
    if (diffMs <= 0) {
      els.countdown.textContent = "PINK CHRISTMAS FINALE · DEC 20";
      return;
    }
    const totalHours = Math.floor(diffMs / 36e5);
    const days = Math.floor(totalHours / 24);
    const hours = totalHours % 24;
    els.countdown.textContent = `PINK CHRISTMAS CLOSES DEC 20 · ${days}D ${hours}H LEFT`;
  }

  const CHECK_ICON =
    '<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>';

  function renderMovies() {
    els.moviesGrid.innerHTML = "";
    for (const movie of cfg.movies) {
      const isSelected = !state.customMovie.trim() && state.movieId === movie.id;
      const card = document.createElement("article");
      card.className = `movie-card${isSelected ? " is-selected" : ""}`;

      const thumb = document.createElement("div");
      thumb.className = "movie-thumb";
      const img = document.createElement("img");
      img.src = movie.thumb;
      img.alt = `${movie.title} (${movie.year}) official trailer thumbnail`;
      img.width = 960;
      img.height = 540;
      img.loading = "lazy";
      thumb.appendChild(img);

      const body = document.createElement("div");
      body.className = "movie-body";

      const meta = document.createElement("div");
      meta.className = "movie-meta";
      meta.textContent = `${movie.year} · ${movie.runtime}`;

      const title = document.createElement("h3");
      title.textContent = movie.title;

      const vibe = document.createElement("p");
      vibe.className = "movie-vibe";
      vibe.textContent = movie.vibe;

      const desc = document.createElement("p");
      desc.className = "movie-desc";
      desc.textContent = movie.note;

      const actions = document.createElement("div");
      actions.className = "movie-actions";

      const pickBtn = document.createElement("button");
      pickBtn.type = "button";
      pickBtn.className = "btn-pick-movie";
      pickBtn.setAttribute("aria-pressed", String(isSelected));
      if (isSelected) {
        pickBtn.innerHTML = `${CHECK_ICON}<span>Picked 🍫</span>`;
      } else {
        pickBtn.textContent = "Pick this movie";
      }
      pickBtn.addEventListener("click", () => {
        state.movieId = movie.id;
        state.customMovie = "";
        els.customMovieInput.value = "";
        state.planId = "horror";
        renderAll();
      });

      const trailerBtn = document.createElement("button");
      trailerBtn.type = "button";
      trailerBtn.className = "btn-secondary";
      trailerBtn.innerHTML = `
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="6 4 20 12 6 20 6 4" />
        </svg>
        <span>Trailer</span>`;
      trailerBtn.setAttribute("aria-label", `Watch ${movie.title} trailer`);
      trailerBtn.addEventListener("click", () => openTrailer(movie));

      actions.append(pickBtn, trailerBtn);
      body.append(meta, title, vibe, desc, actions);
      card.append(thumb, body);
      els.moviesGrid.appendChild(card);
    }
  }

  function getActiveDay() {
    return cfg.days.find((d) => d.id === state.dayId) || cfg.days[1];
  }

  function getActiveMovieTitle() {
    const custom = state.customMovie.trim();
    if (custom) return `${custom} (Natalie's pick)`;
    const found = cfg.movies.find((m) => m.id === state.movieId);
    return found ? `${found.title} (${found.year})` : "Surprise horror pick";
  }

  function buildPlainSummary() {
    const day = getActiveDay();
    const plan = cfg.plans[state.planId];
    const movie = getActiveMovieTitle();
    const comboText = state.includeBoth
      ? "YES — let's do BOTH Pink Christmas + Horror & Chocolate!"
      : "Just the main plan";
    const noteLine = state.note.trim() ? `\nNote from Natalie: "${state.note.trim()}"` : "";

    return (
      `Hola ${cfg.senderName}! I picked our weekend plan 💌\n` +
      `• Day: ${day.label} (${day.spanishTag})\n` +
      `• Plan: ${plan.title}\n` +
      `• Movie pick: ${state.planId === "horror" || state.includeBoth ? movie : "Optional / no movie needed"}\n` +
      `• Combo: ${comboText}${noteLine}`
    );
  }

  function updateWhatsAppHref() {
    const encoded = encodeURIComponent(buildPlainSummary());
    const base = cfg.whatsappNumber
      ? `https://wa.me/${cfg.whatsappNumber}?text=${encoded}`
      : `https://wa.me/?text=${encoded}`;
    els.whatsappLink.href = base;
  }

  function renderAll() {
    const day = getActiveDay();
    const plan = cfg.plans[state.planId];

    for (const btn of els.dayButtons) {
      btn.setAttribute("aria-pressed", String(btn.dataset.day === state.dayId));
    }

    for (const btn of els.planButtons) {
      btn.setAttribute("aria-pressed", String(btn.dataset.plan === state.planId));
    }

    const activeMovie = getActiveMovieTitle();
    const dayReaction = day.reactions?.[state.planId] || day.spanishTag;
    if (state.planId === "market") {
      els.statusText.textContent = `${dayReaction}`;
    } else {
      els.statusText.textContent = `${dayReaction} · Movie queued: ${activeMovie}.`;
    }

    els.comboCheckbox.checked = state.includeBoth;
    els.comboLabel.textContent = "Combo mode: Do BOTH Pink Christmas + Horror & Chocolate!";

    els.summaryDay.textContent = `${day.label} (${day.spanishTag})`;
    els.summaryPlan.textContent = plan.title;
    els.summaryMovie.textContent =
      state.planId === "horror" || state.includeBoth ? activeMovie : "Market night only";
    els.summaryCombo.textContent = state.includeBoth
      ? "Pink Christmas + Horror & Chocolate 🎄🍫"
      : "Single main plan";

    els.customMovieInput.value = state.customMovie;
    els.noteInput.value = state.note;

    renderMovies();
    updateWhatsAppHref();
    persist();
  }

  /* Bounded dodging interaction for the "No puedo / Not free" button */
  const dodgePhrases = [
    "¿Segura? 👀",
    "Error 404: No no existe 😜",
    "Mira qué triste me pongo 🥺"
  ];

  function dodgeButton() {
    if (state.dodges >= 3) return;
    state.dodges += 1;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced) {
      const arenaRect = els.dodgeArena.getBoundingClientRect();
      const btnRect = els.dodgeBtn.getBoundingClientRect();
      const maxX = Math.max(20, Math.min(110, (arenaRect.width - btnRect.width) * 0.45));
      const maxY = Math.max(10, Math.min(26, (arenaRect.height - btnRect.height) * 0.42));
      const dir = state.dodges % 2 === 1 ? -1 : 1;
      const offsetX = Math.round(dir * (maxX * 0.65));
      const offsetY = Math.round((state.dodges === 2 ? 1 : -1) * maxY);
      const rot = dir * 4;

      els.dodgeBtn.style.setProperty("--dodge-x", `${offsetX}px`);
      els.dodgeBtn.style.setProperty("--dodge-y", `${offsetY}px`);
      els.dodgeBtn.style.setProperty("--dodge-rot", `${rot}deg`);
    }

    els.dodgeBtn.textContent = dodgePhrases[state.dodges - 1] || "Okay vale 🥺";

    if (state.dodges >= 3) {
      revealSadSticker();
    }
  }

  function revealSadSticker() {
    els.dodgeBtn.style.setProperty("--dodge-x", "0px");
    els.dodgeBtn.style.setProperty("--dodge-y", "0px");
    els.dodgeBtn.style.setProperty("--dodge-rot", "0deg");
    els.sadStickerImg.src = cfg.sadSticker.src;
    els.sadStickerImg.alt = cfg.sadSticker.alt;
    els.sadCaption.textContent = cfg.sadSticker.caption;
    els.sadSubcaption.textContent = cfg.sadSticker.subcaption;
    els.sadCard.hidden = false;
    els.sadCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  /* Native top-layer <dialog> helpers with Firefox/Safari exit fallback */
  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
      return false;
    }
    const probe = document.createElement("div");
    probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = "none";
    supportsDisplayTransition = getComputedStyle(probe).display === "block";
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay();
  }

  async function closeTopLayer(dialog) {
    if (!dialog.open) return;
    if (!supportsTopLayerExit()) {
      dialog.setAttribute("data-closing", "");
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 400))
        ]);
      }
      if (!dialog.hasAttribute("data-closing")) return;
      dialog.removeAttribute("data-closing");
    }
    dialog.close();
  }

  function openTrailer(movie) {
    pauseSoundtrack();
    els.trailerTitle.textContent = `${movie.title} (${movie.year}) — Official Trailer`;
    els.trailerCaption.textContent = movie.vibe;
    els.trailerYtLink.href = `https://www.youtube.com/watch?v=${movie.youtubeId}`;

    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${movie.youtubeId}?autoplay=1&rel=0`;
    iframe.title = `${movie.title} official trailer`;
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;

    els.trailerFrameWrap.replaceChildren(iframe);
    els.trailerDialog.showModal();
  }

  function burstConfetti() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const colors = ["#ff3e9d", "#36e2f5", "#f4b942", "#4be39c", "#fff6e5"];
    els.confettiLayer.innerHTML = "";
    for (let i = 0; i < 42; i += 1) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.animationDelay = `${Math.random() * 0.35}s`;
      piece.style.setProperty("--drift", `${(Math.random() - 0.5) * 180}px`);
      els.confettiLayer.appendChild(piece);
    }
    setTimeout(() => {
      els.confettiLayer.innerHTML = "";
    }, 2200);
  }

  function showResultBanner(message, isWarning = false) {
    els.submitStatus.hidden = false;
    els.submitStatus.classList.toggle("is-warning", isWarning);
    els.submitStatusMsg.textContent = message;
    updateWhatsAppHref();
  }

  async function handleRsvpSubmit(event) {
    event.preventDefault();
    const day = getActiveDay();
    const plan = cfg.plans[state.planId];
    const movie = getActiveMovieTitle();

    els.submitBtn.disabled = true;
    els.submitBtnText.textContent = "Sending to Abdel...";

    const payload = {
      _subject: `Natalie picked ${day.label} (${plan.title})! 💌`,
      _template: "table",
      _captcha: "false",
      From: cfg.recipientName,
      To: cfg.senderName,
      Day: `${day.label} (${day.spanishTag})`,
      Main_Plan: plan.title,
      Movie_Pick: state.planId === "horror" || state.includeBoth ? movie : "Market only",
      Combo_Both: state.includeBoth ? "Yes (Pink Christmas + Horror & Chocolate)" : "No",
      Natalie_Note: state.note.trim() || "(no extra note)"
    };

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(cfg.recipientEmail)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify(payload)
        }
      );

      const data = await response.json().catch(() => ({}));
      const ok = response.ok && (data.success === true || data.success === "true");

      if (ok) {
        state.submitted = true;
        persist();
        burstConfetti();
        showResultBanner(
          `Locked in & emailed to ${cfg.senderName}! 🎉 You can also tap WhatsApp below to brag about your pick.`
        );
      } else {
        const detail = typeof data.message === "string" && data.message ? ` (${data.message})` : "";
        showResultBanner(
          `Your pass is saved here${detail} — tap "Send via WhatsApp" or "Copy summary" so ${cfg.senderName} gets it right away!`,
          true
        );
      }
    } catch {
      showResultBanner(
        `Couldn't reach the email service right now, but your plan is locked! Tap "Send via WhatsApp" or "Copy summary" below.`,
        true
      );
    } finally {
      els.submitBtn.disabled = false;
      els.submitBtnText.textContent = state.submitted ? "Update & resend to Abdel" : "Send my answer to Abdel";
    }
  }

  /* Event bindings */
  for (const btn of els.dayButtons) {
    btn.addEventListener("click", () => {
      state.dayId = btn.dataset.day;
      renderAll();
    });
  }

  for (const btn of els.planButtons) {
    btn.addEventListener("click", () => {
      state.planId = btn.dataset.plan;
      renderAll();
      const targetId = state.planId === "market" ? "market-section" : "horror-section";
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  els.lockJumpBtn.addEventListener("click", () => {
    document.getElementById("rsvp-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  els.dodgeBtn.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse") dodgeButton();
  });

  els.dodgeBtn.addEventListener("click", () => {
    if (state.dodges < 3) {
      dodgeButton();
    } else {
      revealSadSticker();
    }
  });

  els.dodgeBtn.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      revealSadSticker();
    }
  });

  els.forgiveBtn.addEventListener("click", () => {
    els.sadCard.hidden = true;
    state.dodges = 0;
    els.dodgeBtn.textContent = "No puedo / Not free 🙈";
    document.getElementById("day-heading")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  els.customMovieInput.addEventListener("input", (e) => {
    state.customMovie = e.target.value;
    if (state.customMovie.trim()) state.planId = "horror";
    renderAll();
  });

  els.comboCheckbox.addEventListener("change", (e) => {
    state.includeBoth = e.target.checked;
    renderAll();
  });

  els.noteInput.addEventListener("input", (e) => {
    state.note = e.target.value;
    updateWhatsAppHref();
    persist();
  });

  els.rsvpForm.addEventListener("submit", handleRsvpSubmit);

  els.copyPlanBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(buildPlainSummary());
      els.copyBtnText.innerHTML = `${CHECK_ICON}<span>Copied</span>`;
      setTimeout(() => {
        els.copyBtnText.textContent = "Copy summary";
      }, 2200);
    } catch {
      els.copyBtnText.textContent = "Select & copy above";
    }
  });

  els.resetRsvpBtn.addEventListener("click", () => {
    state.submitted = false;
    els.submitStatus.hidden = true;
    els.submitBtnText.textContent = "Send my answer to Abdel";
    persist();
    document.getElementById("main-console")?.scrollIntoView({ behavior: "smooth" });
  });

  /* Dialog cleanup + progressive closedby="any" fallback for Safari */
  const trailerForm = els.trailerDialog.querySelector("form[method='dialog']");
  if (trailerForm) {
    trailerForm.addEventListener("submit", (event) => {
      event.preventDefault();
      closeTopLayer(els.trailerDialog);
    });
  }

  els.trailerDialog.addEventListener("close", () => {
    els.trailerDialog.returnValue = "";
    els.trailerFrameWrap.replaceChildren();
  });

  els.trailerDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeTopLayer(els.trailerDialog);
  });

  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    els.trailerDialog.addEventListener("pointerdown", (e) => {
      pressedOutside = outside(e, els.trailerDialog);
    });
    els.trailerDialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && outside(e, els.trailerDialog)) {
        closeTopLayer(els.trailerDialog);
      }
    });
  }

  function pauseSoundtrack() {
    if (els.vibeAudio && !els.vibeAudio.paused) {
      els.vibeAudio.pause();
    }
    if (els.soundBtn) {
      els.soundBtn.setAttribute("aria-pressed", "false");
    }
    if (els.soundBtnLabel) {
      els.soundBtnLabel.textContent = cfg.soundtrack?.label || "Mi Pan Su Su Sum";
    }
  }

  async function toggleSoundtrack() {
    if (!els.vibeAudio) return;
    if (cfg.soundtrack?.src && !els.vibeAudio.getAttribute("src")) {
      els.vibeAudio.src = cfg.soundtrack.src;
    }
    if (els.vibeAudio.paused) {
      els.vibeAudio.volume = 0.65;
      try {
        await els.vibeAudio.play();
        els.soundBtn?.setAttribute("aria-pressed", "true");
        if (els.soundBtnLabel) els.soundBtnLabel.textContent = "Pause Mi Pan ⏸";
      } catch {
        if (els.soundBtnLabel) els.soundBtnLabel.textContent = "Tap again to play";
      }
    } else {
      pauseSoundtrack();
    }
  }

  if (els.soundBtn) {
    els.soundBtn.addEventListener("click", toggleSoundtrack);
  }

  restoreSaved();
  updateCountdown();
  setInterval(updateCountdown, 60000);
  renderAll();

  if (state.submitted) {
    els.submitBtnText.textContent = "Update & resend to Abdel";
    showResultBanner(
      `Welcome back! Your previous plan (${getActiveDay().label} · ${cfg.plans[state.planId].title}) is saved below.`
    );
  }
})();
