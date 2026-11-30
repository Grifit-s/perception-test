// Логика переключения экранов
document.addEventListener("DOMContentLoaded", () => {
  const welcomeScreen = document.getElementById("welcomeScreen");
  const quizScreen = document.getElementById("quizScreen");
  const startBtn = document.getElementById("startBtn");

  if (startBtn) {
    startBtn.addEventListener("click", () => {
      welcomeScreen.style.display = "none";
      quizScreen.style.display = "block";
      render(); // Запускаем отрисовку первого вопроса
    });
  }
});const questions = [
  {
    q: "Как тебе проще запомнить новый номер телефона?",
    options: [
      { text: "Проговорить его вслух несколько раз", type: "auditory" },
      { text: "Записать и посмотреть на него", type: "visual" },
      { text: "Набрать на клавиатуре, запомнить движения", type: "kinesthetic" },
      { text: "Найти в нём закономерность (например, 2+2)", type: "discrete" }
    ]
  },
  {
    q: "При изучении новой темы тебе помогает:",
    options: [
      { text: "Схемы, графики, инфографика", type: "visual" },
      { text: "Лекция или аудиозапись", type: "auditory" },
      { text: "Практика, эксперимент", type: "kinesthetic" },
      { text: "Логическая структура, теория, определения", type: "discrete" }
    ]
  },
  {
    q: "Вспоминая вчерашний разговор, ты чаще:",
    options: [
      { text: "Слышу голос и интонации", type: "auditory" },
      { text: "Вижу лица и жесты собеседника", type: "visual" },
      { text: "Помню ощущения и эмоции", type: "kinesthetic" },
      { text: "Помню логику и суть аргументов", type: "discrete" }
    ]
  },
  {
    q: "Какой формат конспекта тебе ближе?",
    options: [
      { text: "Рисунки, mind-map, цветные выделения", type: "visual" },
      { text: "Аудиозапись лекции", type: "auditory" },
      { text: "Короткие тезисы от руки", type: "kinesthetic" },
      { text: "Структурированный текст с нумерацией", type: "discrete" }
    ]
  },
  {
    q: "Ты легче запоминаешь:",
    options: [
      { text: "Что видел (лица, картинки)", type: "visual" },
      { text: "Что слышал (имена, мелодии)", type: "auditory" },
      { text: "Что делал руками", type: "kinesthetic" },
      { text: "Что понял логически", type: "discrete" }
    ]
  },
  {
    q: "При выборе нового гаджета ты:",
    options: [
      { text: "Смотрю обзоры и фото", type: "visual" },
      { text: "Слушаю подкасты/обзоры", type: "auditory" },
      { text: "Иду в магазин потрогать", type: "kinesthetic" },
      { text: "Сравниваю характеристики в таблице", type: "discrete" }
    ]
  },
  {
    q: "На лекции тебя отвлекает:",
    options: [
      { text: "Беспорядок, яркая одежда", type: "visual" },
      { text: "Шум, разговоры, музыка", type: "auditory" },
      { text: "Неудобная поза, духота", type: "kinesthetic" },
      { text: "Нелогичность, противоречия в материале", type: "discrete" }
    ]
  },
  {
    q: "Как ты готовишься к экзамену?",
    options: [
      { text: "Перечитываю и делаю пометки маркером", type: "visual" },
      { text: "Проговариваю вслух или пересказываю", type: "auditory" },
      { text: "Решаю задачи, пишу шпаргалки", type: "kinesthetic" },
      { text: "Составляю план и структуру ответа", type: "discrete" }
    ]
  },
  {
    q: "Запоминая новое слово на иностранном, ты:",
    options: [
      { text: "Смотрю на написание и картинку", type: "visual" },
      { text: "Слушаю произношение и повторяю", type: "auditory" },
      { text: "Пишу его от руки много раз", type: "kinesthetic" },
      { text: "Ищу этимологию и правила", type: "discrete" }
    ]
  },
  {
    q: "В музее ты скорее:",
    options: [
      { text: "Рассматриваю экспонаты", type: "visual" },
      { text: "Слушаю аудиогид", type: "auditory" },
      { text: "Хочу потрогать, пройти, почувствовать", type: "kinesthetic" },
      { text: "Читаю таблички с фактами и датами", type: "discrete" }
    ]
  },
  {
    q: "Тебе проще понять инструкцию, если:",
    options: [
      { text: "Есть картинки или схема", type: "visual" },
      { text: "Кто-то объясняет голосом", type: "auditory" },
      { text: "Сразу пробуешь делать", type: "kinesthetic" },
      { text: "Есть пошаговый алгоритм с логикой", type: "discrete" }
    ]
  },
  {
    q: "Твой способ расслабиться:",
    options: [
      { text: "Посмотреть фильм или картинки", type: "visual" },
      { text: "Послушать музыку или подкаст", type: "auditory" },
      { text: "Прогулка, спорт, рукоделие", type: "kinesthetic" },
      { text: "Разгадать головоломку, почитать аналитику", type: "discrete" }
    ]
  },
  {
    q: "Что ты замечаешь в человеке первым?",
    options: [
      { text: "Внешность, стиль одежды", type: "visual" },
      { text: "Голос, манеру говорить", type: "auditory" },
      { text: "Походку, жесты, энергетику", type: "kinesthetic" },
      { text: "Логику и смысл его слов", type: "discrete" }
    ]
  },
  {
    q: "Изучая новый язык, тебе важно:",
    options: [
      { text: "Видеть текст и субтитры", type: "visual" },
      { text: "Слышать носителей", type: "auditory" },
      { text: "Говорить и взаимодействовать", type: "kinesthetic" },
      { text: "Понимать грамматические правила", type: "discrete" }
    ]
  },
  {
    q: "Идеальный способ узнать новое:",
    options: [
      { text: "Книга с картинками и схемами", type: "visual" },
      { text: "Аудиокнига или лекция", type: "auditory" },
      { text: "Практический мастер-класс", type: "kinesthetic" },
      { text: "Научная статья с системным разбором", type: "discrete" }
    ]
  },
  {
    q: "Как ты принимаешь важное решение?",
    options: [
      { text: "Смотрю на визуальные примеры и аналогии", type: "visual" },
      { text: "Обсуждаю с кем-то вслух", type: "auditory" },
      { text: "Пробую, чувствую, как откликается", type: "kinesthetic" },
      { text: "Взвешиваю аргументы «за» и «против»", type: "discrete" }
    ]
  },
  {
    q: "Что тебе мешает запоминать?",
    options: [
      { text: "Скучный вид материала, нет картинок", type: "visual" },
      { text: "Тишина, не с кем обсудить", type: "auditory" },
      { text: "Долго сидеть на месте без движения", type: "kinesthetic" },
      { text: "Отсутствие структуры и логики", type: "discrete" }
    ]
  },
  {
    q: "Как ты понимаешь, что действительно выучил тему?",
    options: [
      { text: "Могу нарисовать схему по памяти", type: "visual" },
      { text: "Могу объяснить её вслух своими словами", type: "auditory" },
      { text: "Могу применить на практике", type: "kinesthetic" },
      { text: "Могу выстроить логическую цепочку", type: "discrete" }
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
  const scores = { visual: 0, auditory: 0, kinesthetic: 0, discrete: 0 };
  answers.forEach((ans, i) => {
    if (ans !== null) scores[questions[i].options[ans].type]++;
  });

  const total = answers.filter(a => a !== null).length;
  const percentages = {
    visual: Math.round(scores.visual / total * 100),
    auditory: Math.round(scores.auditory / total * 100),
    kinesthetic: Math.round(scores.kinesthetic / total * 100),
    discrete: Math.round(scores.discrete / total * 100)
  };

  // Сортируем типы по убыванию
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const dominant = sorted[0][0];

  // Проверка на смешанный тип: если топ-2 в пределах 2 баллов
  let isMixed = false;
  let mixedTypes = [dominant];
  if (sorted[0][1] - sorted[1][1] <= 2 && sorted[1][1] > 0) {
    isMixed = true;
    mixedTypes.push(sorted[1][0]);
    // Проверка на тройной
    if (sorted[1][1] - sorted[2][1] <= 1 && sorted[2][1] > 0) {
      mixedTypes.push(sorted[2][0]);
    }
  }

  localStorage.setItem("perceptionResult", JSON.stringify({
    dominant,
    mixed: isMixed,
    mixedTypes,
    percentages
  }));

  window.location.href = "result.html";
}

render();
