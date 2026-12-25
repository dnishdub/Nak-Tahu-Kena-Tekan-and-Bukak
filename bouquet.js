const canvas = document.querySelector("#bouquetCanvas");
const screen = canvas.getContext("2d", { alpha: false });
const art = document.createElement("canvas");
art.width = 480;
art.height = 850;
const pen = art.getContext("2d", { willReadFrequently: true });
const glyphs = "  .,:;irsXA253hMHGS#9B&@";
const flowers = [
  { x: 122, y: 218, s: .88, turn: -.2 }, { x: 172, y: 176, s: .91, turn: -.09 },
  { x: 232, y: 151, s: 1.04, turn: -.02 }, { x: 290, y: 176, s: .97, turn: .09 },
  { x: 345, y: 217, s: .86, turn: .19 }, { x: 98, y: 285, s: .87, turn: -.2 },
  { x: 153, y: 267, s: .98, turn: -.12 }, { x: 211, y: 255, s: .99, turn: -.03 },
  { x: 273, y: 265, s: .98, turn: .1 }, { x: 332, y: 286, s: .88, turn: .2 },
  { x: 132, y: 337, s: .82, turn: -.15 }, { x: 191, y: 327, s: .9, turn: -.04 },
  { x: 253, y: 333, s: .9, turn: .08 }, { x: 310, y: 342, s: .8, turn: .16 },
];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const openedAt = performance.now();
let frameRequest = 0;
let lastDrawAt = 0;

const clamp01 = (value) => Math.max(0, Math.min(1, value));
const easeOut = (value) => 1 - Math.pow(1 - clamp01(value), 3);
const smooth = (value) => {
  const t = clamp01(value);
  return t * t * (3 - 2 * t);
};

function line(x1, y1, x2, y2, width, color, bend = 0) {
  pen.beginPath();
  pen.moveTo(x1, y1);
  pen.bezierCurveTo(x1 + bend, y1 + (y2 - y1) * .32, x2 - bend, y1 + (y2 - y1) * .7, x2, y2);
  pen.lineWidth = width;
  pen.lineCap = "round";
  pen.strokeStyle = color;
  pen.stroke();
}

function drawLeaf(x, y, length, angle, light, growth) {
  if (growth <= 0) return;
  pen.save();
  pen.translate(x, y);
  pen.rotate(angle);
  const reach = length * growth;
  const leaf = pen.createLinearGradient(0, 0, reach, -reach * .42);
  leaf.addColorStop(0, "#284b38");
  leaf.addColorStop(.55, light);
  leaf.addColorStop(1, "#a0b77b");
  pen.beginPath();
  pen.moveTo(0, 0);
  pen.bezierCurveTo(reach * .28, -reach * .24, reach * .76, -reach * .55, reach, -reach * .39);
  pen.bezierCurveTo(reach * .82, -reach * .07, reach * .39, reach * .13, 0, 0);
  pen.fillStyle = leaf;
  pen.fill();
  pen.strokeStyle = "rgba(33,72,49,.75)";
  pen.lineWidth = 1.3;
  pen.stroke();
  pen.beginPath();
  pen.moveTo(2, -1);
  pen.quadraticCurveTo(reach * .48, -reach * .2, reach * .91, -reach * .38);
  pen.strokeStyle = "rgba(211,220,166,.44)";
  pen.lineWidth = 1;
  pen.stroke();
  pen.restore();
}

