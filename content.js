const questions = [
  {
    type: "single",
    title: "Кто является капитаном Пиратов Соломенной Шляпы?",
    options: ["Ророноа Зоро", "Монки Д. Луффи", "Санджи", "Трафальгар Ло"],
    key: 1
  },
  {
    type: "multi",
    title: "Какие из перечисленных персонажей являются членами команды Пиратов Соломенной Шляпы?",
    options: ["Ророноа Зоро", "Нами", "Шанкс", "Усопп", "Трафальгар Ло"],
    key: [0, 1, 3]
  },
  {
    type: "audio",
    title: "Угадайте опенинг One Piece по звучащему фрагменту. Напишите номер опенинга.",
    hint: "Прослушайте аудио и введите номер опенинга цифрами",
    audio: "audio-quiz-1.m4a",
    answers: ["29"],
    display: "29"
  },
  {
    type: "single",
    title: "Кто является отцом Гона Фрикса — известным охотником, которого Гон отправляется искать?",
    options: ["Айзек Нетеро", "Гинг Фрикс", "Сильва Золдик", "Курапика"],
    key: 1
  },
  {
    type: "multi",
    title: "Кто из перечисленных персонажей принадлежит к семье Золдик?",
    options: ["Киллуа", "Сильва", "Зено", "Гон Фрикс", "Курапика"],
    key: [0, 1, 2]
  },
  {
    type: "match",
    title: "Установите соответствие между персонажем и его ролью в «Охотнике × Охотнике».",
    hint: "Выберите подходящее описание для каждого персонажа",
    left: ["Гон Фрикс", "Курапика", "Киллуа Золдик", "Айзек Нетеро"],
    choices: [
      "председатель Ассоциации охотников",
      "главный герой, ищущий отца",
      "последний выживший из клана Курута",
      "наследник семьи убийц"
    ],
    key: [1, 2, 3, 0]
  },
  {
    type: "single",
    title: "Как зовут главного героя первой части «JoJo's Bizarre Adventure»?",
    options: ["Джонатан Джостар", "Джозеф Джостар", "Джотаро Куджо", "Джорно Джованна"],
    key: 0
  },
  {
    type: "select",
    title: "Выберите название сверхъестественных способностей-«хранителей», которые появляются у персонажей начиная с третьей части JoJo.",
    options: ["Нэн", "Станды", "Дьявольские плоды", "Титаны"],
    key: 1
  },
  {
    type: "text",
    title: "Как зовут главного антагониста третьей части JoJo («Крестовый поход звёзд»), с которым сражается Джотаро?",
    hint: "Введите имя персонажа (можно кратко)",
    answers: ["Дио", "Дио Брандо", "DIO", "Dio Brando"],
    display: "Дио Брандо"
  },
  {
    type: "single",
    title: "Как зовут главного героя «Саги о Винланде»?",
    options: ["Торс", "Кнуд", "Аскеладд", "Торфинн"],
    key: 3
  },
  {
    type: "multi",
    title: "Кто из перечисленных персонажей является родственником Торфинна?",
    options: ["Торс", "Юльва", "Хельга", "Аскеладд", "Кнуд"],
    key: [0, 1, 2]
  },
  {
    type: "select",
    title: "Выберите из списка землю, которую Торфинн и его спутники мечтают найти и освоить (она же вынесена в название произведения).",
    options: ["Асгард", "Винланд", "Йомсборг", "Гренландия"],
    key: 1
  },
  {
    type: "single",
    title: "Какое прозвище носит Эдвард Элрик?",
    options: ["Огненный алхимик", "Кровавый алхимик", "Стальной алхимик", "Ледяной алхимик"],
    key: 2
  },
  {
    type: "match",
    title: "Установите соответствие между персонажем и его ролью в «Стальном алхимике».",
    hint: "Выберите подходящее описание для каждого персонажа",
    left: ["Эдвард Элрик", "Альфонс Элрик", "Рой Мустанг", "Винри Рокбелл"],
    choices: [
      "подруга детства, механик-автомастер",
      "государственный алхимик «Стальной»",
      "Огненный алхимик, подполковник",
      "младший брат, душа в доспехах"
    ],
    key: [1, 3, 2, 0]
  },
  {
    type: "text",
    title: "Как называются искусственные существа в «Стальном алхимике», воплощающие семь смертных грехов (Гнев, Зависть, Жадность и другие)?",
    hint: "Введите название одним словом",
    answers: ["Гомункул", "Гомункулы", "Гомункулус", "Гомункулусы", "Homunculus", "Homunculi"],
    display: "Гомункулы"
  }
];

