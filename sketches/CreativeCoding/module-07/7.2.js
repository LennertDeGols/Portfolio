let dots = [];
let numDots = 100;

function setup() {
  createCanvas(400, 400);
  background(0);
  stroke(0, 255, 0);
  fill(0, 255, 0);

  // maak 100 random punten
  for (let i = 0; i < numDots; i++) {
    let x = random(width);
    let y = random(height);
    dots.push(createVector(x, y));
    circle(x, y, 4);
  }
}

function draw() {
  // elke 30 frames (halve seconde)
  if (frameCount % 30 == 0) {
    // reset lasers → maak het scherm zwart en teken de punten opnieuw
    background(0);
    noStroke();
    fill(0, 255, 0);

    // herteken de groene stippen
    for (let d of dots) {
      circle(d.x, d.y, 4);
    }

    // teken nieuwe lasers
    stroke(0, 255, 0);

    let originIndex = floor(random(numDots));
    let origin = dots[originIndex];

    for (let i = 0; i < 10; i++) {
      let targetIndex = floor(random(numDots));
      while (targetIndex === originIndex) {
        targetIndex = floor(random(numDots));
      }
      let target = dots[targetIndex];
      line(origin.x, origin.y, target.x, target.y);
    }
  }
}