function drawWrapper(build, seconds) {
  if (build <= 0) return;
  pen.save();
  pen.globalAlpha = build;
  pen.translate(240, 465);
  pen.scale(1, .08 + .92 * easeOut(build));
  pen.translate(-240, -465);

  const kraft = pen.createLinearGradient(85, 0, 395, 0);
  kraft.addColorStop(0, "#87613e");
  kraft.addColorStop(.18, "#d0ae78");
  kraft.addColorStop(.49, "#efd7ab");
  kraft.addColorStop(.76, "#c39a67");
  kraft.addColorStop(1, "#8d6743");
  pen.beginPath();
  pen.moveTo(91, 287);
  pen.quadraticCurveTo(119, 279, 146, 297);
  pen.quadraticCurveTo(239, 349, 334, 297);
  pen.quadraticCurveTo(363, 280, 390, 289);
  pen.lineTo(314, 626);
  pen.quadraticCurveTo(240, 655, 166, 626);
  pen.closePath();
  pen.fillStyle = kraft;
  pen.fill();
  pen.strokeStyle = "rgba(245,218,171,.7)";
  pen.lineWidth = 3;
  pen.stroke();

  pen.save();
  pen.clip();
  const crease = pen.createLinearGradient(115, 320, 376, 610);
  crease.addColorStop(0, "rgba(255,236,193,.28)");
  crease.addColorStop(.38, "rgba(83,54,34,.23)");
  crease.addColorStop(.68, "rgba(255,231,182,.28)");
  crease.addColorStop(1, "rgba(73,45,30,.28)");
  pen.fillStyle = crease;
  pen.fillRect(82, 285, 320, 375);
  for (let i = 0; i < 16; i++) {
    const x = 100 + i * 19;
    pen.beginPath();
    pen.moveTo(x, 302);
    pen.lineTo(240 + (x - 240) * .28, 636);
    pen.strokeStyle = i % 3 === 0 ? "rgba(255,236,195,.24)" : "rgba(85,55,34,.11)";
    pen.lineWidth = i % 4 === 0 ? 2 : 1;
    pen.stroke();
  }
  pen.restore();
  pen.beginPath();
  pen.moveTo(91, 287);
  pen.quadraticCurveTo(239, 355, 390, 289);
  pen.strokeStyle = "rgba(255,238,199,.9)";
  pen.lineWidth = 3;
  pen.stroke();

  pen.beginPath();
  pen.moveTo(166, 626);
  pen.quadraticCurveTo(238, 645, 314, 626);
  pen.lineTo(291, 690);
  pen.quadraticCurveTo(240, 711, 189, 690);
  pen.closePath();
  const gathered = pen.createLinearGradient(160, 640, 318, 690);
  gathered.addColorStop(0, "#8f6845");
  gathered.addColorStop(.52, "#ead0a1");
  gathered.addColorStop(1, "#9b7149");
  pen.fillStyle = gathered;
  pen.fill();
  pen.strokeStyle = "rgba(245,220,181,.7)";
  pen.lineWidth = 2;
  pen.stroke();

  const tieAt = smooth((seconds - 1.05) / .55);
  if (tieAt > 0) drawRibbon(tieAt);
  pen.restore();
}

function drawRibbon(progress) {
  pen.save();
  pen.globalAlpha = progress;
  pen.translate(240, 638);
  pen.scale(.15 + .85 * progress, .15 + .85 * progress);
  const silk = pen.createLinearGradient(-88, -18, 88, 25);
  silk.addColorStop(0, "#a63d5b");
  silk.addColorStop(.35, "#ef93a5");
  silk.addColorStop(.7, "#d55b79");
  silk.addColorStop(1, "#f5adba");
  pen.beginPath();
  pen.moveTo(-8, -2);
  pen.bezierCurveTo(-58, -47, -111, -31, -93, -5);
  pen.bezierCurveTo(-80, 14, -43, 14, -8, 2);
  pen.bezierCurveTo(-39, 27, -47, 61, -29, 66);
  pen.bezierCurveTo(-8, 70, -2, 34, 0, 5);
  pen.bezierCurveTo(33, 25, 81, 21, 84, 1);
  pen.bezierCurveTo(88, -20, 42, -37, 8, -4);
  pen.bezierCurveTo(35, -49, 27, -73, 10, -66);
  pen.bezierCurveTo(-5, -59, -7, -29, -8, -2);
  pen.closePath();
  pen.fillStyle = silk;
  pen.fill();
  pen.strokeStyle = "#9c3d58";
  pen.lineWidth = 2.5;
  pen.stroke();
  pen.beginPath();
  pen.ellipse(0, 0, 13, 12, 0, 0, Math.PI * 2);
  pen.fillStyle = "#c94f6c";
  pen.fill();
  pen.strokeStyle = "#8f354f";
  pen.lineWidth = 2;
  pen.stroke();
  pen.restore();
}

function flowerArrival(seconds, index) {
  const start = .62 + index * .105;
  const duration = 1.32;
  return easeOut((seconds - start) / duration);
}

