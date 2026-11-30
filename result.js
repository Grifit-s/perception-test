const typeInfo = {
  visual: {
    name: "Визуал",
    icon: "👁️",
    color: "#4f7cff",
    gradient: "linear-gradient(135deg, #4f7cff, #7c5cff)",
    tagline: "Ты запоминаешь то, что видишь",
    desc: "Твой мозг лучше всего работает с образами, схемами и цветом. Превращай текст в картинки — и информация останется надолго.",
    tools: [
      { icon: "🧠", name: "Mind-map (интеллект-карты)", text: "Рисуй центральное понятие и ветви от него. Отлично для лекций и книг." },
      { icon: "🎨", name: "Цветовые маркеры", text: "Выделяй ключевое разными цветами: определения — синим, примеры — зелёным." },
      { icon: "📊", name: "Инфографика и схемы", text: "Переводи текст в таблицы, блок-схемы и диаграммы." },
      { icon: "🗂️", name: "Флеш-карточки", text: "С одной стороны термин, с другой — определение. Повторяй визуально." },
      { icon: "🏛️", name: "Дворец памяти", text: "Связывай информацию с местами в знакомом пространстве." }
    ],
    apps: [
      { name: "XMind", desc: "Интеллект-карты" },
      { name: "Anki", desc: "Флеш-карточки" },
      { name: "Miro", desc: "Визуальные доски" },
      { name: "Notion", desc: "Структурированные заметки" }
    ],
    tips: [
      "Всегда имей под рукой цветные ручки и маркеры",
      "Рисуй даже простые схемы — мозг любит образы",
      "Используй стикеры для важных мыслей на видном месте"
    ]
  },
  auditory: {
    name: "Аудиал",
    icon: "👂",
    color: "#ff9f4f",
    gradient: "linear-gradient(135deg, #ff9f4f, #ff6b6b)",
    tagline: "Ты запоминаешь то, что слышишь",
    desc: "Твой мозг цепляется за голос, ритм и интонации. Проговаривай, слушай и обсуждай — так ты усваиваешь лучше всего.",
    tools: [
      { icon: "🎧", name: "Аудиокниги и подкасты", text: "Слушай материал вместо чтения. Меняй скорость под себя." },
      { icon: "🗣️", name: "Проговаривание вслух", text: "Читай вслух, пересказывай сам себе. Записывай голосовые заметки." },
      { icon: "👥", name: "Обсуждение в группе", text: "Объясни тему другу — так ты закрепишь её лучше всего." },
      { icon: "🎵", name: "Мнемоники и рифмы", text: "Придумывай рифмы, песни, аббревиатуры для запоминания." },
      { icon: "📻", name: "Запись лекций", text: "Записывай и слушай повторно — это твой главный инструмент." }
    ],
    apps: [
      { name: "Speechify", desc: "Озвучка текстов" },
      { name: "Audible", desc: "Аудиокниги" },
      { name: "Otter.ai", desc: "Транскрипция" },
      { name: "Spotify", desc: "Подкасты" }
    ],
    tips: [
      "Учись с фоновой музыкой без слов (lo-fi, классика)",
      "Записывай себя на диктофон и переслушивай",
      "Объясняй материал воображаемому слушателю"
    ]
  },
  kinesthetic: {
    name: "Кинестетик",
    icon: "✋",
    color: "#4fc78b",
    gradient: "linear-gradient(135deg, #4fc78b, #2fb56f)",
    tagline: "Ты запоминаешь то, что делаешь",
    desc: "Твой мозг учится через действие и ощущения. Двигайся, пиши руками, пробуй на практике — так знания закрепляются в теле.",
    tools: [
      { icon: "✍️", name: "Конспект от руки", text: "Пиши ручкой на бумаге — мышечная память укрепляет запоминание." },
      { icon: "🧪", name: "Практика и эксперименты", text: "Сразу применяй знания: решай задачи, делай проекты." },
      { icon: "🚶", name: "Учёба в движении", text: "Ходи по комнате с карточками или проговаривай материал на прогулке." },
      { icon: "🎭", name: "Ролевые игры", text: "Разыгрывай ситуации, представь себя в роли." },
      { icon: "🔨", name: "Модели и макеты", text: "Собирай, лепи, рисуй руками — физический контакт с материалом." }
    ],
    apps: [
      { name: "Quizlet", desc: "Карточки на ходу" },
      { name: "Notion", desc: "Заметки от руки" },
      { name: "Forest", desc: "Фокус через действия" },
      { name: "Google Keep", desc: "Быстрые стикеры" }
    ],
    tips: [
      "Ставь таймер на 25 минут и делай перерывы с движением",
      "Учись стоя или на ходу, когда это возможно",
      "Используй пальцы для счёта и запоминания списков"
    ]
  },
  discrete: {
    name: "Дискрет (логик)",
    icon: "🧩",
    color: "#a45cff",
    gradient: "linear-gradient(135deg, #a45cff, #7c3aed)",
    tagline: "Ты запоминаешь то, что понимаешь",
    desc: "Твой мозг ищет структуру, связи и смысл. Если ты понял логику — ты запомнил. Систематизируй, разбирай, выстраивай цепочки.",
    tools: [
      { icon: "📋", name: "Структурированные конспекты", text: "Нумеруй пункты, выделяй уровни, строй иерархии понятий." },
      { icon: "🔗", name: "Поиск связей", text: "Сравнивай новое со старым. Строй таблицы «сходства/различия»." },
      { icon: "❓", name: "Метод вопросов", text: "После изучения задай себе 5 вопросов «почему?» и ответь." },
      { icon: "📐", name: "Алгоритмы и схемы", text: "Разбей сложную тему на пошаговый алгоритм действий." },
      { icon: "📚", name: "Фейнмановский метод", text: "Объясни тему простыми словами, найди пробелы, вернись и дополни." }
    ],
    apps: [
      { name: "Obsidian", desc: "Связи между заметками" },
      { name: "Notion", desc: "Структурированная база" },
      { name: "RemNote", desc: "Заметки + карточки" },
      { name: "Logseq", desc: "Граф знаний" }
    ],
    tips: [
      "Перед изучением составь план темы сверху вниз",
      "Записывай не факты, а связи между ними",
      "Регулярно объясняй материал кому-то — это выявляет пробелы"
    ]
  }
};

