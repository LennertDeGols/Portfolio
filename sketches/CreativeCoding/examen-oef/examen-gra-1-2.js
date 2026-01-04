createCanvas(360, 360);
background(25);
colorMode(HSB);
strokeWeight(2);
for (let i = 0; i <= width * 2; i += 1) {
    stroke(i / 2, 100, 100);
    line(0, i, i, 0);
}