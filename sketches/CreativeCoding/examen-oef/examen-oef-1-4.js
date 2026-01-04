function setup() {
  // ---------- JOUW STARTCODE (ongewijzigd) ----------
  createCanvas(400, 400);
  background(255);
  let y = height;
  let x = width / 2;
  for (let i = 0; i < 20; i++) {
      y -= 20;
      x += random(-10, 10);
      circle(x, y, 10);
  }
  // ---------------------------------------------------

  // --- Achtergrond zee ---
  noStroke();
  fill(14, 24, 40);
  rect(0, 0, width, height);

  // --- Bellenkolommen ---
  fill(40, 200, 200, 140); // iets transparanter
  const nCols = int(random(3, 6));
  for (let c = 0; c < nCols; c++) {
    let xCol = random(width * 0.1, width * 0.9);
    let y = height;
    for (let i = 0; i < 20; i++) {
      y -= random(15, 25);
      xCol += random(-10, 10);
      circle(xCol, y, random(8, 16));
    }
  }

  // --- Vissen ---
  const fishCount = int(random(3, 6));
  for (let i = 0; i < fishCount; i++) {
    let fx = random(50, width - 50);
    let fy = random(50, height - 50);
    let s = random(0.6, 1.3);
    let dir = random(["left", "right"]);
    drawFishLikePhoto2(fx, fy, s, dir);
  }

  noLoop();
}

// ---- Visfunctie zonder zwarte rand, met transparantie ----
function drawFishLikePhoto2(cx, cy, s = 1, dir = "right",
                            bodyCol = color(200, 160, 30, 180),
                            tailCol  = color(200, 160, 30, 180)) {
  noStroke(); // geen lijnen
  const bodyW = 70 * s;
  const bodyH = 34 * s;
  const tailW = 46 * s;
  const tailH = 40 * s;

  const sign = (dir === "left") ? -1 : 1;

  // lichaam
  fill(bodyCol);
  ellipse(cx, cy, bodyW, bodyH);

  // staart
  fill(tailCol);
  const touchX = cx + sign * (bodyW / 2 - 6 * s);
  const tipX   = cx + sign * (bodyW / 2 + tailW);
  triangle(
    touchX, cy,
    tipX, cy - tailH / 2,
    tipX, cy + tailH / 2
  );
}
