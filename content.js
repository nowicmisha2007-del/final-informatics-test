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
  const palette = [
    [255, 196, 218], [255, 172, 203], [166, 237, 196], [150, 223, 206],
    [255, 209, 102], [164, 154, 229], [255, 153, 91], [255, 246, 221]
  ];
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

  function randomQuat() {
    const u1 = Math.random();
    const u2 = Math.random() * Math.PI * 2;
    const u3 = Math.random() * Math.PI * 2;
    const r1 = Math.sqrt(1 - u1);
    const r2 = Math.sqrt(u1);
    return [r1 * Math.sin(u2), r1 * Math.cos(u2), r2 * Math.sin(u3), r2 * Math.cos(u3)];
  }

  // Вращение в полёте: обновляем кватернион ориентации по угловой скорости.
  function spin(p, dt) {
    const qx = p.qx, qy = p.qy, qz = p.qz, qw = p.qw;
    const wx = p.wx, wy = p.wy, wz = p.wz;
    const nx = qx + 0.5 * (wx * qw + wy * qz - wz * qy) * dt;
    const ny = qy + 0.5 * (wy * qw + wz * qx - wx * qz) * dt;
    const nz = qz + 0.5 * (wz * qw + wx * qy - wy * qx) * dt;
    const nw = qw - 0.5 * (wx * qx + wy * qy + wz * qz) * dt;
    const len = Math.hypot(nx, ny, nz, nw) || 1;
    p.qx = nx / len;
    p.qy = ny / len;
    p.qz = nz / len;
    p.qw = nw / len;
  }

  function slerpInto(p, a, b, t) {
    let ax = a[0], ay = a[1], az = a[2], aw = a[3];
    let bx = b[0], by = b[1], bz = b[2], bw = b[3];
    let cos = ax * bx + ay * by + az * bz + aw * bw;
    if (cos < 0) {
      cos = -cos;
      bx = -bx; by = -by; bz = -bz; bw = -bw;
    }
    let s0, s1;
    if (cos > 0.9995) {
      s0 = 1 - t;
      s1 = t;
    } else {
      const th = Math.acos(cos);
      const sn = Math.sin(th);
      s0 = Math.sin((1 - t) * th) / sn;
      s1 = Math.sin(t * th) / sn;
    }
    const qx = ax * s0 + bx * s1;
    const qy = ay * s0 + by * s1;
    const qz = az * s0 + bz * s1;
    const qw = aw * s0 + bw * s1;
    const len = Math.hypot(qx, qy, qz, qw) || 1;
    p.qx = qx / len;
    p.qy = qy / len;
    p.qz = qz / len;
    p.qw = qw / len;
  }

  const count = Math.min(440, Math.max(120, Math.round(width / 6)));
  const fallScale = Math.max(1, height / 820);
  // Часть конфетти летит за зелёной карточкой (в глубине): она скрыта ею,
  // выныривает под нижним краем и оседает на полу под карточкой.
  const gapBelow = height - block.bottom;
  const behindShare = gapBelow > 60 ? Math.min(0.65, ((block.right - block.left) / width) * 1.25) : 0;
  for (let i = 0; i < count; i++) {
    const size = 6 + Math.random() * 9;
    const h = size * (0.5 + Math.random() * 0.9);
    const shape = Math.random() < 0.22 ? "circle" : "rect";
    const halfW = size / 2;
    const hh0 = (shape === "circle" ? size : h) * 0.45;
    const rad = Math.hypot(halfW, hh0) * 1.07;
    const q = randomQuat();
    const verts = [];
    if (shape === "circle") {
      const seg = 10;
      for (let k = 0; k < seg; k++) {
        const a = k / seg * Math.PI * 2;
        verts.push(Math.cos(a) * halfW, Math.sin(a) * hh0);
      }
    } else {
      verts.push(-halfW, -hh0, halfW, -hh0, halfW, hh0, -halfW, hh0);
    }
    pieces.push({
      x: halfW + 4 + Math.random() * Math.max(1, width - size - 8),
      y: -24 - Math.random() * 120,
      w: size,
      h,
      halfW,
      hh: hh0,
      hh0,
      rad,
      verts,
      qx: q[0],
      qy: q[1],
      qz: q[2],
      qw: q[3],
      wx: (Math.random() < 0.5 ? -1 : 1) * (2.2 + Math.random() * 6.5),
      wy: (Math.random() < 0.5 ? -1 : 1) * (2.2 + Math.random() * 6.5),
      wz: (Math.random() - 0.5) * 7,
      vx: (Math.random() - 0.5) * 90,
      vy: (90 + Math.random() * 170) * Math.sqrt(fallScale),
      gravity: (440 + Math.random() * 170) * fallScale,
      sway: 12 + Math.random() * 26,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 2.2 + Math.random() * 3.2,
      delay: Math.random() * 650,
      sliding: false,
      slideDir: 0,
      bounces: 0,
      landed: false,
      settleT: 0,
      settleFrom: null,
      settleTo: null,
      rgb: palette[Math.floor(Math.random() * palette.length)],
      shape,
      behind: Math.random() < behindShare
    });
  }

  function findLanding(p, prevBottom, nextBottom) {
    let hit = null;
    const test = (top, owner) => {
      if (top < prevBottom - 1.5 || top > nextBottom) return;
      const y = top - p.hh;
      if (!p.behind && inBlock(p.x, y, p.rad)) return;
      if (!hit || top < hit.top) hit = { top, owner };
    };
    test(height - 4, null);
    for (const b of settled) {
      const overlap = p.halfW + b.halfW - Math.abs(p.x - b.x);
      if (overlap < Math.min(p.halfW, b.halfW) * 0.55) continue;
      test(b.y - b.hh, b);
    }
    return hit;
  }

  function landPiece(p, top) {
    const m00 = 1 - 2 * (p.qy * p.qy + p.qz * p.qz);
    const m10 = 2 * (p.qx * p.qy + p.qz * p.qw);
    const m22 = 1 - 2 * (p.qx * p.qx + p.qy * p.qy);
    const yaw = Math.hypot(m00, m10) > 0.2 ? Math.atan2(m10, m00) : (Math.random() - 0.5) * 2.4;
    const c = Math.abs(Math.cos(yaw));
    const s = Math.abs(Math.sin(yaw));
    const extX = c * p.halfW + s * p.hh0;
    const extY = s * p.halfW + c * p.hh0;
    p.halfW = extX;
    p.hh = extY;
    p.y = top - extY;
    p.landed = true;
    p.sliding = false;
    p.settleFrom = [p.qx, p.qy, p.qz, p.qw];
    p.settleTo = m22 < 0
      ? [Math.cos(yaw / 2), Math.sin(yaw / 2), 0, 0]
      : [0, 0, Math.sin(yaw / 2), Math.cos(yaw / 2)];
    p.settleT = 0;
    settled.push(p);
    landedCount++;
  }

  const PERSP = 150;
  function fillPath(pts, oy, style) {
    ctx.beginPath();
    ctx.moveTo(pts[0], pts[1] + oy);
    for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1] + oy);
    ctx.closePath();
    ctx.fillStyle = style;
    ctx.fill();
  }

  function strokePath(pts, style) {
    ctx.beginPath();
    ctx.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
    ctx.closePath();
    ctx.lineJoin = "round";
    ctx.lineWidth = 0.7;
    ctx.strokeStyle = style;
    ctx.stroke();
  }

  function renderPiece(p) {
    const qx = p.qx, qy = p.qy, qz = p.qz, qw = p.qw;
    const m00 = 1 - 2 * (qy * qy + qz * qz);
    const m01 = 2 * (qx * qy - qz * qw);
    const m02 = 2 * (qx * qz + qy * qw);
    const m10 = 2 * (qx * qy + qz * qw);
    const m11 = 1 - 2 * (qx * qx + qz * qz);
    const m12 = 2 * (qy * qz - qx * qw);
    const m20 = 2 * (qx * qz - qy * qw);
    const m21 = 2 * (qy * qz + qx * qw);
    const m22 = 1 - 2 * (qx * qx + qy * qy);

    const v = p.verts;
    const pts = [];
    for (let i = 0; i < v.length; i += 2) {
      const lx = v[i];
      const ly = v[i + 1];
      const X = m00 * lx + m01 * ly;
      const Y = m10 * lx + m11 * ly;
      const Z = m20 * lx + m21 * ly;
      const f = PERSP / (PERSP - Z);
      pts.push(p.x + X * f, p.y + Y * f);
    }

    if (p.landed) fillPath(pts, 1.7, "rgba(48, 10, 30, 0.28)");

    const dot = -0.36 * m02 - 0.46 * m12 + 0.81 * m22;
    const k = m22 >= 0
      ? 0.72 + 0.34 * Math.max(0, dot)
      : 0.5 + 0.26 * Math.max(0, -dot);
    const r = Math.min(255, Math.round(p.rgb[0] * k));
    const g = Math.min(255, Math.round(p.rgb[1] * k));
    const b = Math.min(255, Math.round(p.rgb[2] * k));
    fillPath(pts, 0, "rgb(" + r + "," + g + "," + b + ")");
    if (!p.landed) {
      strokePath(pts, "rgba(60, 20, 45, 0.22)");
    }
  }

  function drawPiece(p) {
    const margin = p.w + 4;
    if (p.behind && p.x + margin > block.left && p.x - margin < block.right &&
        p.y + margin > block.top && p.y - margin < block.bottom) {
      // Кусочек за карточкой: всё, что попадает на её прямоугольник, не рисуем.
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, width, height);
      ctx.rect(block.left, block.top, block.right - block.left, block.bottom - block.top);
      ctx.clip("evenodd");
      renderPiece(p);
      ctx.restore();
    } else {
      renderPiece(p);
    }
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

      if (p.landed) {
        if (p.settleT < 1) {
          p.settleT = Math.min(1, p.settleT + dt / 0.16);
          const e = 1 - Math.pow(1 - p.settleT, 3);
          slerpInto(p, p.settleFrom, p.settleTo, e);
        }
        continue;
      }

      if (p.sliding) {
        // Скользит по верхней кромке блока к ближайшему краю и падает с него.
        p.vx += p.slideDir * 1450 * dt;
        if (Math.abs(p.vx) > 680) p.vx = p.slideDir * 680;
        p.x += p.vx * dt;
        p.wobble += p.wobbleSpeed * 0.6 * dt;
        spin(p, dt);
        p.y = block.top - p.rad - 1;
        if (p.slideDir < 0 ? p.x <= block.left - p.rad - 1 : p.x >= block.right + p.rad + 1) {
          p.x = p.slideDir < 0 ? block.left - p.rad - 1 : block.right + p.rad + 1;
          p.sliding = false;
          p.vy = 40 + Math.random() * 60;
          p.vx = p.slideDir * (55 + Math.random() * 100);
          p.wx *= 0.6;
          p.wy *= 0.6;
        }
      } else {
        const prevY = p.y;
        p.vy += p.gravity * dt;
        p.vx *= Math.pow(0.992, dt * 60);
        p.x += (p.vx + Math.sin(p.wobble) * p.sway) * dt;
        p.y += p.vy * dt;
        p.wobble += p.wobbleSpeed * dt;
        spin(p, dt);

        if (p.x < p.rad + 4) {
          p.x = p.rad + 4;
          p.vx = Math.abs(p.vx) * 0.45;
        } else if (p.x > width - p.rad - 4) {
          p.x = width - p.rad - 4;
          p.vx = -Math.abs(p.vx) * 0.45;
        }

        const spanX = !p.behind && p.x + p.rad > block.left && p.x - p.rad < block.right;
        if (spanX && p.vy > 0 && prevY + p.rad <= block.top + 1.5 && p.y + p.rad >= block.top) {
          // Попало на верх блока — не приземляется, а соскальзывает в сторону.
          p.y = block.top - p.rad - 1;
          p.vy = 0;
          p.sliding = true;
          p.slideDir = p.x < midX ? -1 : 1;
          p.vx = p.slideDir * (70 + Math.random() * 80);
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
            const owner = hit.owner;
            const stable = !owner || Math.abs(p.x - owner.x) >= (p.halfW + owner.halfW) * 0.36;
            if (p.bounces === 0 && p.vy > 380 && Math.random() < 0.22) {
              p.y = hit.top - p.hh;
              p.vy = -p.vy * 0.22;
              p.vx += (Math.random() - 0.5) * 60;
              p.bounces++;
            } else if (!stable) {
              // Лежит не по центру нижнего кусочка — соскальзывает вбок к краю кучки.
              const dir = p.x === owner.x ? (Math.random() < 0.5 ? -1 : 1) : (p.x < owner.x ? -1 : 1);
              p.y = hit.top - p.hh;
              p.vy = 0;
              p.x += dir * (1.3 + Math.random() * 0.9);
              p.vx = dir * (60 + Math.random() * 50);
              p.wx = (Math.random() < 0.5 ? -1 : 1) * (2 + Math.random() * 5);
              p.wy = (Math.random() < 0.5 ? -1 : 1) * (2 + Math.random() * 5);
            } else {
              landPiece(p, hit.top);
            }
          }
        }
      }
    }

    // Сначала летящие, потом лежащие (в порядке приземления — верхние поверх нижних).
    for (const p of pieces) {
      if (elapsed >= p.delay && !p.landed) drawPiece(p);
    }
    for (const p of settled) drawPiece(p);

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
