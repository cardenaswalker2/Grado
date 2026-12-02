/* ==========================================================================
   CONFIGURACIÓN PRINCIPAL — EDITA AQUÍ TUS TEXTOS Y DATOS
   ========================================================================== */
const CONFIG = {
  // Datos del remitente
  senderName: "Luis Cárdenas",
  senderInitials: "L.C.",

  // Destinatario predeterminado si no se usa ?para=Nombre en la URL
  // Déjalo vacío ("") para usar la frase general.
  defaultRecipient: "",
  defaultGender: "m", // "m" (hombre) o "f" (mujer) por defecto
  fallbackRecipientLabel: "Para alguien que hoy está comenzando una nueva etapa",

  // URL pública de GitHub Pages (se usa para generar enlaces cuando abres index.html en local)
  publicBaseUrl: "https://cardenaswalker2.github.io/Grado/",

  // Fecha y duración de la etapa (se actualiza automáticamente en toda la carta)
  graduationDate: "2 de diciembre",
  schoolYears: "11 años",

  // Música de fondo (coloca tu archivo MP3 en esta ruta)
  musicPath: "assets/musica.mp3",
  musicTitle: "Melodía de Graduación",
  defaultVolume: 0.25, // Volumen suave (0.0 a 1.0) para acompañar la lectura sin distraer

  // Cambia a false si prefieres ocultar el párrafo con mensaje espiritual/religioso
  showReligiousMessage: true,

  // Frases destacadas entre capítulos
  quotes: [
    "“Un día fuiste esa personita que apenas comenzaba a descubrir el mundo. Hoy eres alguien con todo un mundo por conquistar.”",
    "“No tienes que saberlo todo hoy. Solo necesitas atreverte a comenzar.”",
    "“Tu historia no termina con un diploma. Apenas comienza un nuevo capítulo.”",
    "“Recuerda de dónde vienes, pero nunca dejes de descubrir hasta dónde puedes llegar.”",
    "“Lo que hoy parece un final, mañana será uno de tus recuerdos más bonitos.”"
  ]
};

/* ==========================================================================
   INICIALIZACIÓN DE LA EXPERIENCIA
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

  applyConfiguration();
  applyPersonalization();
  initParticles(prefersReducedMotion);

  if (hasFinePointer && !prefersReducedMotion) {
    initTiltAndParallax();
  }

  const audioController = initMusicPlayer();
  const confettiController = initConfetti(prefersReducedMotion);

  initExperienceNavigation(audioController, confettiController);
  initReadingProgress();
  initScrollReveal(confettiController);
  initShareModal();
});

/* ==========================================================================
   1. CONFIGURACIÓN Y PERSONALIZACIÓN
   ========================================================================== */
function applyConfiguration() {
  document.querySelectorAll("[data-config]").forEach((el) => {
    const key = el.getAttribute("data-config");
    if (key && Object.prototype.hasOwnProperty.call(CONFIG, key)) {
      el.textContent = CONFIG[key];
    }
  });

  document.querySelectorAll("[data-quote-index]").forEach((el) => {
    const index = Number(el.getAttribute("data-quote-index"));
    if (Number.isInteger(index) && CONFIG.quotes[index]) {
      el.textContent = CONFIG.quotes[index];
    }
  });

  const religiousEl = document.getElementById("religious-paragraph");
  if (religiousEl) {
    religiousEl.hidden = !CONFIG.showReligiousMessage;
  }

  const musicTitleEl = document.getElementById("music-title");
  if (musicTitleEl && CONFIG.musicTitle) {
    musicTitleEl.textContent = CONFIG.musicTitle;
  }
}

function getRecipientName() {
  const params = new URLSearchParams(window.location.search);
  const rawName = params.get("para") || params.get("nombre") || CONFIG.defaultRecipient;
  if (!rawName) return "";
  return rawName.trim().slice(0, 40);
}

function getRecipientGender() {
  const params = new URLSearchParams(window.location.search);
  const raw = (params.get("g") || params.get("genero") || CONFIG.defaultGender || "m").trim().toLowerCase();
  if (raw === "f" || raw === "mujer" || raw === "femenino") return "f";
  return "m";
}

