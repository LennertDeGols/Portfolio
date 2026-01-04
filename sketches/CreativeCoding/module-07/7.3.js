let numBars = 20;   // aantal balken
let barWidth = 10;
let colors = [];

function setup() {
  createCanvas(400, 400);
  barWidth = width / numBars;
  noStroke();

  // optioneel: kleurverloop van groen naar blauw
  let c1 = color(0, 255, 0);
  let c2 = color(0, 0, 255);
  for (let i = 0; i < numBars; i++) {
    let t = i / (numBars - 1);
    colors[i] = lerpColor(c1, c2, t);
  }
}

function draw() {
  background(0);

  for (let i = 0; i < numBars; i++) {
    // smooth randomness met noise
    let n = noise(i * 0.2, frameCount * 0.02);
    // map naar hoogte
    let h = map(n, 0, 1, height * 0.1, height * 0.9);

    fill(colors[i]);          // kleur van die bar
    let x = i * barWidth;
    // teken balk vanaf onderkant naar boven
    rect(x, height - h, barWidth * 0.9, h);
  }
}
