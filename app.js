(() => {
  const cfg = window.INVITE_CONFIG;
  if (!cfg) return;

  const STORAGE_KEY = "abdel-nathaly-story-2026";
  let celebratePrewarmStarted = false;
  let resumeSparkles = null;

  const state = {
    step: 0,
    step1Revealed: false,
    frontPlan: "horror",
    dayId: "saturday",
    planId: "horror",
    combo: false,
    notFree: false,
    movieTitle: cfg.movies[0].title,
    note: "",
    dodges: 0,
    submitted: false
  };

  const els = {
    steps: [...document.querySelectorAll(".step")],
    dots: [...document.querySelectorAll(".dot")],
    backBtn: document.getElementById("back-btn"),
    soundBtn: document.getElementById("sound-toggle-btn"),
    soundLabel: document.getElementById("sound-toggle-label"),
    welcomeVideo: document.getElementById("welcome-video"),
    tapOverlay: document.getElementById("story-tap-overlay"),
    step1Choices: document.getElementById("step1-choices"),
    dayChoices: document.getElementById("day-choices"),
    dodgeBtn: document.getElementById("dodge-btn"),
    dodgeZone: document.getElementById("dodge-zone"),
    nopeStage: document.getElementById("nope-stage"),
    nopeVideo: document.getElementById("nope-video"),
    nopeEndOverlay: document.getElementById("nope-end-overlay"),
    nopeOkBtn: document.getElementById("nope-ok-btn"),
    nopeConfirmBtn: document.getElementById("nope-confirm-btn"),
    chosenDayLabel: document.getElementById("chosen-day-label"),
    planCards: document.getElementById("plan-cards"),
    deckSwapBtn: document.getElementById("deck-swap-btn"),
    comboBtn: document.getElementById("combo-btn"),
    movieGrid: document.getElementById("movie-grid"),
    customMovieForm: document.getElementById("custom-movie-form"),
    customMovieInput: document.getElementById("custom-movie-input"),
    confirmView: document.getElementById("confirm-view"),
    step4Title: document.getElementById("step4-title"),
    confirmSummaryLine: document.getElementById("confirm-summary-line"),
    confirmForm: document.getElementById("confirm-form"),
    noteInput: document.getElementById("note-input"),
    confirmBtn: document.getElementById("confirm-btn"),
    confirmBtnText: document.getElementById("confirm-btn-text"),
    celebrateView: document.getElementById("celebrate-view"),
    celebrateVideo: document.getElementById("celebrate-video"),
    celebrateTitle: document.getElementById("celebrate-title"),
    celebrateMsg: document.getElementById("celebrate-message"),
    celebrateWaLink: document.getElementById("celebrate-wa-link"),
    celebrateCopyBtn: document.getElementById("celebrate-copy-btn"),
    startOverBtn: document.getElementById("start-over-btn"),
    celebrateAudio: document.getElementById("celebrate-audio"),
    confettiLayer: document.getElementById("confetti-layer"),
    sparkleCanvas: document.getElementById("sparkle-canvas")
  };

  /* Ambient starlight particles (aurora background) */
  function initSparkles() {
    const canvas = els.sparkleCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    const particles = Array.from({ length: 34 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1 + Math.random() * 2,
      speed: 0.00018 + Math.random() * 0.00032,
      alpha: 0.18 + Math.random() * 0.42,
      hue: Math.random() > 0.35 ? "255, 138, 184" : "247, 197, 114"
    }));

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    let rafId = null;

    function draw() {
      if (document.body.classList.contains("is-story-mode")) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        if (!reduced) {
          p.y -= p.speed;
          if (p.y < -0.02) {
            p.y = 1.02;
            p.x = Math.random();
          }
        }
        ctx.beginPath();
        ctx.arc(p.x * width, p.y * height, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`;
        ctx.fill();
      }
      if (!reduced) {
        rafId = requestAnimationFrame(draw);
      }
    }

    resumeSparkles = () => {
      if (!reduced && !rafId && !document.body.classList.contains("is-story-mode")) {
        rafId = requestAnimationFrame(draw);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    draw();
  }

  function syncStoryModeClass() {
    const isStory =
      state.step === 0 ||
      state.step === "nope" ||
      (state.step === 3 && state.submitted);
    document.body.classList.toggle("is-story-mode", isStory);
    if (!isStory && resumeSparkles) resumeSparkles();
  }

  function syncAmbientVideos() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!els.welcomeVideo) return;
    if (reduced) {
      els.welcomeVideo.removeAttribute("autoplay");
      els.welcomeVideo.pause();
      return;
    }
    if (state.step === 0) {
      els.welcomeVideo.muted = true;
      els.welcomeVideo.play().catch(() => {});
    } else {
      els.welcomeVideo.pause();
    }
  }

  function syncSoundButton() {
    if (state.step === "nope") {
      els.soundBtn.hidden = false;
      els.soundLabel.textContent = els.nopeVideo.muted ? "Sound on 🔊" : "Mute 🔇";
      return;
    }
    if (state.step === 3 && state.submitted && !state.notFree) {
      els.soundBtn.hidden = false;
      els.soundLabel.textContent = els.celebrateAudio.paused ? "Play sound 🔊" : "Pause sound";
      return;
    }
    els.soundBtn.hidden = true;
  }

  /* Directional View Transitions navigation */
  function goToStep(nextStep, direction = "forward", onDomVisible) {
    const apply = () => {
      state.step = nextStep;
      const dotIndex = nextStep === "nope" ? 0 : Number(nextStep);
      for (const sec of els.steps) {
        const rawStep = sec.dataset.step;
        const active = rawStep === String(nextStep);
        sec.hidden = !active;
        sec.classList.toggle("is-active", active);
      }
      for (const dot of els.dots) {
        const idx = Number(dot.dataset.dot);
        dot.classList.toggle("is-active", idx === dotIndex);
        dot.classList.toggle("is-done", idx < dotIndex);
      }
      els.backBtn.hidden = nextStep === 0 || (nextStep === 3 && state.submitted);
      renderCurrentStep();
      syncStoryModeClass();
      syncAmbientVideos();
      syncSoundButton();
      if (onDomVisible) onDomVisible();
      window.scrollTo({ top: 0, behavior: "instant" });
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced && document.startViewTransition) {
      try {
        return document.startViewTransition({ update: apply, types: [direction] });
      } catch {
        return document.startViewTransition(apply);
      }
    }
    apply();
    return null;
  }

  function getActiveDay() {
    return cfg.days.find((d) => d.id === state.dayId) || cfg.days[1];
  }

  /* Clean ASCII-safe WhatsApp text (prevents ? character glitches on iOS WhatsApp) */
  function buildSummaryText() {
    if (state.notFree) {
      const lines = [
        `Hey ${cfg.senderName}! I'm not free this weekend (Dec 18-20).`
      ];
      if (state.note.trim()) {
        lines.push(`Note: "${state.note.trim()}"`);
      }
      return lines.join("\n");
    }

    const day = getActiveDay();
    const planText = state.combo
      ? "Pink Christmas Market + Horror Movie & Chocolate"
      : cfg.plans[state.planId].title;
    const lines = [
      `Hey ${cfg.senderName}! I picked our weekend plan:`,
      `${day.title}, ${day.date} - ${planText}`
    ];
    if (state.planId === "horror" || state.combo) {
      lines.push(`Movie: ${state.movieTitle}`);
    }
    if (state.note.trim()) {
      lines.push(`Note: "${state.note.trim()}"`);
    }
    return lines.join("\n");
  }

  function buildWhatsAppUrl() {
    const text = encodeURIComponent(buildSummaryText());
    return cfg.whatsappNumber
      ? `https://wa.me/${cfg.whatsappNumber}?text=${text}`
      : `https://wa.me/?text=${text}`;
  }

  function prewarmFinaleMedia() {
    if (celebratePrewarmStarted) return;
    celebratePrewarmStarted = true;
    // Warm HTTP cache natively without creating a blob IPC copy on iOS WebKit
    fetch(cfg.media.celebrateVideo).catch(() => {});
  }

  function revealStep1Choices() {
    if (state.step1Revealed) return;
    state.step1Revealed = true;
    els.tapOverlay.hidden = true;
    els.step1Choices.hidden = false;
    prewarmFinaleMedia();
  }

  function renderDays() {
    els.dayChoices.innerHTML = "";
    for (const day of cfg.days) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "day-btn";
      btn.innerHTML = `<strong>${day.title}</strong><span>${day.date}</span><small>${day.note}</small>`;
      btn.addEventListener("click", () => {
        state.dayId = day.id;
        state.notFree = false;
        goToStep(1, "forward");
      });
      els.dayChoices.appendChild(btn);
    }
  }

  /* Two stacked cards behind each other + tap/swipe swap */
  let suppressDeckClick = false;

  function syncDeckPositions() {
    const cards = [...els.planCards.querySelectorAll(".plan-card")];
    for (const card of cards) {
      const isFront = card.dataset.planId === state.frontPlan;
      card.dataset.pos = isFront ? "front" : "back";
      card.setAttribute("aria-label", isFront
        ? `Pick ${cfg.plans[card.dataset.planId].title}`
        : `Bring ${cfg.plans[card.dataset.planId].title} to the front`
      );
    }
    const nextPlanKey = state.frontPlan === "horror" ? "market" : "horror";
    const numLabel = state.frontPlan === "horror" ? "1/2" : "2/2";
    els.deckSwapBtn.textContent = `See ${cfg.plans[nextPlanKey].title} (${numLabel}) ↻`;
  }

  function swapDeckCards() {
    const frontCard = els.planCards.querySelector('[data-pos="front"]');
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (frontCard && !reduced) {
      frontCard.classList.add("is-flicking");
      setTimeout(() => frontCard.classList.remove("is-flicking"), 140);
    }
    state.frontPlan = state.frontPlan === "horror" ? "market" : "horror";
    syncDeckPositions();
  }

  function renderPlans() {
    els.planCards.innerHTML = "";
    for (const key of ["horror", "market"]) {
      const plan = cfg.plans[key];
      const w = key === "horror" ? 960 : 1200;
      const h = key === "horror" ? 1280 : 900;
      const card = document.createElement("button");
      card.type = "button";
      card.className = "plan-card";
      card.dataset.planId = plan.id;
      card.innerHTML = `
        <div class="plan-photo">
          <img src="${plan.image}" alt="${plan.imageAlt}" width="${w}" height="${h}">
        </div>
        <h2>${plan.title}</h2>
        <p>${plan.subtitle}</p>
        <span class="card-cta-pill">Pick this plan ✨</span>
      `;
      card.addEventListener("click", () => {
        if (suppressDeckClick) return;
        if (card.dataset.pos === "back") {
          swapDeckCards();
          return;
        }
        state.planId = plan.id;
        state.combo = false;
        state.notFree = false;
        goToStep(plan.id === "horror" ? 2 : 3, "forward");
      });
      els.planCards.appendChild(card);
    }

    // Horizontal swipe gesture to flick front card to back
    let downX = 0;
    let downY = 0;
    let tracking = false;
    els.planCards.addEventListener("pointerdown", (e) => {
      downX = e.clientX;
      downY = e.clientY;
      tracking = true;
    });
    els.planCards.addEventListener("pointerup", (e) => {
      if (!tracking) return;
      tracking = false;
      const dx = e.clientX - downX;
      const dy = e.clientY - downY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        suppressDeckClick = true;
        swapDeckCards();
        setTimeout(() => { suppressDeckClick = false; }, 120);
      }
    });
    els.planCards.addEventListener("pointercancel", () => {
      tracking = false;
    });

    syncDeckPositions();
  }

  function renderMovies() {
    els.movieGrid.innerHTML = "";
    for (const movie of cfg.movies) {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "movie-card";
      card.innerHTML = `
        <div class="movie-poster">
          <img src="${movie.poster}" alt="${movie.title} (${movie.year}) poster" width="255" height="380">
        </div>
        <h2>${movie.title}</h2>
        <p>${movie.vibe}</p>
      `;
      card.addEventListener("click", () => {
        state.movieTitle = `${movie.title} (${movie.year})`;
        goToStep(3, "forward");
      });
      els.movieGrid.appendChild(card);
    }
  }

  function renderCurrentStep() {
    const day = getActiveDay();
    els.chosenDayLabel.textContent = `${day.title} (${day.date})`;

    if (state.notFree) {
      els.step4Title.textContent = "Not free this weekend ✨";
      els.confirmSummaryLine.textContent = "I'm not free Dec 18-20 — want to leave a note for Abdel?";
      els.noteInput.placeholder = "Suggest another day or leave a quick note...";
      els.confirmBtnText.textContent = "Send to Abdel ✨";
      if (els.celebrateVideo) {
        if (els.celebrateVideo.getAttribute("src") !== cfg.media.nopeVideo) {
          els.celebrateVideo.setAttribute("src", cfg.media.nopeVideo);
          els.celebrateVideo.setAttribute("poster", cfg.media.nopePoster || "");
          els.celebrateVideo.load();
        }
      }
      els.celebrateTitle.innerHTML = `Got it, <span class="accent">${cfg.recipientName}</span> 💛`;
    } else {
      const planText = state.combo
        ? "Both: Pink Christmas + Horror & Chocolate"
        : cfg.plans[state.planId].title;
      const moviePart =
        state.planId === "horror" || state.combo ? ` - ${state.movieTitle}` : "";
      els.step4Title.textContent = "Our weekend plan ✨";
      els.confirmSummaryLine.textContent = `${day.title}, ${day.date} - ${planText}${moviePart}`;
      els.noteInput.placeholder = "Any note for Abdel? (snack request, time...)";
      els.confirmBtnText.textContent = "I'm coming! Send to Abdel ✨";
      if (els.celebrateVideo) {
        if (els.celebrateVideo.getAttribute("src") !== cfg.media.celebrateVideo) {
          els.celebrateVideo.setAttribute("src", cfg.media.celebrateVideo);
          els.celebrateVideo.setAttribute("poster", cfg.media.celebratePoster || "");
          els.celebrateVideo.load();
        }
      }
      els.celebrateTitle.innerHTML = `YESS! <span class="accent">${cfg.recipientName}</span> is coming!! 🎉`;
    }

    els.celebrateWaLink.href = buildWhatsAppUrl();
    els.noteInput.value = state.note;

    els.confirmView.hidden = state.submitted;
    if (state.submitted) {
      els.celebrateView.classList.remove("is-primed");
      els.celebrateView.hidden = false;
    } else if (state.step === 3 && !state.notFree) {
      // Prime native H.264 decoder while she reviews Our weekend plan (before tap!)
      els.celebrateView.hidden = false;
      els.celebrateView.classList.add("is-primed");
      if (els.celebrateVideo && els.celebrateVideo.readyState === 0) {
        els.celebrateVideo.load();
      }
    } else {
      els.celebrateView.classList.remove("is-primed");
      els.celebrateView.hidden = true;
    }
  }

  /* Sneaky "I'm not free" 3-dodge -> full-screen Pepe meme video */
  const dodgeTexts = ["Wait, really? 👀", "Nope, try again 😜", "Wait... watch this 🥺"];

  function handleDodge(fromClick = false) {
    if (state.dodges >= 3) {
      openFullScreenNope(fromClick);
      return;
    }
    state.dodges += 1;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) {
      const zone = els.dodgeZone.getBoundingClientRect();
      const maxX = Math.max(28, Math.min(90, zone.width * 0.3));
      const dx = (state.dodges % 2 === 1 ? -1 : 1) * maxX;
      const dy = state.dodges === 2 ? -8 : 6;
      const rot = (state.dodges % 2 === 1 ? -1 : 1) * 5;
      els.dodgeBtn.style.setProperty("--dx", `${dx}px`);
      els.dodgeBtn.style.setProperty("--dy", `${dy}px`);
      els.dodgeBtn.style.setProperty("--drot", `${rot}deg`);
    }
    els.dodgeBtn.textContent = dodgeTexts[state.dodges - 1];
    if (state.dodges >= 3) {
      openFullScreenNope(fromClick);
    }
  }

  function resetDodgeBtn() {
    state.dodges = 0;
    els.dodgeBtn.textContent = "I'm not free 🙈";
    els.dodgeBtn.style.setProperty("--dx", "0px");
    els.dodgeBtn.style.setProperty("--dy", "0px");
    els.dodgeBtn.style.setProperty("--drot", "0deg");
  }

  function stopNopeVideo() {
    if (!els.nopeVideo) return;
    els.nopeVideo.pause();
    els.nopeVideo.muted = true;
  }

  function openFullScreenNope(fromClick = false) {
    els.nopeEndOverlay.hidden = true;
    goToStep("nope", "forward");
    if (!els.nopeVideo) {
      els.nopeEndOverlay.hidden = false;
      return;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      els.nopeVideo.muted = true;
      els.nopeEndOverlay.hidden = false;
      syncSoundButton();
      return;
    }

    els.nopeVideo.currentTime = 0;
    if (fromClick) {
      els.nopeVideo.muted = false;
      syncSoundButton();
      els.nopeVideo.play()
        .then(syncSoundButton)
        .catch(() => {
          els.nopeVideo.muted = true;
          syncSoundButton();
          els.nopeVideo.play().catch(() => {
            els.nopeEndOverlay.hidden = false;
          });
        });
    } else {
      els.nopeVideo.muted = true;
      syncSoundButton();
      els.nopeVideo.play().catch(() => {
        els.nopeEndOverlay.hidden = false;
      });
    }
  }

  function burstConfetti() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const colors = ["#ff6b9d", "#f7c572", "#fff7f2", "#c084fc"];
    els.confettiLayer.innerHTML = "";
    for (let i = 0; i < 22; i += 1) {
      const el = document.createElement("span");
      el.className = "confetti-piece";
      el.style.left = `${Math.random() * 100}%`;
      el.style.backgroundColor = colors[i % colors.length];
      el.style.animationDelay = `${Math.random() * 0.28}s`;
      el.style.setProperty("--drift", `${(Math.random() - 0.5) * 160}px`);
      els.confettiLayer.appendChild(el);
    }
    setTimeout(() => {
      els.confettiLayer.innerHTML = "";
    }, 2200);
  }

  function stopCelebrationAudio() {
    if (els.celebrateAudio && !els.celebrateAudio.paused) {
      els.celebrateAudio.pause();
    }
    syncSoundButton();
  }

  function revealStep4CelebrateDirect() {
    state.step = 3;
    els.backBtn.hidden = true;
    els.confirmView.hidden = true;
    els.celebrateView.classList.remove("is-primed");
    els.celebrateView.hidden = false;
    renderCurrentStep();
    syncStoryModeClass();
    syncSoundButton();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function syncPlayCelebration() {
    const video = els.celebrateVideo;
    const audio = els.celebrateAudio;
    if (!video || !audio) {
      revealStep4CelebrateDirect();
      return;
    }

    // Reveal directly WITHOUT ViewTransition snapshot so WebKit doesn't freeze live video layers
    revealStep4CelebrateDirect();

    audio.volume = 0.78;
    video.muted = true;
    video.currentTime = 0;

    if (video.readyState >= 3) {
      video.play().catch(() => {});
      audio.currentTime = 0;
      audio.play().then(syncSoundButton).catch(syncSoundButton);
      setTimeout(burstConfetti, 180);
      return;
    }

    let videoPlayingStarted = false;
    let audioUnlocked = false;
    const startBoth = () => {
      if (videoPlayingStarted) return;
      videoPlayingStarted = true;
      if (audioUnlocked || video.readyState >= 3) {
        audio.currentTime = 0;
        audio.play().then(syncSoundButton).catch(syncSoundButton);
      }
      setTimeout(burstConfetti, 180);
    };

    audio.currentTime = 0;
    audio.play()
      .then(() => {
        audioUnlocked = true;
        if (!videoPlayingStarted) {
          audio.pause();
          audio.currentTime = 0;
        }
        syncSoundButton();
      })
      .catch(syncSoundButton);

    video.addEventListener("playing", startBoth, { once: true });
    setTimeout(startBoth, 1400);
    video.play().catch(() => startBoth());
  }

  async function submitPlan(event) {
    event.preventDefault();
    const day = getActiveDay();
    const planText = state.notFree
      ? "Not free this weekend"
      : state.combo
        ? "Both: Pink Christmas + Horror & Chocolate"
        : cfg.plans[state.planId].title;

    els.confirmBtn.disabled = true;
    els.confirmBtnText.textContent = "Sending to Abdel...";

    const payload = state.notFree
      ? {
          _subject: "Nathaly isn't free this weekend (Dec 18-20) 🙈",
          _template: "table",
          _captcha: "false",
          From: cfg.recipientName,
          To: cfg.senderName,
          Availability: "Not free Dec 18-20",
          Note: state.note.trim() || "(no extra note)"
        }
      : {
          _subject: `Nathaly is coming on ${day.title} (${day.date})! 🎉`,
          _template: "table",
          _captcha: "false",
          From: cfg.recipientName,
          To: cfg.senderName,
          Day: `${day.title}, ${day.date}`,
          Plan: planText,
          Movie: state.planId === "horror" || state.combo ? state.movieTitle : "Market only",
          Note: state.note.trim() || "(no extra note)"
        };

    state.submitted = true;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors
    }

    if (state.notFree) {
      revealStep4CelebrateDirect();
      if (els.celebrateVideo) {
        els.celebrateVideo.muted = true;
        els.celebrateVideo.play().catch(() => {});
      }
    } else {
      syncPlayCelebration();
    }

    const isLocalHost = ["localhost", "127.0.0.1"].includes(window.location.hostname);
    if (isLocalHost) {
      els.celebrateMsg.textContent = state.notFree
        ? `Ready! Tap WhatsApp below to let ${cfg.senderName} know.`
        : `Ready for ${day.title}! Tap WhatsApp below to tell ${cfg.senderName} 🎉`;
      els.confirmBtn.disabled = false;
      els.confirmBtnText.textContent = state.notFree
        ? "Send to Abdel ✨"
        : "I'm coming! Send to Abdel ✨";
      return;
    }

    try {
      const res = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(cfg.recipientEmail)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload)
        }
      );
      const data = await res.json().catch(() => ({}));
      if (res.ok && (data.success === true || data.success === "true")) {
        els.celebrateMsg.textContent = state.notFree
          ? `Sent to ${cfg.senderName}! Tap WhatsApp below if you want to chat.`
          : `Sent to ${cfg.senderName}'s inbox! Now tell him on WhatsApp for ${day.title} 🎉`;
      } else {
        els.celebrateMsg.textContent = state.notFree
          ? `Tap WhatsApp below to let ${cfg.senderName} know directly.`
          : `Plan locked for ${day.title}! Tap WhatsApp below to tell ${cfg.senderName}.`;
      }
    } catch {
      els.celebrateMsg.textContent = state.notFree
        ? `Tap WhatsApp below to let ${cfg.senderName} know directly.`
        : `Plan locked for ${day.title}! Tap WhatsApp below to tell ${cfg.senderName}.`;
    } finally {
      els.confirmBtn.disabled = false;
      els.confirmBtnText.textContent = state.notFree
        ? "Send to Abdel ✨"
        : "I'm coming! Send to Abdel ✨";
    }
  }

  /* Event listeners */
  els.tapOverlay.addEventListener("click", revealStep1Choices);

  els.backBtn.addEventListener("click", () => {
    if (state.step === "nope") {
      stopNopeVideo();
      resetDodgeBtn();
      goToStep(0, "backward");
    } else if (state.step === 3 && state.notFree) {
      state.notFree = false;
      resetDodgeBtn();
      goToStep(0, "backward");
    } else if (state.step === 3 && (state.planId === "market" && !state.combo)) {
      goToStep(1, "backward");
    } else if (typeof state.step === "number" && state.step > 0) {
      goToStep(state.step - 1, "backward");
    }
  });

  els.dodgeBtn.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse") handleDodge(false);
  });

  els.dodgeBtn.addEventListener("click", () => handleDodge(true));

  els.nopeVideo.addEventListener("ended", () => {
    els.nopeEndOverlay.hidden = false;
  });

  els.nopeVideo.addEventListener("error", () => {
    els.nopeEndOverlay.hidden = false;
  });

  els.nopeOkBtn.addEventListener("click", () => {
    stopNopeVideo();
    resetDodgeBtn();
    state.step1Revealed = true;
    els.tapOverlay.hidden = true;
    els.step1Choices.hidden = false;
    goToStep(0, "backward");
  });

  els.nopeConfirmBtn.addEventListener("click", () => {
    if (!state.notFree) state.note = "";
    stopNopeVideo();
    state.notFree = true;
    state.submitted = false;
    goToStep(3, "forward");
  });

  els.deckSwapBtn.addEventListener("click", swapDeckCards);

  els.comboBtn.addEventListener("click", () => {
    state.combo = true;
    state.planId = "horror";
    state.notFree = false;
    goToStep(2, "forward");
  });

  els.customMovieForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const custom = els.customMovieInput.value.trim();
    if (!custom) return;
    state.movieTitle = custom;
    goToStep(3, "forward");
  });

  els.noteInput.addEventListener("input", (e) => {
    state.note = e.target.value;
    els.celebrateWaLink.href = buildWhatsAppUrl();
  });

  els.confirmForm.addEventListener("submit", submitPlan);

  async function copySummary(btn) {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      const orig = btn.textContent;
      btn.textContent = "Copied!";
      setTimeout(() => {
        btn.textContent = orig;
      }, 2000);
    } catch {
      btn.textContent = "Select & copy";
    }
  }

  els.celebrateCopyBtn.addEventListener("click", () => copySummary(els.celebrateCopyBtn));

  els.soundBtn.addEventListener("click", () => {
    if (state.step === "nope") {
      els.nopeVideo.muted = !els.nopeVideo.muted;
      if (!els.nopeVideo.muted && els.nopeVideo.paused) {
        els.nopeVideo.play().catch(() => {});
      }
      syncSoundButton();
      return;
    }

    const audio = els.celebrateAudio;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
    syncSoundButton();
  });

  els.startOverBtn.addEventListener("click", () => {
    const wasNotFree = state.notFree;
    state.submitted = false;
    state.notFree = false;
    if (wasNotFree) state.note = "";
    resetDodgeBtn();
    stopCelebrationAudio();
    if (els.celebrateVideo) {
      els.celebrateVideo.pause();
    }
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    goToStep(0, "backward");
  });

  renderDays();
  renderPlans();
  renderMovies();
  initSparkles();
  syncStoryModeClass();
  renderCurrentStep();
  syncAmbientVideos();
})();