function applyPersonalization(overrideName, overrideGender) {
  const name = typeof overrideName === "string" ? overrideName.trim().slice(0, 40) : getRecipientName();
  const gender = overrideGender === "f" || overrideGender === "m" ? overrideGender : getRecipientGender();

  const recipientEl = document.getElementById("welcome-recipient");
  const dedicationEl = document.getElementById("welcome-dedication");
  const salutationEl = document.getElementById("letter-salutation");

  if (name) {
    const greetingPrefix = gender === "f" ? "Querida" : "Querido";
    if (recipientEl) recipientEl.textContent = `Para ${name}`;
    if (dedicationEl) {
      dedicationEl.textContent = `${name}, hoy estás cerrando una de las etapas más importantes de tu vida.`;
    }
    if (salutationEl) {
      salutationEl.textContent = `${greetingPrefix} ${name}, en el día de tu grado`;
    }
    document.title = `Una Nueva Etapa — Para ${name}`;
  } else {
    if (recipientEl) recipientEl.textContent = CONFIG.fallbackRecipientLabel;
    if (dedicationEl) {
      dedicationEl.textContent = "Para ti, que hoy estás cerrando una de las etapas más importantes de tu vida.";
    }
    if (salutationEl) {
      salutationEl.textContent = "Para ti, en el día de tu grado";
    }
    document.title = "Una Nueva Etapa — Dedicatoria de Graduación";
  }

  document.querySelectorAll("[data-g-m][data-g-f]").forEach((el) => {
    el.textContent = gender === "f" ? el.getAttribute("data-g-f") : el.getAttribute("data-g-m");
  });
}

/* ==========================================================================
   2. PARTÍCULAS AMBIENTALES BLANCAS Y PLATEADAS
   ========================================================================== */
function initParticles(prefersReducedMotion) {
  const container = document.getElementById("particles-container");
  if (!container || prefersReducedMotion) return;

  const count = window.innerWidth < 640 ? 10 : 18;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < count; i += 1) {
    const dot = document.createElement("span");
    dot.className = "particle";
    const size = 3 + Math.random() * 5;
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.left = `${Math.random() * 100}%`;
    dot.style.top = `${15 + Math.random() * 80}%`;
    dot.style.setProperty("--dur", `${11 + Math.random() * 10}s`);
    dot.style.setProperty("--delay", `${Math.random() * 8}s`);
    dot.style.setProperty("--drift", `${(Math.random() - 0.5) * 36}px`);
    dot.style.setProperty("--max-op", `${0.35 + Math.random() * 0.4}`);
    fragment.appendChild(dot);
  }

  container.appendChild(fragment);
}

/* ==========================================================================
   3. PROFUNDIDAD 3D Y PARALLAX DISCRETO
   ========================================================================== */
function initTiltAndParallax() {
  const tiltElements = document.querySelectorAll("[data-tilt]");

  tiltElements.forEach((el) => {
    const isCap = el.classList.contains("cap-stage");
    const target = isCap ? el.querySelector(".cap-3d") : el;
    if (!target) return;

    const maxDeg = isCap ? 10 : 2.6;

    el.addEventListener("mousemove", (event) => {
      const rect = el.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      const rotateY = (x - 0.5) * (maxDeg * 2);
      const rotateX = (0.5 - y) * (maxDeg * 2);

      target.style.setProperty("--rx", `${rotateX.toFixed(2)}deg`);
      target.style.setProperty("--ry", `${rotateY.toFixed(2)}deg`);
      target.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      target.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    });

    el.addEventListener("mouseleave", () => {
      target.style.setProperty("--rx", "0deg");
      target.style.setProperty("--ry", "0deg");
    });
  });

  const doorway = document.querySelector("[data-parallax]");
  if (doorway) {
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 700);
        doorway.style.transform = `translate3d(0, ${(y * 0.12).toFixed(1)}px, 0)`;
        ticking = false;
      });
    }, { passive: true });
  }
}

/* ==========================================================================
   4. NAVEGACIÓN DE LA EXPERIENCIA
   ========================================================================== */
