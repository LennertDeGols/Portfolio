createCanvas(400, 400);
background(50);
noStroke();
strokeWeight(15);
colorMode(HSB);
rectMode(CENTER);

let x = width / 2;
let y = height / 2;

fill(random(0, 360), 50, 100);
rect(x, y, 400, 400);
fill(random(0, 360), 50, 100);
rect(x, y, 300, 300);
fill(random(0, 360), 50, 100);
rect(x, y, 200, 200);
fill(random(0, 360), 50, 100);
rect(x, y, 100, 100);