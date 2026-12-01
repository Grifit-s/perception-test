const typeInfo = {
  visual: {
    name: "Визуал",
    icon: "👁️",
    gradient: "linear-gradient(135deg, #4f7cff, #7c5cff)",
    desc: "Ты лучше усваиваешь информацию глазами. Твоя суперсила на ЕГЭ — превращать скучный текст в схемы, таблицы и образы."
  },
  auditory: {
    name: "Аудиал",
    icon: "👂",
    gradient: "linear-gradient(135deg, #ff9f4f, #ff6b6b)",
    desc: "Ты лучше воспринимаешь на слух. Твоя суперсила — проговаривать правила, слушать подкасты и обсуждать темы."
  },
  kinesthetic: {
    name: "Кинестетик",
    icon: "✋",
    gradient: "linear-gradient(135deg, #4fc78b, #2fb56f)",
    desc: "Ты учишься через действие. Твоя суперсила — писать от руки, решать пробники и применять знания на практике."
  }
};

const allTools = {
  visual: [
    { icon: "🃏", name: "Флеш-карточки", text: "Купи плотные карточки. С одной стороны — вопрос/формула, с другой — ответ. Перебирай их перед сном." },
    { icon: "🎨", name: "Цветной конспект", text: "Используй 3-4 цвета ручек: синий — теория, зелёный — примеры, красный — исключения. Глаз будет цепляться за структуру." },
    { icon: "🗺️", name: "Интеллект-карты (Mind Maps)", text: "Рисуй темы в виде дерева от центра. Отлично работает для обществознания и биологии." }
  ],
  auditory: [
    { icon: "🎧", name: "Слушай подкасты", text: "Включай аудиоуроки по истории или английскому по дороге в школу. Мозг запомнит ритм и интонации." },
    { icon: "🗣️", name: "Метод пересказа", text: "Представь, что ты учитель. Объясняй тему вслух воображаемому классу или запиши себя на диктофон." },
    { icon: "🎵", name: "Мнемоники и рифмы", text: "Придумывай смешные рифмы для правил. Например, для исключений из правил русского языка." }
  ],
  kinesthetic: [
    { icon: "✍️", name: "Шпаргалки от руки", text: "Пиши шпаргалки. Даже если не пронесёшь их на ЕГЭ, мышечная память зафиксирует материал намертво." },
    { icon: "🚶‍♂️", name: "Учёба на ходу", text: "Не сиди за столом 2 часа. Возьми распечатку и ходи по комнате, проговаривая темы шагами." },
    { icon: "⏱️", name: "Метод Помидора", text: "25 минут активно решаешь пробник — 5 минут двигаешься (отжимания, разминка). Мозг разгружается." }
  ]
};

const result = JSON.parse(localStorage.getItem("egeResult"));
const content = document.getElementById("resultContent");

if (!result) {
  content.innerHTML = `
    <div class="empty-state">
      <h1>Сначала пройди тест</h1>
      <a href="index.html" class="btn btn-primary">Начать тест →</a>
    </div>
  `;
} else {
  const { dominant, percentages } = result;
  const mainType = typeInfo[dominant];
  
  // Собираем все 9 инструментов, но инструменты доминирующего типа ставим первыми
  const order = [dominant, ...Object.keys(allTools).filter(t => t !== dominant)];
  
  let toolsHTML = "";
  order.forEach(type => {
    const isMain = type === dominant;
    const typeName = typeInfo[type].name;
    
    toolsHTML += `
      <div class="type-group ${isMain ? 'main-group' : ''}">
        <div class="group-header">
          <span class="group-icon">${typeInfo[type].icon}</span>
          <h3>${typeName} ${isMain ? '<span class="badge">Твой тип</span>' : ''}</h3>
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
      <h2>Твоё распределение</h2>
      <div class="scores">${barsHTML}</div>
    </div>

    <div class="tools-section">
      <div class="section-header">
        <h2>9 инструментов для сдачи ЕГЭ на 90+</h2>
        <p>Мы собрали методики под каждый тип. Используй в первую очередь те, что в блоке «Твой тип».</p>
      </div>
      ${toolsHTML}
    </div>

    <div class="actions">
      <a href="index.html" class="btn btn-secondary">← Пройти тест заново</a>
    </div>
  `;

  // Анимация баров
  setTimeout(() => {
    document.querySelectorAll(".score-fill").forEach(el => {
      el.style.width = el.style.getPropertyValue("--target-width");
    });
  }, 200);
}
