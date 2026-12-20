const tone = s => { const m = s.normalize("NFD").match(/[\u0304\u0301\u030c\u0300]/); return m ? "\u0304\u0301\u030c\u0300".indexOf(m[0]) + 1 : 0; };
const tint = (text, py) => py === "" ? text : `<span class="t${tone(py)}">${text}</span>`;
const tintWord = (zh, py) => [...zh].map((c, i) => tint(c, py.split(" ")[i])).join("");

const play = (id, zh) =>
  `<button type="button" class="play" data-audio="${id}" aria-label="Play ${zh}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2l10 6-10 6z"/></svg></button>`;

// Static stroke diagram: an arrow along each stroke, with its number near where the stroke starts.
// The data has y pointing up, so it is flipped here.
const strokeDiagram = c => {
  const { strokes, medians } = strokeData[c];
  const lines = medians.map(m => m.map(([x, y]) => [x, 900 - y]));
  const dots = lines.map(line => line.slice(1).flatMap(([x, y], i) => {
    const [px, py] = line[i], steps = Math.ceil(Math.hypot(x - px, y - py) / 15);
    return Array.from({ length: steps + 1 }, (_, k) => [px + (x - px) * k / steps, py + (y - py) * k / steps]);
  }));
  const R = 32, placed = [];
  lines.forEach((line, s) => {
    const [sx, sy] = line[0];
    let best = null;
    for (let r = 0; r <= 110; r += 10) for (let a = 0; a < 360; a += 15) {
      const x = sx + r * Math.cos(a * Math.PI / 180), y = sy + r * Math.sin(a * Math.PI / 180);
      if (x < R || y < R || x > 1024 - R || y > 1024 - R) continue;
      let cost = r * 1.5;
      for (const [qx, qy] of placed) cost += Math.max(0, 2 * R + 6 - Math.hypot(x - qx, y - qy)) * 100;
      dots.forEach((d, t) => { for (const [qx, qy] of d) cost += Math.max(0, R + 8 - Math.hypot(x - qx, y - qy)) * (t === s ? 0.6 : 2); });
      // Stay closer to this stroke's start than to any other start.
      lines.forEach((o, t) => { if (t !== s) cost += Math.max(0, r + 15 - Math.hypot(x - o[0][0], y - o[0][1])) * 6; });
      if (!best || cost < best[0]) best = [cost, x, y];
    }
    placed.push(best.slice(1));
  });
  const arrow = line => {
    const [ex, ey] = line.at(-1);
    const from = line.findLast(([x, y]) => Math.hypot(ex - x, ey - y) > 25) ?? line[0];
    const a = Math.atan2(ey - from[1], ex - from[0]);
    const wing = d => `${ex - 42 * Math.cos(a + d)} ${ey - 42 * Math.sin(a + d)}`;
    return `<path class="way" d="M${line.map(p => p.join(" ")).join("L")}M${wing(0.55)}L${ex} ${ey}L${wing(-0.55)}"/>`;
  };
  return `<svg class="strokes" viewBox="0 0 1024 1024" role="img" aria-label="Stroke order of ${c}, ${strokes.length} strokes">` +
    `<path class="guide" d="M512 0V1024M0 512H1024"/>` +
    `<g transform="translate(0 900) scale(1 -1)">${strokes.map(d => `<path class="ink" d="${d}"/>`).join("")}</g>` +
    lines.map(arrow).join("") +
    placed.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${R}"/><text x="${x}" y="${y + 16}">${i + 1}</text>`).join("") + "</svg>";
};

const breakdown = zh => [...new Set(zh)].map(c => {
  const [py, en, comps, note] = chars[c];
  return `<div class="char"><div><b lang="zh-CN">${tint(c, py)}</b> ${py} · ${en}` +
    (comps.length ? `<dl>${comps.map(([p, ppy, pen]) => `<dt lang="zh-CN">${tint(p, ppy)}</dt><dd>${ppy ? ppy + " · " : ""}${pen}</dd>`).join("")}</dl>` : "") +
    (note ? `<p class="soft">${note}</p>` : "") + `</div>${strokeDiagram(c)}</div>`;
}).join("");

// New words keep their tone colors in dialogues. lesson.plain lists longer words that contain a new
// word but aren't new themselves; lesson.inDialogue gives readings that differ inside a sentence.
const vocab = new Map(lesson.parts.flatMap(p => p.words).map(([zh, py]) => [zh, lesson.inDialogue[zh] ?? py]));
const vocabRe = new RegExp([...vocab.keys(), ...lesson.plain].sort((a, b) => b.length - a.length).join("|"), "g");
const tintLine = zh => zh.replace(vocabRe, w => vocab.has(w) ? tintWord(w, vocab.get(w)) : w);

