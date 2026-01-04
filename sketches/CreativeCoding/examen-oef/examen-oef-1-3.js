createCanvas(400, 400);
background("#2d9999");
colorMode(HSB);

for (let i = 0; i < height; i++) {
  let hue = map(i, 0, height - 1, 100, 20);
  stroke(180, 66, hue);
  let y1 = 1 * i;
  line(0, y1, width, y1);
}

noStroke();
fill("yellow");
circle(width / 2, height / 2, 100);

let clouds = floor(random(100));

for (let i = 0; i < clouds; i++) {
  let size = floor(random(30, 100));
  let circleRandom1 = floor(random(30));
  let divide1 = circleRandom1 / 2;
  let circleRandom2 = floor(random(30));
  let divide2 = circleRandom2 / 2;

  let x = random(100) * i;
  let y = random(100) * i;

  fill(random(50, 200));
  circle(x, y, size);
  rect(x - size / 2, y, size, size / 2);
  circle(x + size / 2, y + divide2, size - circleRandom2);

  if (size < circleRandom1) {
    circle(x - size / 2, y - divide1, size + circleRandom1);
  } else {
    circle(x - size / 2, y + divide1, size - circleRandom1);
  }
}