function drawStemBloomPair(flower, index, seconds) {
  const growth = smooth((seconds - .08 - index * .025) / 1.25);
  const x = flower.x;
  const bloomBase = flower.y + 22 * flower.s;
  const stemBottom = 627;
  const currentEnd = stemBottom + (bloomBase - stemBottom) * growth;
  const sway = Math.sin(seconds * 1.1 + index * .8) * 2.2;
  const stemShade = pen.createLinearGradient(x - 6, 0, x + 6, 0);
  stemShade.addColorStop(0, "#244632");
  stemShade.addColorStop(.47, "#638b54");
  stemShade.addColorStop(1, "#bdd080");
  line(x, stemBottom, x + sway, currentEnd, 5.5 * flower.s, stemShade, (index - 6) * 1.6);
  if (growth > .38) {
    const leafProgress = smooth((growth - .38) / .42);
    drawLeaf(x + 1, 515 + (flower.x - 240) * .11, 48 * flower.s, index % 2 ? -.69 : 3.78, "#72975b", leafProgress);
    if (index % 3 !== 1) drawLeaf(x, 565 + (flower.x - 240) * .06, 35 * flower.s, index % 2 ? 3.85 : -.62, "#87a368", leafProgress * .86);
  }

  const progress = flowerArrival(seconds, index);
  if (progress <= 0) return;
  const fromX = flower.x + (index % 2 ? 135 : -145);
  const fromY = 533 + (index % 4) * 25;
  const angle = index * 2.399;
  const spiral = (1 - progress) * (index % 2 ? 43 : -43);
  const px = fromX + (flower.x - fromX) * progress + Math.cos(angle + seconds * 1.6) * spiral;
  const py = fromY + (flower.y - fromY) * progress + Math.sin(angle + seconds * 1.6) * spiral * .48;
  const bob = progress >= 1 ? Math.sin(seconds * 1.45 + index * .83) * 1.8 : 0;
  drawTulip(px, py + bob, flower.s * (.2 + .8 * progress), flower.turn * (1 - progress) + Math.sin(seconds * 1.1 + index) * .012, progress, index);
}

function drawTulip(x, baseY, scale, turn, progress, index) {
  pen.save();
  pen.translate(x, baseY);
  pen.rotate(turn);
  pen.scale(scale, scale);
  const palettes = [
    ["#ffd8d8", "#ed8094", "#b84260"], ["#ffe0d5", "#f0959c", "#c44b69"],
    ["#ffcbd4", "#e96d88", "#a9385b"], ["#ffe4d9", "#f28b9a", "#bd4864"],
  ];
  const colors = palettes[index % palettes.length];
  const bloom = pen.createLinearGradient(-20, -83, 17, 9);
  bloom.addColorStop(0, colors[0]);
  bloom.addColorStop(.44, colors[1]);
  bloom.addColorStop(1, colors[2]);
  pen.beginPath();
  pen.moveTo(-31, 4);
  pen.bezierCurveTo(-41, -21, -32, -58, -19, -72);
  pen.bezierCurveTo(-11, -58, -5, -52, 0, -51);
  pen.bezierCurveTo(8, -52, 12, -60, 19, -72);
  pen.bezierCurveTo(33, -55, 41, -22, 31, 4);
  pen.quadraticCurveTo(0, 14, -31, 4);
  pen.closePath();
  pen.fillStyle = bloom;
  pen.fill();
  pen.strokeStyle = "rgba(133,45,68,.84)";
  pen.lineWidth = 2;
  pen.stroke();

  pen.beginPath();
  pen.moveTo(-29, -4);
  pen.bezierCurveTo(-35, -28, -25, -53, -14, -64);
  pen.bezierCurveTo(-7, -49, -8, -22, -4, 4);
  pen.quadraticCurveTo(-20, 8, -29, -4);
  pen.fillStyle = "rgba(255,215,218,.53)";
  pen.fill();
  pen.beginPath();
  pen.moveTo(29, -4);
  pen.bezierCurveTo(36, -29, 25, -53, 14, -64);
  pen.bezierCurveTo(8, -48, 8, -20, 4, 4);
  pen.quadraticCurveTo(20, 8, 29, -4);
  pen.fillStyle = "rgba(173,47,79,.3)";
  pen.fill();
  pen.beginPath();
  pen.moveTo(-12, 2);
  pen.bezierCurveTo(-17, -20, -9, -45, 0, -51);
  pen.bezierCurveTo(11, -42, 16, -16, 12, 3);
  pen.quadraticCurveTo(0, 10, -12, 2);
  pen.fillStyle = "rgba(247,143,157,.84)";
  pen.fill();
  pen.strokeStyle = "rgba(190,67,93,.65)";
  pen.lineWidth = 1;
  pen.stroke();
  pen.beginPath();
  pen.moveTo(-16, -29);
  pen.quadraticCurveTo(-12, -57, -5, -63);
  pen.moveTo(16, -29);
  pen.quadraticCurveTo(12, -57, 5, -63);
  pen.strokeStyle = "rgba(255,239,225,.75)";
  pen.lineWidth = 2;
  pen.stroke();
  pen.restore();
}

