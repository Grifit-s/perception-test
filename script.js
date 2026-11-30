const questions = [
  // Визуал (1-4)
  {
    q: "Как тебе проще запомнить формулы по физике или математике?",
    options: [
      { text: "Записать их на цветные стикеры и развесить перед глазами", type: "visual" },
      { text: "Проговорить формулу вслух несколько раз", type: "auditory" },
      { text: "Написать её от руки несколько раз, чтобы «набить руку»", type: "kinesthetic" }
    ]
  },
  {
    q: "При подготовке к сочинению (русский язык) тебе легче:",
    options: [
      { text: "Нарисовать схему/план в виде блоков или интеллект-карты", type: "visual" },
      { text: "Обсудить тему с кем-то или наговорить мысли на диктофон", type: "auditory" },
      { text: "Сразу начать писать черновик, зачеркивая и исправляя на ходу", type: "kinesthetic" }
    ]
  },
  {
    q: "Чтобы запомнить даты по истории, ты:",
    options: [
      { text: "Создаю ленту времени с яркими картинками", type: "visual" },
      { text: "Проговариваю их вслух в рифму или в связке", type: "auditory" },
      { text: "Записываю их в тетрадь и подчеркиваю", type: "kinesthetic" }
    ]
  },
  {
    q: "Как ты понимаешь, что выучил тему?",
    options: [
      { text: "Могу нарисовать по ней четкую схему по памяти", type: "visual" },
      { text: "Могу объяснить её однокласснику вслух", type: "auditory" },
      { text: "Могу решить пробный вариант без подсказок", type: "kinesthetic" }
    ]
  },
  // Аудиал (5-8)
  {
    q: "Тебе нужно выучить большое стихотворение. Твои действия?",
    options: [
      { text: "Читаю с листа, выделяя главные строки маркером", type: "visual" },
      { text: "Читаю вслух с выражением, слушаю ритм и рифму", type: "auditory" },
      { text: "Хожу по комнате и жестикулирую, рассказывая его", type: "kinesthetic" }
    ]
  },
  {
    q: "На онлайн-уроке (вебинаре) тебя отвлекает:",
    options: [
      { text: "Скучные слайды, нет картинок и выделений", type: "visual" },
      { text: "Плохой звук, шум, неразборчивая речь преподавателя", type: "auditory" },
      { text: "Долго сидеть на месте, хочется размяться", type: "kinesthetic" }
    ]
  },
  {
    q: "Какой способ повторения для тебя самый эффективный?",
    options: [
      { text: "Перечитать конспект и посмотреть на цветные выделения", type: "visual" },
      { text: "Пересказать параграф самому себе или другу", type: "auditory" },
      { text: "Пройти тест или сделать практическое задание", type: "kinesthetic" }
    ]
  },
  {
    q: "В каком формате тебе комфортнее получать новую информацию?",
    options: [
      { text: "Видеоуроки с графикой и таблицами", type: "visual" },
      { text: "Аудиоподкасты или объяснения голосом", type: "auditory" },
      { text: "Интерактивные тренажеры и задания", type: "kinesthetic" }
    ]
  },
  // Кинестетик (9-12)
  {
    q: "Ты готовишься к биологии/химии. Что поможет запомнить процесс?",
    options: [
      { text: "Схема процесса, где стрелочками показаны этапы", type: "visual" },
      { text: "Аудио-лекция, которую я слушаю по дороге в школу", type: "auditory" },
      { text: "Сборка макета, лепка из пластилина или опыт", type: "kinesthetic" }
    ]
  },
  {
    q: "Как ты обычно готовишься к контрольной?",
    options: [
      { text: "Делаю шпаргалки (даже если не пронесу, так запоминаю)", type: "kinesthetic" },
      { text: "Проговариваю правила и формулы вслух", type: "auditory" },
      { text: "Смотрю на таблицы и инфографику", type: "visual" }
    ]
  },
  {
    q: "Если тема сложная и непонятная, ты:",
    options: [
      { text: "Ищу видео с визуализацией на YouTube", type: "visual" },
      { text: "Звоню другу, чтобы он объяснил мне на словах", type: "auditory" },
      { text: "Ищу практические задачи по этой теме и решаю их", type: "kinesthetic" }
    ]
  },
  {
    q: "Как ты запоминаешь новые английские слова для ЕГЭ?",
    options: [
      { text: "Делаю карточки со словом и картинкой", type: "visual" },
      { text: "Слушаю произношение и повторяю за диктором", type: "auditory" },
      { text: "Пишу их в словарь от руки и прописываю по строчке", type: "kinesthetic" }
    ]
  }
];

let current = 0;
const answers = new Array(questions.length).fill(null);

const quizEl = document.getElementById("quiz");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const progressPercent = document.getElementById("progressPercent");

document.addEventListener("DOMContentLoaded", () => {
  const welcomeScreen = document.getElementById("welcomeScreen");
  const quizScreen = document.getElementById("quizScreen");
  const startBtn = document.getElementById("startBtn");

  if (startBtn) {
    startBtn.addEventListener("click", () => {
      welcomeScreen.style.display = "none";
      quizScreen.style.display = "block";
      render(); 
    });
  }
});

function render() {
  const q = questions[current];

  quizEl.innerHTML = `
    <div class="question">
      <div class="q-number">Вопрос ${current + 1}</div>
      <h2>${q.q}</h2>
      <div class="options">
        ${q.options.map((opt, i) => `
          <button class="option ${answers[current] === i ? "selected" : ""}" data-index="${i}">
            <span class="option-letter">${String.fromCharCode(65 + i)}</span>
            <span class="option-text">${opt.text}</span>
            <span class="option-check">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M20 6L9 17l-5-5"/></svg>
            </span>
          </button>
        `).join("")}
      </div>
    </div>
  `;

  quizEl.querySelectorAll(".option").forEach(btn => {
    btn.addEventListener("click", () => {
      answers[current] = parseInt(btn.dataset.index);
      quizEl.querySelectorAll(".option").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      nextBtn.disabled = false;
    });
  });

  prevBtn.disabled = current === 0;
  nextBtn.disabled = answers[current] === null;
  nextBtn.innerHTML = current === questions.length - 1
    ? `Показать результат <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`
    : `Далее <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M9 18l6-6-6-6"/></svg>`;

  const percent = Math.round(((current + 1) / questions.length) * 100);
  progressFill.style.width = `${percent}%`;
  progressText.textContent = `Вопрос ${current + 1} из ${questions.length}`;
  progressPercent.textContent = `${percent}%`;
}

prevBtn.addEventListener("click", () => {
  if (current > 0) { current--; render(); }
});

nextBtn.addEventListener("click", () => {
  if (current < questions.length - 1) {
    current++;
    render();
  } else {
    finish();
  }
});

function finish() {
  const scores = { visual: 0, auditory: 0, kinesthetic: 0 };
  answers.forEach((ans, i) => {
    if (ans !== null) scores[questions[i].options[ans].type]++;
  });

  const total = answers.filter(a => a !== null).length;
  const percentages = {
    visual: Math.round(scores.visual / total * 100),
    auditory: Math.round(scores.auditory / total * 100),
    kinesthetic: Math.round(scores.kinesthetic / total * 100)
  };

  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const dominant = sorted[0][0];

  localStorage.setItem("egeResult", JSON.stringify({
    dominant,
    percentages
  }));

  window.location.href = "result.html";
}
