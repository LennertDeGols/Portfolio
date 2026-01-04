function setup() {
  // ---- JOUW STARTCODE (ongewijzigd) ----
  createCanvas(600, 400);
  background(255);
  noFill();
  let x = width / 2;
  let y = height / 2;
  circle(x, y, 100);
  circle(x - 50, y + 50 - 30, 60);
  rect(x - 50, y, 100, 50);
  // --------------------------------------

  // --- vanaf hier bouwen we verder ---
  drawSkyGradient();

  // zon (willekeurige plek / grootte)
  noStroke();
  fill(255, 235, 0);
  let sunX = random(width * 0.2, width * 0.6);
  let sunY = random(height * 0.15, height * 0.45);
  let sunD = random(120, 180);
  circle(sunX, sunY, sunD);

  // wolken (elk: 3 cirkels + 1 rechthoek), alles random
  const nClouds = int(random(4, 6));
  for (let i = 0; i < nClouds; i++) {
    const cx = random(-60, width + 60);
    const cy = random(40, height - 20);
    const size = random(60, 140);
    const shade = random([220, 210, 200, 180, 160, 140]); // varianten grijs
    drawCloud(cx, cy, size, shade);
  }

  noLoop();
}

// -------- helpers --------
function drawSkyGradient() {
  for (let yy = 0; yy < height; yy++) {
    let t = yy / height;
    let c = lerpColor(color(0, 240, 240), color(20, 90, 95), t);
    stroke(c);
    line(0, yy, width, yy);
  }
}

function drawCloud(cx, cy, s, shade) {
  noStroke();
  fill(shade);

  // 3 random cirkels
  let r1 = random(0.55, 0.95) * s;
  let r2 = random(0.45, 0.85) * s;
  let r3 = random(0.35, 0.70) * s;

  let off1x = -random(0.35, 0.9) * s;
  let off2x =  random(0.25, 0.8) * s;
  let off1y =  random(-0.15, 0.1) * s;
  let off2y =  random(-0.15, 0.1) * s;

  // basis-rect (onderkant van de wolk)
  rectMode(CENTER);
  let baseH = 0.32 * s;
  let baseW = 0.9 * (r1 + r2 + r3);
  rect(cx + (off2x + off1x) * 0.1, cy + baseH * 0.2, baseW, baseH, baseH / 2);

  // cirkels
  circle(cx, cy, r1);
  circle(cx + off1x, cy + off1y, r2);
  circle(cx + off2x, cy + off2y, r3);
}