const LETTERS = ["а", "б", "в", "г", "д", "е"];
const HINTS = {
  single: "Выберите один ответ",
  multi: "Выберите все правильные ответы",
  text: "Введите краткий ответ",
  audio: "Прослушайте аудио и введите ответ",
  select: "Выберите ответ из списка",
  match: "Установите соответствие"
};

function norm(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/ё/g, "е")
    .replace(/[^a-zа-я0-9]+/gi, " ")
    .trim();
}

function isCorrect(q, n, data) {
  const name = "q" + n;
  if (q.type === "single") {
    const values = data.getAll(name);
    return values.length === 1 && Number(values[0]) === q.key;
  }
  if (q.type === "multi") {
    const values = data.getAll(name).map(Number).sort((a, b) => a - b);
    const expected = [...q.key].sort((a, b) => a - b);
    return values.length === expected.length && values.every((v, i) => v === expected[i]);
  }
  if (q.type === "text" || q.type === "audio") {
    const value = norm(data.get(name));
    return value !== "" && q.answers.some(answer => norm(answer) === value);
  }
  if (q.type === "select") {
    const value = data.get(name);
    return value !== null && value !== "" && Number(value) === q.key;
  }
  if (q.type === "match") {
    return q.left.every((_, i) => {
      const value = data.get(name + "_" + i);
      return value !== null && value !== "" && Number(value) === q.key[i];
    });
  }
  return false;
}

function formatUser(q, n, data) {
  const name = "q" + n;
  if (q.type === "single" || q.type === "select") {
    const value = data.get(name);
    return value !== null && value !== "" ? q.options[Number(value)] : "—";
  }
  if (q.type === "multi") {
    const values = data.getAll(name);
    return values.length ? values.map(v => q.options[Number(v)]).join(", ") : "—";
  }
  if (q.type === "text" || q.type === "audio") {
    return (data.get(name) || "").trim() || "—";
  }
  if (q.type === "match") {
    return q.left.map((left, i) => {
      const value = data.get(name + "_" + i);
      const choice = value !== null && value !== "" ? q.choices[Number(value)] : "—";
      return left + " — " + choice;
    }).join("\n");
  }
  return "";
}

function formatCorrect(q) {
  if (q.type === "single" || q.type === "select") return q.options[q.key];
  if (q.type === "multi") return q.key.map(i => q.options[i]).join(", ");
  if (q.type === "text" || q.type === "audio") return q.display;
  if (q.type === "match") {
    return q.left.map((left, i) => left + " — " + q.choices[q.key[i]]).join("\n");
  }
  return "";
}

function fieldsFor(q, n) {
  const name = "q" + n;
  if (q.type === "single") {
    return q.options.map((option, j) =>
      `<label><input type="radio" required name="${name}" value="${j}">${option}</label>`
    ).join("");
  }
  if (q.type === "multi") {
    return q.options.map((option, j) =>
      `<label><input type="checkbox" name="${name}" value="${j}">${option}</label>`
    ).join("");
  }
  if (q.type === "text") {
    return `<input required pattern=".*\\S.*" aria-label="Ваш ответ" name="${name}" placeholder="Ваш ответ" autocomplete="off">`;
  }
  if (q.type === "audio") {
    return `<audio controls preload="metadata" src="${q.audio}"></audio><input required pattern="\\d+" inputmode="numeric" aria-label="Номер опенинга" name="${name}" placeholder="Номер опенинга" autocomplete="off">`;
  }
  if (q.type === "select") {
    return `<select required aria-label="Выберите ответ" name="${name}"><option value="">Выберите…</option>${
      q.options.map((option, j) => `<option value="${j}">${option}</option>`).join("")
    }</select>`;
  }
  if (q.type === "match") {
    return q.left.map((left, i) =>
      `<label class="row">${left}<select required name="${name}_${i}"><option value="">Выберите…</option>${
        q.choices.map((choice, j) => `<option value="${j}">${choice}</option>`).join("")
      }</select></label>`
    ).join("");
  }
  return "";
}

