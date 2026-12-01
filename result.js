const typeInfo = {
  visual: {
    name: "Визуал",
    icon: "👁️",
    gradient: "linear-gradient(135deg, #4f7cff, #7c5cff)",
    desc: "Ты лучше усваиваешь информацию глазами. Твоя суперсила на ЕГЭ — превращать скучный текст в схемы, таблицы и цветовые акценты."
  },
  auditory: {
    name: "Аудиал",
    icon: "👂",
    gradient: "linear-gradient(135deg, #ff9f4f, #ff6b6b)",
    desc: "Ты лучше воспринимаешь на слух. Твоя суперсила — проговаривать правила, слушать аудиолекции и обсуждать темы вслух."
  },
  kinesthetic: {
    name: "Кинестетик",
    icon: "✋",
    gradient: "linear-gradient(135deg, #4fc78b, #2fb56f)",
    desc: "Ты учишься через действие. Твоя суперсила — писать от руки, решать пробники и применять знания на интерактивных тренажёрах."
  }
};

const allTools = {
  visual: [
    { 
      icon: "🖍️", 
      name: "Интерактивный редактор с маркерами", 
      text: "Загружай конспекты и выделяй главное цветом. Включи режим «самопроверки»: выделенные фрагменты скрываются, и ты проверяешь, насколько точно запомнил зрительные акценты." 
    },
    { 
      icon: "📊", 
      name: "Конструктор схем и ментальных карт", 
      text: "Превращай сплошной текст (правила, хронологию) в таблицы, ленты времени и логические схемы. Зрительные связи помогут быстрее запомнить структуру темы." 
    },
    { 
      icon: "🗂️", 
      name: "Визуальное форматирование текста", 
      text: "Разбивай сложные параграфы на короткие смысловые карточки, добавляй теги и списки. Избавься от эффекта «сплошного текста» — сделай конспект удобным для глаз." 
    }
  ],
  auditory: [
    { 
      icon: "🎧", 
      name: "Аудиоплеер конспектов (синтезатор речи)", 
      text: "Вставь свой конспект или правила и слушай их как аудиолекцию с регулировкой скорости. Идеально для прослушивания по дороге в школу или перед сном." 
    },
    { 
      icon: "🎙️", 
      name: "Диктофон для пересказа и самопроверки", 
      text: "Закрой конспект и надиктуй тему своими словами. Прослушай запись и сверь с исходником — так сразу заметишь пробелы в знаниях." 
    },
    { 
      icon: "🎵", 
      name: "Звуковые ассоциации и ритмы", 
      text: "Используй базу звуковых подсказок и рифмовок для сложных тем (например, ударения в задании №4 ЕГЭ). Прикрепляй к карточкам короткие голосовые заметки." 
    }
  ],
  kinesthetic: [
    { 
      icon: "🃏", 
      name: "Тренажёр сопоставления (Drag-and-Drop)", 
      text: "Цифровой аналог бумажных карточек. Переворачивай их, распределяй по стопкам («выучил» / «повторить») и перетаскивай мышью, соединяя даты с событиями или формулы с величинами." 
    },
    { 
      icon: "✍️", 
      name: "Практикум «Заполнение пропусков»", 
      text: "Сразу закрепляй теорию на деле. Вписывай пропущенные термины, коэффициенты в уравнениях или слова-исключения в интерактивные мини-задания." 
    },
    { 
      icon: "⏱️", 
      name: "Умный таймер смены активности (25/5)", 
      text: "Работай по методу Помидора: 25 минут учёбы — 5 минут физической разминки. Система подаст сигнал и предложит короткую инструкцию для разминки." 
    }
  ]
};

const result = JSON.parse(localStorage.getItem("egeResult"));
const content = document.getElementById("resultContent");

if (!result) {
  content.innerHTML = `
    <div class="empty-state" style="text-align:center; padding: 50px;">
      <h1>Сначала пройди тест</h1>
      <a href="index.html" class="btn btn-primary" style="margin-top:20px;">Начать тест →</a>
    </div>
  `;
} else {
  const { dominant, percentages } = result;
  const mainType = typeInfo[dominant];
  
  // Первыми выводим инструменты доминирующего типа
  const order = [dominant, ...Object.keys(allTools).filter(t => t !== dominant)];
  
  let toolsHTML = "";
  order.forEach(type => {
    const isMain = type === dominant;
    const typeName = typeInfo[type].name;
    
    toolsHTML += `
      <div class="type-group ${isMain ? 'main-group' : ''}">
        <div class="group-header">
          <span class="group-icon">${typeInfo[type].icon}</span>
          <h3>${typeName} ${isMain ? '<span class="badge">Твой профиль</span>' : ''}</h3>
        </div>
        <div class="tools-grid">
          ${allTools[type].map(t => `
            <div class="tool-card">
              <div class="tool-icon">${t.icon}</div>
              <h4>${t.name}</h4>
              <p>${t.text}</p>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  });

  const barsHTML = Object.entries(percentages)
    .sort((a, b) => b[1] - a[1])
    .map(([type, pct]) => `
      <div class="score-item">
        <div class="score-label">
          <span>${typeInfo[type].icon} ${typeInfo[type].name}</span>
        </div>
        <div class="score-bar">
          <div class="score-fill" style="--target-width:${pct}%; background:${typeInfo[type].gradient}"></div>
        </div>
        <span class="score-value">${pct}%</span>
      </div>
    `).join("");

  content.innerHTML = `
    <div class="result-hero">
      <div class="result-badge">Помощник для ЕГЭ · Личный кабинет</div>
      <div class="result-icon" style="background:${mainType.gradient}">${mainType.icon}</div>
      <h1 class="result-title">Ты — ${mainType.name}</h1>
      <p class="result-tagline" style="color:#fff; font-size: 18px; margin-top:20px; max-width: 600px; margin-left: auto; margin-right: auto;">
        ${mainType.desc}
      </p>
    </div>

    <div class="scores-section">
      <h2>Твоё распределение типов</h2>
      <div class="scores">${barsHTML}</div>
    </div>

    <div class="tools-section">
      <div class="section-header">
        <h2>Твои цифровые тренажёры (3 из 9)</h2>
        <p>После прохождения теста система открыла тебе доступ к профильным интерактивным инструментам на сайте. Используй их для подготовки.</p>
      </div>
      ${toolsHTML}
    </div>

    <div class="actions">
      <a href="index.html" class="btn btn-secondary">← Пройти тест заново</a>
    </div>
  `;

  // Анимация заполнения полосок
  setTimeout(() => {
    document.querySelectorAll(".score-fill").forEach(el => {
      el.style.width = el.style.getPropertyValue("--target-width");
    });
  }, 200);
}
