// Controle principal da apresentacao interativa.
(() => {
  const slides = Array.from(document.querySelectorAll(".slide"));
  const totalSlides = slides.length;

  const slideTitle = document.getElementById("slideTitle");
  const slideCounter = document.getElementById("slideCounter");
  const progressBar = document.getElementById("progressBar");
  const progressTrack = document.querySelector(".progress");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const fullscreenBtn = document.getElementById("fullscreenBtn");
  const printBtn = document.getElementById("printBtn");
  const presentationModeBtn = document.getElementById("presentationMode");

  let currentSlide = Math.max(0, slides.findIndex((slide) => slide.classList.contains("active")));

  function clampSlide(index) {
    return Math.min(Math.max(index, 0), totalSlides - 1);
  }

  function updateSlide(index) {
    currentSlide = clampSlide(index);

    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle("active", slideIndex === currentSlide);
      slide.setAttribute("aria-hidden", slideIndex === currentSlide ? "false" : "true");
    });

    const activeSlide = slides[currentSlide];
    const title = activeSlide.dataset.title || `Slide ${currentSlide + 1}`;
    const percentage = ((currentSlide + 1) / totalSlides) * 100;

    slideTitle.textContent = title;
    slideCounter.textContent = `${currentSlide + 1} / ${totalSlides}`;
    progressBar.style.width = `${percentage}%`;
    progressTrack.setAttribute("aria-valuenow", String(Math.round(percentage)));
    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide === totalSlides - 1;

    activeSlide.scrollTop = 0;
    window.history.replaceState(null, "", `#slide-${currentSlide + 1}`);
  }

  function goNext() {
    updateSlide(currentSlide + 1);
  }

  function goPrev() {
    updateSlide(currentSlide - 1);
  }

  function hydrateFromHash() {
    const match = window.location.hash.match(/slide-(\d+)/);
    if (!match) return;

    const index = Number(match[1]) - 1;
    if (Number.isFinite(index)) {
      updateSlide(index);
    }
  }

  prevBtn.addEventListener("click", goPrev);
  nextBtn.addEventListener("click", goNext);

  document.addEventListener("keydown", (event) => {
    const tag = event.target.tagName.toLowerCase();
    const isEditing = ["input", "textarea", "select"].includes(tag);

    if (isEditing) return;

    if (event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") {
      event.preventDefault();
      goNext();
    }

    if (event.key === "ArrowLeft" || event.key === "PageUp") {
      event.preventDefault();
      goPrev();
    }

    if (event.key === "Home") {
      event.preventDefault();
      updateSlide(0);
    }

    if (event.key === "End") {
      event.preventDefault();
      updateSlide(totalSlides - 1);
    }
  });

  fullscreenBtn.addEventListener("click", async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        fullscreenBtn.innerHTML = '<i class="bi bi-fullscreen-exit"></i>';
      } else {
        await document.exitFullscreen();
        fullscreenBtn.innerHTML = '<i class="bi bi-arrows-fullscreen"></i>';
      }
    } catch (error) {
      console.warn("Nao foi possivel alternar tela cheia.", error);
    }
  });

  document.addEventListener("fullscreenchange", () => {
    fullscreenBtn.innerHTML = document.fullscreenElement
      ? '<i class="bi bi-fullscreen-exit"></i>'
      : '<i class="bi bi-arrows-fullscreen"></i>';
  });

  printBtn.addEventListener("click", () => window.print());

  presentationModeBtn.addEventListener("click", () => {
    document.body.classList.toggle("presentation-mode");
    const isActive = document.body.classList.contains("presentation-mode");
    presentationModeBtn.classList.toggle("active", isActive);
    presentationModeBtn.setAttribute("aria-pressed", String(isActive));
  });

  // Cronometro com indicador visual de tempo de fala.
  const timerToggle = document.getElementById("timerToggle");
  const timerReset = document.getElementById("timerReset");
  const timerDisplay = document.getElementById("timerDisplay");
  const timeSignal = document.getElementById("timeSignal");
  const timeMeter = document.getElementById("timeMeter");
  let elapsedSeconds = 0;
  let timerId = null;

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
    const rest = (seconds % 60).toString().padStart(2, "0");
    return `${minutes}:${rest}`;
  }

  function updateTimerUi() {
    timerDisplay.textContent = formatTime(elapsedSeconds);
    const progress = Math.min((elapsedSeconds / 480) * 100, 100);
    timeMeter.style.width = `${progress}%`;

    if (elapsedSeconds < 180) {
      timeSignal.textContent = "Ritmo livre";
      timeMeter.style.background = "var(--green)";
    } else if (elapsedSeconds < 300) {
      timeSignal.textContent = "Atenção";
      timeMeter.style.background = "var(--yellow)";
    } else if (elapsedSeconds < 480) {
      timeSignal.textContent = "Objetivar";
      timeMeter.style.background = "var(--orange)";
    } else {
      timeSignal.textContent = "Fechar";
      timeMeter.style.background = "var(--red)";
    }
  }

  function startTimer() {
    if (timerId) return;
    timerId = window.setInterval(() => {
      elapsedSeconds += 1;
      updateTimerUi();
    }, 1000);
    timerToggle.innerHTML = '<i class="bi bi-pause-fill"></i>';
  }

  function pauseTimer() {
    window.clearInterval(timerId);
    timerId = null;
    timerToggle.innerHTML = '<i class="bi bi-play-fill"></i>';
  }

  timerToggle.addEventListener("click", () => {
    if (timerId) {
      pauseTimer();
    } else {
      startTimer();
    }
  });

  timerReset.addEventListener("click", () => {
    pauseTimer();
    elapsedSeconds = 0;
    updateTimerUi();
  });

  // Cards interativos de aplicacao e atencao.
  document.querySelectorAll(".interactive-card, .attention-card").forEach((card) => {
    card.setAttribute("aria-pressed", "false");
    card.addEventListener("click", () => {
      const isRevealed = card.classList.toggle("revealed");
      card.setAttribute("aria-pressed", String(isRevealed));
    });
  });

  // Revelacoes curtas usadas em explicacoes pontuais.
  document.querySelectorAll("[data-reveal-target]").forEach((button) => {
    button.addEventListener("click", () => {
      const target = document.getElementById(button.dataset.revealTarget);
      if (!target) return;
      target.classList.toggle("visible");
      button.textContent = target.classList.contains("visible")
        ? "Ocultar estrutura"
        : "Ver estrutura recomendada";
    });
  });

  // Secoes expansivas do slide de nervosismo.
  document.querySelectorAll("[data-accordion]").forEach((accordion) => {
    const buttons = Array.from(accordion.querySelectorAll("button"));

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const panel = button.nextElementSibling;
        const isOpen = panel.classList.contains("open");

        buttons.forEach((item) => {
          item.classList.remove("active");
          item.nextElementSibling.classList.remove("open");
          const icon = item.querySelector(".bi-chevron-down, .bi-chevron-up");
          if (icon) icon.className = "bi bi-chevron-down";
        });

        if (!isOpen) {
          button.classList.add("active");
          panel.classList.add("open");
          const icon = button.querySelector(".bi-chevron-down");
          if (icon) icon.className = "bi bi-chevron-up";
        }
      });
    });
  });

  // Simulador de ritmo de fala.
  const speechRate = document.getElementById("speechRate");
  const rateValue = document.getElementById("rateValue");
  const rateFeedback = document.getElementById("rateFeedback");

  function updateSpeechRate() {
    if (!speechRate) return;
    const value = Number(speechRate.value);
    rateValue.textContent = `${value} ppm`;

    if (value < 115) {
      rateFeedback.textContent = "Ritmo lento: pode perder energia. Use exemplos para manter atencao.";
      rateValue.style.color = "var(--blue)";
    } else if (value <= 165) {
      rateFeedback.textContent = "Ritmo adequado para treinamento tecnico.";
      rateValue.style.color = "var(--green)";
    } else if (value <= 190) {
      rateFeedback.textContent = "Ritmo rapido: use pausas antes de instrucoes criticas.";
      rateValue.style.color = "var(--orange-dark)";
    } else {
      rateFeedback.textContent = "Rapido demais: alto risco de baixa compreensao.";
      rateValue.style.color = "var(--red)";
    }
  }

  if (speechRate) {
    speechRate.addEventListener("input", updateSpeechRate);
  }

  // Simulacao "O que voce faria?".
  const simFeedback = document.getElementById("simFeedback");
  const simMessages = {
    bad: "Resposta fraca: encerrar evita desconforto imediato, mas reforca a ideia de que seguranca atrapalha a producao.",
    weak: "Resposta limitada: dizer que e obrigatorio pode ser correto, mas nao cria convencimento nem liga o tema ao risco real.",
    good: "Resposta forte: reconheca a pressao, mantenha firmeza e conecte o DDS ao risco do turno. Exemplo: 'Entendo a pressa. Justamente por isso vamos gastar 3 minutos no ponto que pode parar a operacao por acidente: rota de empilhadeira e pedestres.'"
  };

  document.querySelectorAll("[data-sim]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-sim]").forEach((item) => {
        item.classList.remove("selected-good", "selected-bad");
      });

      const choice = button.dataset.sim;
      button.classList.add(choice === "good" ? "selected-good" : "selected-bad");
      simFeedback.textContent = simMessages[choice];
    });
  });

  // Quiz com pontuacao e feedback automatico.
  const quizQuestions = Array.from(document.querySelectorAll(".quiz-question"));
  const quizScore = document.getElementById("quizScore");
  const resetQuiz = document.getElementById("resetQuiz");

  function updateQuizScore() {
    const score = quizQuestions.filter((question) => {
      return question.dataset.selected === question.dataset.correct;
    }).length;

    quizScore.textContent = `Pontuacao: ${score} / ${quizQuestions.length}`;
  }

  function answerQuestion(question, selected) {
    const correct = question.dataset.correct;
    const buttons = Array.from(question.querySelectorAll("[data-answer]"));
    const feedback = question.querySelector(".quiz-feedback");

    question.dataset.selected = selected;

    buttons.forEach((button) => {
      button.classList.remove("correct", "incorrect");
      const answer = button.dataset.answer;

      if (answer === correct) {
        button.classList.add("correct");
      }

      if (answer === selected && selected !== correct) {
        button.classList.add("incorrect");
      }
    });

    const isCorrect = selected === correct;
    feedback.className = `quiz-feedback visible ${isCorrect ? "good" : "bad"}`;
    feedback.textContent = isCorrect
      ? "Correto. Essa resposta reforca uma pratica profissional de apresentacao."
      : "Atenção: revise o conceito. Em segurança, clareza, exemplo e acao esperada pesam mais que excesso de informacao.";

    updateQuizScore();
  }

  quizQuestions.forEach((question) => {
    question.addEventListener("click", (event) => {
      const button = event.target.closest("[data-answer]");
      if (!button) return;
      answerQuestion(question, button.dataset.answer);
    });
  });

  resetQuiz.addEventListener("click", () => {
    quizQuestions.forEach((question) => {
      delete question.dataset.selected;
      question.querySelectorAll("[data-answer]").forEach((button) => {
        button.classList.remove("correct", "incorrect");
      });

      const feedback = question.querySelector(".quiz-feedback");
      feedback.className = "quiz-feedback";
      feedback.textContent = "";
    });

    updateQuizScore();
  });

  hydrateFromHash();
  updateSlide(currentSlide);
  updateTimerUi();
  updateSpeechRate();
  updateQuizScore();
})();