function drawDriftingPetal(x, y, rotation, scale, alpha) {
  pen.save();
  pen.globalAlpha = alpha;
  pen.translate(x, y);
  pen.rotate(rotation);
  pen.scale(scale, scale);
  pen.beginPath();
  pen.moveTo(0, 9);
  pen.bezierCurveTo(-11, 1, -8, -12, 0, -16);
  pen.bezierCurveTo(8, -12, 11, 1, 0, 9);
  pen.fillStyle = "#f197a7";
  pen.fill();
  pen.strokeStyle = "rgba(255,222,220,.76)";
  pen.lineWidth = 1;
  pen.stroke();
  pen.restore();
}

function drawAmbient(seconds) {
  const haze = pen.createRadialGradient(245, 330, 20, 245, 350, 330);
  haze.addColorStop(0, "rgba(112,65,41,.35)");
  haze.addColorStop(.54, "rgba(76,47,36,.18)");
  haze.addColorStop(1, "rgba(8,7,8,0)");
  pen.fillStyle = haze;
  pen.fillRect(0, 0, 480, 700);
  for (let i = 0; i < 3; i++) {
    const x = 55 + i * 185 + Math.sin(seconds * .18 + i) * 17;
    const beam = pen.createLinearGradient(x, 35, x + 105, 590);
    beam.addColorStop(0, "rgba(245,187,121,.11)");
    beam.addColorStop(.48, "rgba(234,171,107,.045)");
    beam.addColorStop(1, "rgba(234,171,107,0)");
    pen.beginPath();
    pen.moveTo(x - 7, 0);
    pen.lineTo(x + 24, 0);
    pen.lineTo(x + 145, 565);
    pen.lineTo(x + 95, 565);
    pen.closePath();
    pen.fillStyle = beam;
    pen.fill();
  }
}

function drawPetalSwirl(seconds) {
  const appear = smooth(seconds / 1.2);
  const petals = 19;
  for (let i = 0; i < petals; i++) {
    const seed = i * 2.399;
    const progress = (seconds * .115 + i / petals) % 1;
    const radius = 215 * (1 - progress * .54);
    const x = 240 + Math.cos(seed + seconds * .82 + progress * 5) * radius;
    const y = 355 + Math.sin(seed + seconds * .82 + progress * 5) * radius * .63 + progress * 30;
    const alpha = appear * (.5 + .5 * Math.sin(seconds * 1.8 + seed));
    drawDriftingPetal(x, y, seed + seconds * 1.1, .55 + .42 * ((i % 3) / 2), alpha);
  }
}

function drawFallingPetals(seconds) {
  for (let i = 0; i < 34; i++) {
    const seed = i * 2.399;
    const speed = .095 + (i % 6) * .017;
    const fall = (seconds * speed + (i * .173) % 1) % 1;
    const x = 25 + (i * 97) % 430 + Math.sin(seconds * .8 + seed) * (13 + i % 4 * 5);
    const y = -22 + fall * 715;
    const turn = seed + seconds * (.8 + (i % 3) * .24);
    const scale = .48 + (i % 5) * .11;
    const opacity = .44 + .38 * (.5 + .5 * Math.sin(seconds * 1.3 + seed));
    drawDriftingPetal(x, y, turn, scale, opacity);
  }
}

function drawCode(seconds) {
  pen.save();
  pen.globalAlpha = .78;
  pen.fillStyle = "#dcb9a7";
  pen.font = "10px 'DM Mono', monospace";
  pen.textAlign = "left";
  pen.fillText("FOR SYAFIQAH  /  CLASS OF 2026", 39, 724);
  pen.fillStyle = "#806d69";
  pen.font = "9px 'DM Mono', monospace";
  const lines = [
    "01  stems = grow_toward_the_light()",
    "02  petals = gather(hope, hard_work)",
    "03  for bloom in tomorrow: bloom.open()",
    "04  bouquet.tie(with_love=True)",
    "05  # you made it. keep becoming.",
  ];
  lines.forEach((text, index) => {
    pen.fillStyle = index === 4 ? "#c68b91" : index % 2 ? "#92827a" : "#ad9584";
    pen.fillText(text, 40, 754 + index * 17);
  });
  const glint = .36 + .2 * Math.sin(seconds * 1.8);
  pen.globalAlpha = glint;
  pen.fillStyle = "#f5d09a";
  pen.fillText("*", 407, 746);
  pen.fillText("+", 423, 810);
  pen.restore();
}

