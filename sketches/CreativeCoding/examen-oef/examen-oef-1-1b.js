// p5.js — Static "Matrix" + random positie van de tekst
function setup() {
  createCanvas(600, 400);
  background(0);
  textAlign(CENTER, CENTER);
  textFont('Consolas');

  // --- jouw basis, uitgebreid ---
  let fontSize = 14;
  textSize(fontSize);

  let allChars = "";
  for (let i = 0; i < 128; i++) {
    allChars += String.fromCharCode(i);
  }

  // statische matrix-achtergrond: willekeurige kolommen en lengtes
  const cols = floor(width / (fontSize * 0.9));
  for (let c = 0; c < cols; c++) {
    const x = c * (width / cols) + random(-2, 2);
    const startY = random(-height * 0.25, height * 0.25);
    const len = int(random(5, 22));

    for (let k = 0; k < len; k++) {
      const y = startY + k * fontSize;
      if (y < 0 || y > height) continue;

      const r = floor(random(0, 128));
      const ch = allChars.substring(r, r + 1);

      // fade zoals matrix, maar statisch
      const alpha = map(k, 0, len - 1, 255, 60);
      fill(0, 255, 70, alpha);
      text(ch, x, y);
    }
  }

  // --- overlay tekst (statisch maar met random plek per run) ---
  const yellow = color(197, 196, 52);
  const gray = color(196);

  // "Follow"
  textAlign(CENTER, CENTER);
  fill(yellow);
  textSize(64);
  const followPos = createVector(
    random(width * 0.25, width * 0.75),
    random(50, height * 0.35)
  );
  text("Follow", followPos.x, followPos.y);

  // "the white"
  fill(gray);
  textSize(54);
  const whitePos = createVector(
    random(width * 0.2, width * 0.8),
    random(height * 0.4, height * 0.7)
  );
  text("the white", whitePos.x, whitePos.y);

  // "rabbit"
  fill(yellow);
  textSize(64);
  textAlign(LEFT, CENTER);
  const rabbitPos = createVector(
    random(60, width * 0.55),
    random(height * 0.7, height - 50)
  );
  text("rabbit", rabbitPos.x, rabbitPos.y);

  noLoop(); // geen animatie
}
