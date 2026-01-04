createCanvas(400, 400);
background(255);
noStroke();
colorMode(HSB);

for (let i = 1; i < 10; i++) {
    fill(i * 7);
    circle(i * 25, 50, 50);
}