function initExperienceNavigation(audioController, confettiController) {
  const openBtn = document.getElementById("open-letter-btn");
  const replayBtn = document.getElementById("replay-btn");
  const letterEl = document.getElementById("letter-experience");
  const progressWrap = document.getElementById("reading-progress");

  if (openBtn && letterEl) {
    openBtn.addEventListener("click", () => {
      if (letterEl.hidden) {
        letterEl.hidden = false;
        letterEl.classList.add("is-opening");
      }

      if (progressWrap) {
        progressWrap.classList.add("is-active");
      }

      // Inicia la música suavemente al interactuar
      audioController.tryStartOnOpen();

      // Desplazamiento suave hacia el inicio de la carta
      window.requestAnimationFrame(() => {
        letterEl.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      confettiController.reset();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

/* ==========================================================================
   5. PROGRESO DE LECTURA Y SCROLL REVEAL
   ========================================================================== */
function initReadingProgress() {
  const bar = document.getElementById("reading-progress-bar");
  const letterEl = document.getElementById("letter-experience");
  if (!bar || !letterEl) return;

  const update = () => {
    if (letterEl.hidden) {
      bar.style.width = "0%";
      return;
    }
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (maxScroll <= 0) return;
    const progress = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
    bar.style.width = `${progress.toFixed(1)}%`;
  };

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update, { passive: true });
}

function initScrollReveal(confettiController) {
  const revealEls = document.querySelectorAll(".reveal");
  const finaleEl = document.getElementById("final-moment");

  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          if (entry.target === finaleEl) {
            confettiController.launch();
          }
        }
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -40px 0px" }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   6. REPRODUCTOR DE MÚSICA PERSONALIZADO
   ========================================================================== */
function initMusicPlayer() {
  const player = document.getElementById("music-player");
  const audio = document.getElementById("bg-audio");
  const toggleBtn = document.getElementById("music-toggle-btn");
  const muteBtn = document.getElementById("music-mute-btn");
  const progressRange = document.getElementById("music-progress");
  const volumeRange = document.getElementById("music-volume");
  const statusEl = document.getElementById("music-status");
  const timeEl = document.getElementById("music-time");

  if (!player || !audio || !toggleBtn) {
    return { tryStartOnOpen: () => {} };
  }

  let isAvailable = true;
  let isSeeking = false;

  audio.src = CONFIG.musicPath;
  audio.loop = true;
  const initialVolume = typeof CONFIG.defaultVolume === "number" ? CONFIG.defaultVolume : 0.25;
  audio.volume = initialVolume;
  if (volumeRange) {
    volumeRange.value = String(initialVolume);
  }

  const setStatus = (text) => {
    if (statusEl) statusEl.textContent = text;
  };

  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const syncPlayState = (playing) => {
    player.classList.toggle("is-playing", playing);
    toggleBtn.setAttribute("aria-pressed", String(playing));
    toggleBtn.setAttribute("aria-label", playing ? "Pausar música de fondo" : "Reproducir música de fondo");
    if (isAvailable) {
      setStatus(playing ? "Reproduciendo ahora" : "En pausa");
    }
  };

  audio.addEventListener("loadedmetadata", () => {
    isAvailable = true;
    if (progressRange) progressRange.disabled = false;
    setStatus("Listo para reproducir");
    if (timeEl) timeEl.textContent = formatTime(audio.duration);
  });

  audio.addEventListener("error", () => {
    isAvailable = false;
    player.classList.remove("is-playing");
    if (progressRange) progressRange.disabled = true;
    setStatus(`Falta agregar ${CONFIG.musicPath}`);
  });

  audio.addEventListener("timeupdate", () => {
    if (!isSeeking && progressRange && Number.isFinite(audio.duration) && audio.duration > 0) {
      progressRange.value = ((audio.currentTime / audio.duration) * 100).toFixed(1);
    }
    if (timeEl) {
      timeEl.textContent = formatTime(audio.currentTime);
    }
  });

  audio.addEventListener("play", () => syncPlayState(true));
  audio.addEventListener("pause", () => syncPlayState(false));

  const playAudio = () => {
    if (!isAvailable) {
      setStatus(`Agrega ${CONFIG.musicPath} para escuchar`);
      return;
    }
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        setStatus("Pulsa reproducir para escuchar");
      });
    }
  };

  toggleBtn.addEventListener("click", () => {
    if (!isAvailable) {
      setStatus(`Agrega ${CONFIG.musicPath} para escuchar`);
      return;
    }
    if (audio.paused) {
      playAudio();
    } else {
      audio.pause();
    }
  });

  if (progressRange) {
    progressRange.addEventListener("input", () => {
      isSeeking = true;
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        const targetTime = (Number(progressRange.value) / 100) * audio.duration;
        if (timeEl) timeEl.textContent = formatTime(targetTime);
      }
    });

    progressRange.addEventListener("change", () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime = (Number(progressRange.value) / 100) * audio.duration;
      }
      isSeeking = false;
    });
  }

  if (volumeRange) {
    volumeRange.addEventListener("input", () => {
      const vol = Number(volumeRange.value);
      audio.volume = vol;
      audio.muted = vol === 0;
      player.classList.toggle("is-muted", audio.muted);
    });
  }

  if (muteBtn) {
    muteBtn.addEventListener("click", () => {
      audio.muted = !audio.muted;
      player.classList.toggle("is-muted", audio.muted);
      muteBtn.setAttribute("aria-pressed", String(audio.muted));
    });
  }

  return {
    tryStartOnOpen: () => {
      if (isAvailable && audio.paused) {
        playAudio();
      }
    }
  };
}

/* ==========================================================================
   7. CONFETI ELEGANTE AL FINAL
   ========================================================================== */
