function setup() {
  createCanvas(600, 600);
  noStroke();

  // --- Achtergrond lucht ---
  for (let y = 0; y < height / 2; y++) {
    let inter = map(y, 0, height / 2, 0, 1);
    let c = lerpColor(color(255, 0, 0), color(255, 150, 0), inter);
    stroke(c);
    line(0, y, width, y);
  }

  // --- Zon met verloop ---
  noStroke();
  for (let r = 300; r > 0; r -= 2) {
    fill(lerpColor(color(255, 255, 0), color(255, 100, 0), r / 300));
    ellipse(width / 2, height / 2, r, r);
  }

  // --- Zee ---
  noStroke();
  fill(0, 30, 100);
  rect(0, height / 2, width, height / 2);

  // --- Startcode behouden en aanpassen voor reflectie ---
  stroke(255, 220, 100);
  for (let i = 0; i < 150; i++) {
    let y = height / 2 + 5 + i * 3;  // in het water
    let x = width / 2;

    // randomize reflectie: korte of lange lijnen
    let offset = random(10, i * 4);
    line(x - offset, y, x + offset, y);
  }
}
