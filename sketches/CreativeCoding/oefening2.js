let aantalRingen = 5;

function setup() {
  createCanvas(windowWidth, windowHeight);
  colorMode(HSB, 360, 100, 100, 100);
  noLoop();
}

function draw() {
  // achtergrond
  background(230, 40, 10);

  let middenX = width * 0.5;
  let middenY = height * 0.5;

  tekenMidden(middenX, middenY);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  redraw();
}

// midden
function tekenMidden(middenX, middenY) {
  noFill();
  let maxRadius = min(width, height) * 0.2;

  for (let i = 0; i < aantalRingen; i++) {
    let t = i / (aantalRingen - 1);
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