const navbar = `<nav class="bar" aria-label="Lessons"><div>
  <a class="home" href="../index.html">HSK 1</a>
  <button type="button" class="menu" aria-expanded="false" aria-controls="lessons">Lesson ${lesson.number}<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 5h12l-6 7z"/></svg></button>
  <div id="lessons">${lessons.map(([num, title]) =>
    `<a href="../lesson${num}/index.html"${num === lesson.number ? ' aria-current="page"' : ""}>Lesson ${num}<span lang="zh-CN">${title}</span></a>`).join("")}</div>
</div></nav>`;

const header = `<header>
  <h1 lang="zh-CN">${lesson.title}</h1>
  <p>${lesson.pinyin}</p>
  <p class="soft">Lesson ${lesson.number} · ${lesson.english}</p>
  <div class="jump">${lesson.parts.map((_, i) => `<a href="#part${i + 1}">Part ${i + 1}</a>`).join("")}</div>
  <div class="legend" aria-label="Tone colors">
    <span class="t1">ˉ 1st tone</span><span class="t2">ˊ 2nd tone</span><span class="t3">ˇ 3rd tone</span><span class="t4">ˋ 4th tone</span><span class="t0">· neutral</span>
  </div>
</header>`;

// Word n (counted across all parts) plays audio/wNN.mp3; line l of dialogue d plays audio/d{d}_{l}.mp3.
let n = 0;
const content = lesson.parts.map(({ words, scene, lines }, i) => {
  const p = i + 1;
  return `<section class="words" id="part${p}"><div class="head"><h2>New words ${p}</h2></div><ul>` + words.map(([zh, py, en, shown]) => {
    const id = "w" + String(++n).padStart(2, "0");
    return `<li><div class="text"><span class="zh" lang="zh-CN">${tintWord(zh, py)}</span><span>${shown ?? py.replaceAll(" ", "")}</span><div class="soft">${en}</div></div>` +
      `<button type="button" class="toggle" aria-expanded="false" aria-controls="${id}" aria-label="Breakdown of ${zh}">Breakdown</button>${play(id, zh)}` +
      `<div class="parts" id="${id}" data-word="${zh}" hidden></div></li>`;
  }).join("") + `</ul></section>
  <section class="dialogue"><div class="head"><h2>Dialogue ${p}</h2><button type="button" class="pinyin">Hide pinyin</button></div><p class="soft">${scene}</p><ul>` + lines.map(([who, zh, py, en], l) =>
    `<li><div class="text"><div class="soft" lang="zh-CN">${who}</div><div class="zh" lang="zh-CN">${tintLine(zh)}</div><div class="py">${py}</div><div class="soft">${en}</div></div>${play(`d${p}_${l + 1}`, zh)}</li>`
  ).join("") + "</ul></section>";
}).join("");

document.body.insertAdjacentHTML("afterbegin", `${navbar}<div class="page">${header}<main>${content}</main></div>`);

const player = new Audio();
let current = null;
const stop = () => { current?.classList.remove("playing"); current = null; };
player.addEventListener("ended", stop);
player.addEventListener("error", stop);

const menu = document.querySelector(".menu");
const setMenu = open => menu.setAttribute("aria-expanded", String(open));
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

document.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (b === menu) return setMenu(menu.getAttribute("aria-expanded") !== "true");
  if (!e.target.closest("#lessons")) setMenu(false);
  if (!b) return;
  if (b.matches(".toggle")) {
    const panel = document.getElementById(b.getAttribute("aria-controls"));
    // Built on first open: placing the stroke numbers is too slow to do for every word on page load.
    if (!panel.innerHTML) panel.innerHTML = breakdown(panel.dataset.word);
    panel.hidden = !panel.hidden;
    b.setAttribute("aria-expanded", String(!panel.hidden));
  } else if (b.matches(".pinyin")) {
    const hidden = b.closest("section").classList.toggle("hide-pinyin");
    b.textContent = hidden ? "Show pinyin" : "Hide pinyin";
  } else if (b.matches(".play")) {
    stop();
    current = b;
    b.classList.add("playing");
    player.src = `audio/${b.dataset.audio}.mp3`;
    player.play().catch(() => {});
  }
});
