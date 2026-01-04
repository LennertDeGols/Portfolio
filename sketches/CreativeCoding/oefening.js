let aantalLijnen = 40;
let aantalVormen = 25;

function setup() {
  createCanvas(windowWidth, windowHeight);
  colorMode(HSB, 360, 100, 100, 100);
  noLoop();
}

function draw() {
  background(230, 40, 10);

  let middenX = width * 0.5;
  let middenY = height * 0.5;

  tekenVerlangend(middenX, middenY);
  tekenVoldaan(middenX, middenY);
  tekenMidden(middenX, middenY);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  redraw();
}

// verlangend
function tekenVerlangend(middenX, middenY) {
  for (let i = 0; i < aantalLijnen; i++) {
    let startX = random(width * 0.05, width * 0.25);
    let startY = random(height * 0.1, height * 0.9);

    let eindX = random(width * 0.3, width * 0.45);
    let eindY = random(height * 0.3, height * 0.7);

    // kleur voor verlangend
    let h = random(210, 250);
    let s = 60;
    let b = 80;
    let lijnKleur = color(h, s, b);

    let dikte = random(width * 0.001, width * 0.004);

    tekenLijn(startX, startY, eindX, eindY, lijnKleur, dikte);
  }
}

function tekenLijn(x1, y1, x2, y2, lijnKleur, dikte) {
  stroke(lijnKleur);
  strokeWeight(dikte);
  line(x1, y1, x2, y2);
}

// voldaan
function tekenVoldaan(middenX, middenY) {
  noStroke();
  let minGrootte = min(width, height) * 0.05;
  let maxGrootte = min(width, height) * 0.15;

  for (let i = 0; i < aantalVormen; i++) {
    let x = random(width * 0.55, width * 0.95);
    let y = random(height * 0.15, height * 0.85);

    let grootte = random(minGrootte, maxGrootte);
    let verhouding = random(0.8, 1.3);

    // kleur voor voldaan
    let h = random(20, 60);
    let s = 60;
    let b = 95;
    let vormKleur = color(h, s, b);

    fill(vormKleur);
    ellipse(x, y, grootte, grootte * verhouding);
  }
}

// midden
function tekenMidden(middenX, middenY) {
  noFill();
  let aantalRingen = 5;
  let maxRadius = min(width, height) * 0.2;

  for (let i = 0; i < aantalRingen; i++) {
    let t = i / (aantalRingen - 1); // 0 tot 1
    let radius = maxRadius * (0.3 + t);

    // ringen overgang
    let hue = 220 - t * 140;
    let ringKleur = color(hue, 50, 90);

    stroke(ringKleur);
    strokeWeight(width * 0.002);
    ellipse(middenX, middenY, radius * 2, radius * 2);
  }

  // kern kleur
  noStroke();
  let kernKleur = color(40, 30, 100);
  fill(kernKleur);
  ellipse(middenX, middenY, maxRadius * 0.8, maxRadius * 0.8);
}