const form = document.querySelector("#quiz");
const total = questions.length;
let page = 0;
let enterTimer = 0;
let stopConfetti = null;

questions.forEach((q, index) => {
  const n = index + 1;
  const hint = q.hint || HINTS[q.type];
  const back = `<button type="button" class="knopka" onclick="show(page-1)">← Назад</button>`;
  form.insertAdjacentHTML("beforeend",
    `<fieldset hidden disabled><legend>Вопрос ${n} из ${total}</legend><nav>${'<i class="on"></i>'.repeat(n)}${'<i></i>'.repeat(total - n)}</nav><h1>${q.title}</h1><small>${hint}</small>${fieldsFor(q, n)}<footer>${back}<button class="knopka">${n === total ? "Результат" : "Далее →"}</button></footer></fieldset>`
  );
});

function stopAudio() {
  form.querySelectorAll("audio").forEach(a => {
    a.pause();
    a.currentTime = 0;
  });
}

function show(n, dir) {
  if (n < 0 || n > total) return;
  const prev = page;
  const forward = dir === undefined ? n >= prev : dir;
  page = n;
  clearTimeout(enterTimer);
  form.querySelectorAll("fieldset").forEach((el, i) => {
    const active = i === n;
    el.classList.remove("enter-next", "enter-prev");
    el.hidden = el.disabled = !active;
    if (!active) el.querySelectorAll("audio").forEach(a => a.pause());
  });
  const active = form.querySelectorAll("fieldset")[n];
  if (active) {
    void active.offsetWidth;
    active.classList.add(forward ? "enter-next" : "enter-prev");
    enterTimer = setTimeout(() => {
      active.classList.remove("enter-next", "enter-prev");
    }, 800);
  }
  window.scrollTo(0, 0);
}

