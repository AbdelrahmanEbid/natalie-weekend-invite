(() => {
  const cfg = window.INVITE_CONFIG;
  if (!cfg) return;

  const STORAGE_KEY = "abdel-nathaly-weekend-2026";
  const state = {
    step: 0,
    dayId: "saturday",
    planId: "horror",
    combo: false,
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
    dayChoices: document.getElementById("day-choices"),
    dodgeBtn: document.getElementById("dodge-btn"),
    dodgeZone: document.getElementById("dodge-zone"),
    nopeReveal: document.getElementById("nope-reveal"),
    nopeVideo: document.getElementById("nope-video"),
    nopeSoundBtn: document.getElementById("nope-sound-btn"),
    nopeOkBtn: document.getElementById("nope-ok-btn"),
    chosenDayLabel: document.getElementById("chosen-day-label"),
    planCards: document.getElementById("plan-cards"),
    comboBtn: document.getElementById("combo-btn"),
    movieGrid: document.getElementById("movie-grid"),
    customMovieForm: document.getElementById("custom-movie-form"),
    customMovieInput: document.getElementById("custom-movie-input"),
    confirmView: document.getElementById("confirm-view"),
    confirmSummaryLine: document.getElementById("confirm-summary-line"),
    confirmForm: document.getElementById("confirm-form"),
    noteInput: document.getElementById("note-input"),
    confirmBtn: document.getElementById("confirm-btn"),
    confirmBtnText: document.getElementById("confirm-btn-text"),
    waLink: document.getElementById("whatsapp-link"),
    copyBtn: document.getElementById("copy-btn"),
    celebrateView: document.getElementById("celebrate-view"),
    celebrateVideo: document.getElementById("celebrate-video"),
    celebrateMsg: document.getElementById("celebrate-message"),
    celebrateWaLink: document.getElementById("celebrate-wa-link"),
    celebrateCopyBtn: document.getElementById("celebrate-copy-btn"),
    startOverBtn: document.getElementById("start-over-btn"),
    celebrateAudio: document.getElementById("celebrate-audio"),
    confettiLayer: document.getElementById("confetti-layer"),
    sparkleCanvas: document.getElementById("sparkle-canvas")
  };

  /* Ambient floating starlight canvas */
  function initSparkles() {
    const canvas = els.sparkleCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    const particles = Array.from({ length: 38 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1 + Math.random() * 2.1,
      speed: 0.00018 + Math.random() * 0.00035,
      alpha: 0.18 + Math.random() * 0.45,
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

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        if (!prefersReduced) {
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
      if (!prefersReduced) requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    draw();
  }

  /* Directional View Transitions navigation */
  function goToStep(nextStep, direction = "forward") {
    const apply = () => {
      state.step = nextStep;
      for (const sec of els.steps) {
        const active = Number(sec.dataset.step) === nextStep;
        sec.hidden = !active;
        sec.classList.toggle("is-active", active);
      }
      for (const dot of els.dots) {
        const idx = Number(dot.dataset.dot);
        dot.classList.toggle("is-active", idx === nextStep);
        dot.classList.toggle("is-done", idx < nextStep);
      }
      els.backBtn.hidden = nextStep === 0 || (nextStep === 3 && state.submitted);
      renderCurrentStep();
      window.scrollTo({ top: 0, behavior: "instant" });
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced && document.startViewTransition) {
      try {
        document.startViewTransition({ update: apply, types: [direction] });
      } catch {
        document.startViewTransition(apply);
      }
    } else {
      apply();
    }
  }

  function getActiveDay() {
    return cfg.days.find((d) => d.id === state.dayId) || cfg.days[1];
  }

  function buildSummaryText() {
    const day = getActiveDay();
    const planText = state.combo
      ? "Pink Christmas Market + Horror Movie & Chocolate"
      : cfg.plans[state.planId].title;
    const moviePart =
      state.planId === "horror" || state.combo ? ` · Movie: ${state.movieTitle}` : "";
    const notePart = state.note.trim() ? `\nNote: "${state.note.trim()}"` : "";
    return `Hey ${cfg.senderName}! I picked our weekend plan ✨\n${day.title}, ${day.date} · ${planText}${moviePart}${notePart}`;
  }

  function buildWhatsAppUrl() {
    const text = encodeURIComponent(buildSummaryText());
    return cfg.whatsappNumber
      ? `https://wa.me/${cfg.whatsappNumber}?text=${text}`
      : `https://wa.me/?text=${text}`;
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
        els.nopeReveal.hidden = true;
        if (els.nopeVideo) els.nopeVideo.muted = true;
        goToStep(1, "forward");
      });
      els.dayChoices.appendChild(btn);
    }
  }

  function renderPlans() {
    els.planCards.innerHTML = "";
    for (const key of ["horror", "market"]) {
      const plan = cfg.plans[key];
      const card = document.createElement("button");
      card.type = "button";
      card.className = "plan-card";
      card.innerHTML = `
        <div class="plan-photo">
          <img src="${plan.image}" alt="${plan.imageAlt}">
        </div>
        <h2>${plan.title}</h2>
        <p>${plan.subtitle}</p>
      `;
      card.addEventListener("click", () => {
        state.planId = plan.id;
        state.combo = false;
        if (plan.id === "horror") {
          goToStep(2, "forward");
        } else {
          goToStep(3, "forward");
        }
      });
      els.planCards.appendChild(card);
    }
  }

  function renderMovies() {
    els.movieGrid.innerHTML = "";
    for (const movie of cfg.movies) {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "movie-card";
      card.innerHTML = `
        <div class="movie-poster">
          <img src="${movie.poster}" alt="${movie.title} (${movie.year}) poster">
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

    const planText = state.combo
      ? "Both: Pink Christmas + Horror & Chocolate"
      : cfg.plans[state.planId].title;
    const moviePart =
      state.planId === "horror" || state.combo ? ` · ${state.movieTitle}` : "";
    els.confirmSummaryLine.textContent = `${day.title}, ${day.date} · ${planText}${moviePart}`;

    const waHref = buildWhatsAppUrl();
    els.waLink.href = waHref;
    els.celebrateWaLink.href = waHref;
    els.noteInput.value = state.note;

    els.confirmView.hidden = state.submitted;
    els.celebrateView.hidden = !state.submitted;
  }

  /* Sneaky "I'm not free" dodge + bunny kiss reveal */
  const dodgeTexts = ["Wait, really? 👀", "Nope, try again 😜", "Look at this face 🥺"];

  function handleDodge() {
    if (state.dodges >= 3) {
      showNopeReveal();
      return;
    }
    state.dodges += 1;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) {
      const zone = els.dodgeZone.getBoundingClientRect();
      const maxX = Math.max(30, Math.min(95, zone.width * 0.34));
      const dx = (state.dodges % 2 === 1 ? -1 : 1) * maxX;
      const dy = state.dodges === 2 ? -10 : 8;
      const rot = (state.dodges % 2 === 1 ? -1 : 1) * 5;
      els.dodgeBtn.style.setProperty("--dx", `${dx}px`);
      els.dodgeBtn.style.setProperty("--dy", `${dy}px`);
      els.dodgeBtn.style.setProperty("--drot", `${rot}deg`);
    }
    els.dodgeBtn.textContent = dodgeTexts[state.dodges - 1];
    if (state.dodges >= 3) {
      showNopeReveal();
    }
  }

  function showNopeReveal() {
    els.dodgeBtn.style.setProperty("--dx", "0px");
    els.dodgeBtn.style.setProperty("--dy", "0px");
    els.dodgeBtn.style.setProperty("--drot", "0deg");
    els.nopeReveal.hidden = false;
    els.nopeVideo?.play().catch(() => {});
  }

  function burstConfetti() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const colors = ["#ff6b9d", "#f7c572", "#fff7f2", "#c084fc"];
    els.confettiLayer.innerHTML = "";
    for (let i = 0; i < 42; i += 1) {
      const el = document.createElement("span");
      el.className = "confetti-piece";
      el.style.left = `${Math.random() * 100}%`;
      el.style.backgroundColor = colors[i % colors.length];
      el.style.animationDelay = `${Math.random() * 0.35}s`;
      el.style.setProperty("--drift", `${(Math.random() - 0.5) * 180}px`);
      els.confettiLayer.appendChild(el);
    }
    setTimeout(() => {
      els.confettiLayer.innerHTML = "";
    }, 2200);
  }

  function playCelebrationAudio() {
    const audio = els.celebrateAudio;
    if (!audio) return;
    audio.currentTime = 0;
    audio.volume = 0.72;
    audio.play()
      .then(() => {
        els.soundBtn.hidden = false;
        els.soundLabel.textContent = "Pause sound";
      })
      .catch(() => {
        els.soundBtn.hidden = false;
        els.soundLabel.textContent = "Play sound 🔊";
      });
  }

  function stopCelebrationAudio() {
    if (els.celebrateAudio && !els.celebrateAudio.paused) {
      els.celebrateAudio.pause();
    }
    els.soundBtn.hidden = true;
  }

  async function submitPlan(event) {
    event.preventDefault();
    const day = getActiveDay();
    const planText = state.combo
      ? "Both: Pink Christmas + Horror & Chocolate"
      : cfg.plans[state.planId].title;

    els.confirmBtn.disabled = true;
    els.confirmBtnText.textContent = "Sending to Abdel...";

    // Play the funny Mi Pan Su Su Sum clip immediately on her confirmation click!
    playCelebrationAudio();

    const payload = {
      _subject: `Nathaly said YES for ${day.title} (${day.date})! 💌`,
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

    burstConfetti();
    goToStep(3, "forward");
    els.celebrateVideo?.play().catch(() => {});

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
        els.celebrateMsg.textContent = `Sent to ${cfg.senderName}'s inbox! See you ${day.title}, ${day.date} 💕`;
      } else {
        els.celebrateMsg.textContent = `Your plan for ${day.title} is locked! Tap WhatsApp below so ${cfg.senderName} sees it right away.`;
      }
    } catch {
      els.celebrateMsg.textContent = `Your plan for ${day.title} is locked! Tap WhatsApp below so ${cfg.senderName} sees it right away.`;
    } finally {
      els.confirmBtn.disabled = false;
      els.confirmBtnText.textContent = "I'm coming! Send to Abdel 💌";
    }
  }

  /* Event listeners */
  els.backBtn.addEventListener("click", () => {
    if (state.step === 3 && (state.planId === "market" && !state.combo)) {
      goToStep(1, "backward");
    } else if (state.step > 0) {
      goToStep(state.step - 1, "backward");
    }
  });

  els.dodgeBtn.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse") handleDodge();
  });

  els.dodgeBtn.addEventListener("click", handleDodge);

  els.nopeSoundBtn.addEventListener("click", () => {
    if (!els.nopeVideo) return;
    els.nopeVideo.muted = !els.nopeVideo.muted;
    els.nopeSoundBtn.textContent = els.nopeVideo.muted ? "Sound on 🔊" : "Mute 🔇";
  });

  els.nopeOkBtn.addEventListener("click", () => {
    els.nopeReveal.hidden = true;
    if (els.nopeVideo) els.nopeVideo.muted = true;
    state.dodges = 0;
    els.dodgeBtn.textContent = "I'm not free 🙈";
  });

  els.comboBtn.addEventListener("click", () => {
    state.combo = true;
    state.planId = "horror";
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
    els.waLink.href = buildWhatsAppUrl();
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

  els.copyBtn.addEventListener("click", () => copySummary(els.copyBtn));
  els.celebrateCopyBtn.addEventListener("click", () => copySummary(els.celebrateCopyBtn));

  els.soundBtn.addEventListener("click", () => {
    const audio = els.celebrateAudio;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => {});
      els.soundLabel.textContent = "Pause sound";
    } else {
      audio.pause();
      els.soundLabel.textContent = "Play sound 🔊";
    }
  });

  els.celebrateAudio.addEventListener("ended", () => {
    els.soundLabel.textContent = "Replay sound 🔊";
  });

  els.startOverBtn.addEventListener("click", () => {
    state.submitted = false;
    stopCelebrationAudio();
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
  renderCurrentStep();
})();
