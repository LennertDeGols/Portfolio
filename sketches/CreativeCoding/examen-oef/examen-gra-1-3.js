createCanvas(360, 360);
background(25);
colorMode(HSB);
strokeWeight(2);
for (let i = 0; i <= width; i += 1) {
    stroke(180, 100, i / 360 * 100);
    line(i, 0, i, height);
}