function drawScene(seconds) {
  pen.fillStyle = "#090809";
  pen.fillRect(0, 0, 480, 850);
  drawAmbient(seconds);
  const build = smooth(seconds / 1.3);
  drawWrapper(build, seconds);
  flowers.forEach((flower, index) => drawStemBloomPair(flower, index, seconds));
  drawPetalSwirl(seconds);
  drawFallingPetals(seconds);
  drawCode(seconds);
  const vignette = pen.createRadialGradient(240, 365, 190, 240, 365, 570);
  vignette.addColorStop(.48, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,.8)");
  pen.fillStyle = vignette;
  pen.fillRect(0, 0, 480, 850);
}

function drawAscii() {
  const pixels = pen.getImageData(0, 0, art.width, art.height).data;
  screen.fillStyle = "#080708";
  screen.fillRect(0, 0, canvas.width, canvas.height);
  screen.font = "8px 'DM Mono', Consolas, monospace";
  screen.textAlign = "center";
  screen.textBaseline = "middle";
  const cellW = 7;
  const cellH = 9;
  for (let y = 0; y < art.height; y += cellH) {
    for (let x = 0; x < art.width; x += cellW) {
      const offset = ((Math.min(y + 4, art.height - 1) * art.width) + Math.min(x + 3, art.width - 1)) * 4;
      const red = pixels[offset];
      const green = pixels[offset + 1];
      const blue = pixels[offset + 2];
      const brightness = red * .299 + green * .587 + blue * .114;
      if (brightness < 20) continue;
      const index = Math.min(glyphs.length - 1, Math.floor(brightness / 256 * glyphs.length));
      screen.fillStyle = `rgb(${red},${green},${blue})`;
      screen.fillText(glyphs[index], x + cellW / 2, y + cellH / 2);
    }
  }
}

function animate(now) {
  if (now - lastDrawAt < 40) {
    frameRequest = window.requestAnimationFrame(animate);
    return;
  }
  lastDrawAt = now;
  const elapsed = (now - openedAt) / 1000;
  const cycle = 17;
  const rawTime = elapsed % cycle;
  const fade = rawTime > 16.25 ? 1 - smooth((rawTime - 16.25) / .75) : 1;
  drawScene(Math.min(rawTime, 16.25));
  drawAscii();
  if (fade < 1) {
    screen.fillStyle = `rgba(8,7,8,${1 - fade})`;
    screen.fillRect(0, 0, canvas.width, canvas.height);
  }
  if (!reducedMotion.matches) frameRequest = window.requestAnimationFrame(animate);
}

function startAnimation() {
  if (frameRequest) window.cancelAnimationFrame(frameRequest);
  frameRequest = window.requestAnimationFrame(animate);
}

if (reducedMotion.matches) {
  drawScene(4.2);
  drawAscii();
} else {
  startAnimation();
  reducedMotion.addEventListener?.("change", () => {
    if (reducedMotion.matches) {
      window.cancelAnimationFrame(frameRequest);
      drawScene(4.2);
      drawAscii();
    } else {
      startAnimation();
    }
  });
}

const backdrop = document.querySelector("#letterBackdrop");
const letter = document.querySelector(".letter");
const openButton = document.querySelector("#openLetter");
const closeButton = document.querySelector("#closeLetter");
let previousFocus;

function openLetter() {
  previousFocus = document.activeElement;
  backdrop.hidden = false;
  closeButton.focus();
}

function closeLetter() {
  backdrop.hidden = true;
  if (previousFocus instanceof HTMLElement) previousFocus.focus();
}

openButton.addEventListener("click", openLetter);
closeButton.addEventListener("click", closeLetter);
backdrop.addEventListener("click", (event) => {
  if (event.target === backdrop) closeLetter();
});
document.addEventListener("keydown", (event) => {
  if (backdrop.hidden) return;
  if (event.key === "Escape") {
    closeLetter();
    return;
  }
  if (event.key !== "Tab") return;
  const controls = [...letter.querySelectorAll("button:not([disabled])")];
  const first = controls[0];
  const last = controls[controls.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});