function initConfetti(prefersReducedMotion) {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas || prefersReducedMotion) {
    return { launch: () => {}, reset: () => {} };
  }

  const ctx = canvas.getContext("2d");
  let hasLaunched = false;
  let animationId = null;
  let pieces = [];

  const colors = ["#D9C7A7", "#B89B6A", "#E8E8ED", "#D2D2D7", "#FFFFFF"];

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize, { passive: true });

  const createPieces = () => {
    const total = window.innerWidth < 640 ? 48 : 80;
    pieces = Array.from({ length: total }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      w: 5 + Math.random() * 6,
      h: 8 + Math.random() * 8,
      vx: (Math.random() - 0.5) * 2.2,
      vy: 1.8 + Math.random() * 2.4,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.08,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 0.85
    }));
  };

  const render = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let activeCount = 0;

    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;
      if (p.y > canvas.height * 0.72) {
        p.alpha = Math.max(0, p.alpha - 0.015);
      }

      if (p.y < canvas.height + 30 && p.alpha > 0.02) {
        activeCount += 1;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
    });

    if (activeCount > 0) {
      animationId = window.requestAnimationFrame(render);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      animationId = null;
    }
  };

  return {
    launch: () => {
      if (hasLaunched) return;
      hasLaunched = true;
      createPieces();
      if (!animationId) {
        animationId = window.requestAnimationFrame(render);
      }
    },
    reset: () => {
      hasLaunched = false;
      if (animationId) {
        window.cancelAnimationFrame(animationId);
        animationId = null;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };
}

/* ==========================================================================
   8. MODAL PARA GENERAR ENLACES PERSONALIZADOS
   ========================================================================== */
function initShareModal() {
  const modal = document.getElementById("share-modal");
  const openBtn = document.getElementById("open-share-modal");
  const input = document.getElementById("recipient-input");
  const preview = document.getElementById("share-link-preview");
  const copyBtn = document.getElementById("copy-link-btn");
  const viewBtn = document.getElementById("preview-name-btn");
  const feedback = document.getElementById("share-feedback");
  const genderBtns = document.querySelectorAll("[data-gender-choice]");

  if (!modal || !openBtn || !input || !preview) return;

  let selectedGender = getRecipientGender();

  const syncGenderButtons = () => {
    genderBtns.forEach((btn) => {
      const isSelected = btn.getAttribute("data-gender-choice") === selectedGender;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-checked", String(isSelected));
    });
  };

  const buildUrl = (name, gender, forLocalPreview = false) => {
    const isLocalFile = window.location.protocol === "file:";
    const base = !forLocalPreview && isLocalFile && CONFIG.publicBaseUrl
      ? CONFIG.publicBaseUrl
      : window.location.href;
    const url = new URL(base);
    url.searchParams.delete("nombre");
    url.searchParams.delete("genero");

    if (name.trim()) {
      url.searchParams.set("para", name.trim());
    } else {
      url.searchParams.delete("para");
    }

    if (gender === "f") {
      url.searchParams.set("g", "f");
    } else if (name.trim()) {
      url.searchParams.set("g", "m");
    } else {
      url.searchParams.delete("g");
    }

    return url.toString();
  };

  const updatePreview = () => {
    preview.textContent = buildUrl(input.value, selectedGender, false);
    if (feedback) feedback.textContent = "";
  };

  const openModal = () => {
    input.value = getRecipientName();
    selectedGender = getRecipientGender();
    syncGenderButtons();
    updatePreview();
    modal.hidden = false;
    input.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    openBtn.focus();
  };

  genderBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedGender = btn.getAttribute("data-gender-choice") === "f" ? "f" : "m";
      syncGenderButtons();
      updatePreview();
    });
  });

  let tapCount = 0;
  let tapTimer = null;

  openBtn.addEventListener("click", () => {
    tapCount += 1;
    window.clearTimeout(tapTimer);

    if (tapCount >= 3) {
      tapCount = 0;
      openModal();
      return;
    }

    tapTimer = window.setTimeout(() => {
      tapCount = 0;
    }, 1200);
  });
  input.addEventListener("input", updatePreview);

  modal.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const link = buildUrl(input.value, selectedGender, false);
      try {
        await navigator.clipboard.writeText(link);
        if (feedback) feedback.textContent = "Enlace copiado. Ya puedes compartirlo.";
      } catch {
        if (feedback) feedback.textContent = "Selecciona y copia el enlace de arriba.";
      }
    });
  }

  if (viewBtn) {
    viewBtn.addEventListener("click", () => {
      const name = input.value.trim();
      applyPersonalization(name, selectedGender);
      const nextUrl = buildUrl(name, selectedGender, true);
      window.history.replaceState({}, "", nextUrl);
      closeModal();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}