const typeNames = {
  visual: "Визуал",
  auditory: "Аудиал",
  kinesthetic: "Кинестетик",
  discrete: "Дискрет"
};

const result = JSON.parse(localStorage.getItem("perceptionResult"));
const content = document.getElementById("resultContent");

if (!result) {
  content.innerHTML = `
    <div class="empty-state">
      <h1>Сначала пройди тест</h1>
      <p>Это займёт всего 2 минуты</p>
      <a href="index.html" class="btn btn-primary">Начать тест →</a>
    </div>
  `;
} else {
  const { dominant, mixed, mixedTypes, percentages } = result;

  // Заголовок
  let title = typeInfo[dominant].name;
  let subtitle = typeInfo[dominant].tagline;
  let gradient = typeInfo[dominant].gradient;

  if (mixed && mixedTypes.length > 1) {
    const names = mixedTypes.map(t => typeNames[t]);
    title = names.slice(0, -1).join(" + ") + " + " + names.slice(-1);
    subtitle = "Смешанный тип — у тебя несколько сильных каналов восприятия";
    gradient = "linear-gradient(135deg, #667eea, #a45cff, #ff9f4f)";
  }

  // Блок с процентами
  const barsHTML = Object.entries(percentages)
    .sort((a, b) => b[1] - a[1])
    .map(([type, pct]) => `
      <div class="score-item">
        <div class="score-label">
          <span class="score-icon">${typeInfo[type].icon}</span>
          <span>${typeNames[type]}</span>
        </div>
        <div class="score-bar">
          <div class="score-fill" style="--target-width:${pct}%; background:${typeInfo[type].gradient}"></div>
        </div>
        <span class="score-value">${pct}%</span>
      </div>
    `).join("");

  // Блок с инструментами (для доминирующего типа)
  const mainType = typeInfo[dominant];
  const toolsHTML = mainType.tools.map(t => `
    <div class="tool-card">
      <div class="tool-icon">${t.icon}</div>
      <h3>${t.name}</h3>
      <p>${t.text}</p>
    </div>
  `).join("");

  // Блок приложений
  const appsHTML = mainType.apps.map(a => `
    <div class="app-card">
      <div class="app-name">${a.name}</div>
      <div class="app-desc">${a.desc}</div>
    </div>
  `).join("");

  // Блок советов
  const tipsHTML = mainType.tips.map((t, i) => `
    <div class="tip-card">
      <div class="tip-num">${i + 1}</div>
      <p>${t}</p>
    </div>
  `).join("");

  // Если смешанный — добавим инструменты второго типа
  let extraToolsHTML = "";
  if (mixed && mixedTypes.length > 1) {
    const secondary = mixedTypes.filter(t => t !== dominant);
    extraToolsHTML = secondary.map(type => `
      <div class="secondary-type">
        <div class="secondary-header">
          <span class="secondary-icon">${typeInfo[type].icon}</span>
          <h3>Дополнительно: инструменты для ${typeNames[type].toLowerCase()}а</h3>
        </div>
        <div class="tools-grid">
          ${typeInfo[type].tools.slice(0, 3).map(t => `
            <div class="tool-card">
              <div class="tool-icon">${t.icon}</div>
              <h3>${t.name}</h3>
              <p>${t.text}</p>
            </div>
          `).join("")}
        </div>
      </div>
    `).join("");
  }

  content.innerHTML = `
    <div class="result-hero">
      <div class="result-badge">Твой результат</div>
      <div class="result-icon" style="background:${gradient}">${mainType.icon}</div>
      <h1 class="result-title">${title}</h1>
      <p class="result-tagline">${subtitle}</p>
    </div>

    <div class="scores-section">
      <h2>Распределение типов</h2>
      <div class="scores">${barsHTML}</div>
    </div>

    <div class="desc-section" style="background:${mainType.gradient}">
      <p>${mainType.desc}</p>
    </div>

    <div class="tools-section">
      <div class="section-header">
        <h2>Инструменты для запоминания</h2>
        <p>Проверенные техники, которые работают именно для тебя</p>
      </div>
      <div class="tools-grid">${toolsHTML}</div>
    </div>

    ${extraToolsHTML}

    <div class="apps-section">
      <div class="section-header">
        <h2>Приложения и сервисы</h2>
        <p>Конкретные инструменты, которые облегчат учёбу</p>
      </div>
      <div class="apps-grid">${appsHTML}</div>
    </div>

    <div class="tips-section">
      <div class="section-header">
        <h2>Персональные советы</h2>
      </div>
      <div class="tips-grid">${tipsHTML}</div>
    </div>

    <div class="actions">
      <a href="index.html" class="btn btn-secondary">← Пройти тест заново</a>
      <button onclick="shareResult()" class="btn btn-primary">Поделиться результатом</button>
    </div>
  `;

  // Анимация появления баров
  setTimeout(() => {
    document.querySelectorAll(".score-fill").forEach(el => {
      el.style.width = el.style.getPropertyValue("--target-width");
    });
  }, 200);

  // Плавное появление элементов
  setTimeout(() => {
    document.querySelectorAll(".tool-card, .app-card, .tip-card, .desc-section").forEach((el, i) => {
      setTimeout(() => el.classList.add("visible"), i * 80);
    });
  }, 400);
}

function shareResult() {
  const text = `Мой тип восприятия информации: ${typeNames[result.dominant]}. Узнай свой на NeuroType!`;
  if (navigator.share) {
    navigator.share({ title: "NeuroType", text }).catch(() => {});
  } else {
    navigator.clipboard.writeText(text);
    alert("Результат скопирован в буфер обмена!");
  }
}