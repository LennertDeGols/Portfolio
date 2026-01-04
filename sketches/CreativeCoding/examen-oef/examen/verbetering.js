createCanvas(400, 400);
colorMode(HSB);
background(0);

let size = 36;
let totalHeight = random(6);
let totalWidth = random(6);
let amount = width / size + totalWidth;

for (let i = 0; i < width; i++) {

    for (let j = 0; j < totalHeight; j++) {
        totalHeight = random(6);
        fill(30 * i, 100, 50);
        circle(20 + (size * i), 200 + (size * j), size);
    }
    
    for (let j = 0; j < totalHeight; j++) {
        totalHeight = random(6);
        fill(30 * i, 100, 50);
        circle(20 + (size * i), 200 - (size * j), size);
    }

    totalWidth = random(6);
    fill(30 * i, 100, 100);
    circle(20 + (size * i), height / 2, size);

}