function launchConfetti() {
  if (stopConfetti) stopConfetti();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const main = document.querySelector("main.fob");
  if (!main) return;
  const mr = main.getBoundingClientRect();
  if (mr.width < 40 || mr.height < 40) return;

  // Зелёный блок — препятствие: конфетти обтекает его сверху и с боков,
  // но никогда не попадает внутрь.
  const block = {
    left: mr.left - 2,
    right: mr.right + 2,
    top: mr.top - 2,
    bottom: mr.bottom + 2
  };

  const canvas = document.createElement("canvas");
  canvas.className = "confetti-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.append(canvas);
  const ctx = canvas.getContext("2d");
  const colors = ["#ffc4da", "#ffaccb", "#a6edc4", "#96dfce", "#ffd166", "#a49ae5", "#ff995b", "#fff6dd"];
  const pieces = [];
  const settled = [];
  let width = window.innerWidth;
  let height = window.innerHeight;
  let raf = 0;
  let stopped = false;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  function inBlock(x, y, pad) {
    return x + pad > block.left && x - pad < block.right && y + pad > block.top && y - pad < block.bottom;
  }

  const count = Math.min(420, Math.max(120, Math.round(width / 6.5)));
  const fallScale = Math.max(1, height / 820);
  for (let i = 0; i < count; i++) {
    const size = 6 + Math.random() * 9;
    const h = size * (0.5 + Math.random() * 0.9);
    const shape = Math.random() < 0.22 ? "circle" : "rect";
    const halfW = size / 2;
    const rad = Math.hypot(size, shape === "circle" ? size : h) / 2;
    pieces.push({
      x: halfW + 4 + Math.random() * Math.max(1, width - size - 8),
      y: -24 - Math.random() * 120,
      w: size,
      h,
      halfW,
      hh: (shape === "circle" ? size : h) * 0.45,
      rad,
      vx: (Math.random() - 0.5) * 90,
      vy: (90 + Math.random() * 170) * Math.sqrt(fallScale),
      gravity: (440 + Math.random() * 170) * fallScale,
      sway: 12 + Math.random() * 26,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 2.2 + Math.random() * 3.2,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 7,
      delay: Math.random() * 650,
      sliding: false,
      slideDir: 0,
      bounces: 0,
      landed: false,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape
    });
  }

  function findLanding(p, prevBottom, nextBottom) {
    let hit = null;
    const test = (top, owner) => {
      if (top < prevBottom - 1.5 || top > nextBottom) return;
      const y = top - p.hh;
      if (inBlock(p.x, y, p.rad)) return;
      if (!hit || top < hit.top) hit = { top, owner };
    };
    test(height - 4, null);
    for (const b of settled) {
      const overlap = p.halfW + b.halfW - Math.abs(p.x - b.x);
      if (overlap < Math.min(p.w, b.w) * 0.32) continue;
      test(b.y - b.hh, b);
    }
    return hit;
  }

  function cleanup() {
    stopped = true;
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", resize);
    canvas.remove();
    if (stopConfetti === cleanup) stopConfetti = null;
  }
  stopConfetti = cleanup;

  const started = performance.now();
  let last = started;
  let landedCount = 0;
  let allLandedAt = 0;
  let fadeFrom = 0;

  function frame(now) {
    if (stopped) return;
    const elapsed = now - started;
    const dt = Math.min(0.034, Math.max(0.001, (now - last) / 1000));
    last = now;
    ctx.clearRect(0, 0, width, height);

    if (!allLandedAt && landedCount === pieces.length) allLandedAt = now;
    if (!fadeFrom) {
      if (allLandedAt && now - allLandedAt >= 1000) fadeFrom = now;
      else if (elapsed > 9000) fadeFrom = now;
    }
    let fade = 1;
    if (fadeFrom) {
      fade = Math.max(0, 1 - (now - fadeFrom) / 600);
      if (fade <= 0) {
        cleanup();
        return;
      }
    }
    ctx.globalAlpha = fade;
    const midX = (block.left + block.right) / 2;

    for (const p of pieces) {
      if (elapsed < p.delay) continue;

      if (!p.landed) {
        if (p.sliding) {
          // Скользит по верхней кромке блока к ближайшему краю и падает с него.
          p.vx += p.slideDir * 1450 * dt;
          if (Math.abs(p.vx) > 680) p.vx = p.slideDir * 680;
          p.x += p.vx * dt;
          p.wobble += p.wobbleSpeed * 0.6 * dt;
          p.rot += p.slideDir * (3.5 + p.wobbleSpeed * 0.4) * dt;
          p.y = block.top - p.rad - 1;
          if (p.slideDir < 0 ? p.x <= block.left - p.rad - 1 : p.x >= block.right + p.rad + 1) {
            p.x = p.slideDir < 0 ? block.left - p.rad - 1 : block.right + p.rad + 1;
            p.sliding = false;
            p.vy = 40 + Math.random() * 60;
            p.vx = p.slideDir * (55 + Math.random() * 100);
            p.rotSpeed = (Math.random() - 0.5) * 8;
          }
        } else {
          const prevY = p.y;
          p.vy += p.gravity * dt;
          p.vx *= Math.pow(0.992, dt * 60);
          p.x += (p.vx + Math.sin(p.wobble) * p.sway) * dt;
          p.y += p.vy * dt;
          p.wobble += p.wobbleSpeed * dt;
          p.rot += p.rotSpeed * dt;

          if (p.x < p.rad + 4) {
            p.x = p.rad + 4;
            p.vx = Math.abs(p.vx) * 0.45;
          } else if (p.x > width - p.rad - 4) {
            p.x = width - p.rad - 4;
            p.vx = -Math.abs(p.vx) * 0.45;
          }

          const spanX = p.x + p.rad > block.left && p.x - p.rad < block.right;
          if (spanX && p.vy > 0 && prevY + p.rad <= block.top + 1.5 && p.y + p.rad >= block.top) {
            // Попало на верх блока — не приземляется, а соскальзывает в сторону.
            p.y = block.top - p.rad - 1;
            p.vy = 0;
            p.sliding = true;
            p.slideDir = p.x < midX ? -1 : 1;
            p.vx = p.slideDir * (70 + Math.random() * 80);
            p.rotSpeed = (Math.random() - 0.5) * 6;
          } else if (spanX && p.y + p.rad > block.top && p.y - p.rad < block.bottom) {
            // Боковая стенка блока: мягко отталкивает в сторону.
            if (p.x < midX) {
              p.x = block.left - p.rad - 1;
              if (p.vx > 0) p.vx = -Math.abs(p.vx) * 0.35;
              p.vx -= 30 * dt;
            } else {
              p.x = block.right + p.rad + 1;
              if (p.vx < 0) p.vx = Math.abs(p.vx) * 0.35;
              p.vx += 30 * dt;
            }
          } else if (p.vy > 0) {
            const prevBottom = prevY + p.hh;
            const nextBottom = p.y + p.hh;
            const hit = findLanding(p, prevBottom, nextBottom);
            if (hit) {
              if (p.bounces === 0 && p.vy > 380 && Math.random() < 0.25) {
                p.y = hit.top - p.hh;
                p.vy = -p.vy * 0.22;
                p.vx += (Math.random() - 0.5) * 60;
                p.bounces++;
              } else {
                p.y = hit.top - p.hh;
                p.landed = true;
                p.rot = Math.round(p.rot / Math.PI) * Math.PI;
                settled.push(p);
                landedCount++;
              }
            }
          }
        }
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      if (!p.landed) ctx.scale(1, 0.35 + 0.65 * Math.abs(Math.cos(p.wobble)));
      else ctx.scale(1, 0.9);
      ctx.fillStyle = p.color;
      if (p.shape === "circle") {
        ctx.beginPath();
        ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }
      ctx.restore();
    }

    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
}
form.onsubmit = e => {
  e.preventDefault();
  if (page === 0) return show(1);
  const current = form.querySelector("fieldset:not([hidden])");
  const q = questions[page - 1];
  if (q.type === "multi" && !current.querySelector("input:checked")) {
    const box = current.querySelector("input");
    box.setCustomValidity("Выберите хотя бы один ответ");
    box.reportValidity();
    box.setCustomValidity("");
    return;
  }
  if (page < total) return show(page + 1);
  form.querySelectorAll("fieldset").forEach(el => {
    el.disabled = false;
  });
  const data = new FormData(form);
  const errors = questions.map((_, i) => i + 1).filter(n => !isCorrect(questions[n - 1], n, data));
  const person = ["surname", "first", "middle", "group"].map(k => data.get(k).trim()).filter(Boolean).join(" ");
  const score = total - errors.length;
  const percent = Math.round(score * 100 / total);

  const get = id => document.getElementById(id);
  stopAudio();
  form.hidden = true;
  get("results").hidden = false;
  get("student").textContent = person;
  const ring = get("ring");
  ring.style.setProperty("--score", "0%");
  requestAnimationFrame(() => requestAnimationFrame(() => {
    ring.style.setProperty("--score", percent + "%");
  }));
  const percentEl = get("percent");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    percentEl.textContent = percent + "%";
  } else {
    const started = performance.now();
    const tick = now => {
      const progress = Math.min(1, (now - started) / 900);
      const eased = 1 - Math.pow(1 - progress, 3);
      percentEl.textContent = Math.round(percent * eased) + "%";
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  get("headline").textContent = score === total ? "Все ответы верны!" : score >= Math.ceil(total * 0.8) ? "Отличный результат!" : "Тест завершён";
  get("points").textContent = `Верно: ${score} из ${total}  ·  Ошибок: ${errors.length}`;
  const review = get("review");
  review.replaceChildren();
  questions.forEach((item, i) => {
    const n = i + 1;
    const wrong = errors.includes(n);
    const detail = document.createElement("details");
    if (wrong) detail.className = "miss";
    const summary = document.createElement("summary");
    const badge = document.createElement("span");
    badge.textContent = wrong ? "Ошибка" : "✓ Верно";
    summary.append(badge, "Вопрос " + n);
    detail.append(summary);
    function line(value) {
      const p = document.createElement("p");
      p.textContent = value;
      detail.append(p);
    }
    line(item.title);
    line("Ваш ответ: " + formatUser(item, n, data));
    if (wrong) line("Правильный ответ: " + formatCorrect(item));
    detail.style.setProperty("--i", i);
    review.append(detail);
  });
  get("headline").focus();
  window.scrollTo(0, 0);
  launchConfetti();
  get("again").onclick = () => {
    stopAudio();
    if (stopConfetti) stopConfetti();
    form.reset();
    for (const k of ["surname", "first", "middle", "group"]) form.elements.namedItem(k).value = data.get(k);
    get("results").hidden = true;
    form.hidden = false;
    show(0, true);
  };
};
