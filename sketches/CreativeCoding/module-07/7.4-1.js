function setup() {
    createCanvas(windowWidth, windowHeight);
}

function draw() {
    background("lightgray");
    drawSnail(50, 50, 100, 1);
}

function drawSnail(x, y, sizeY, number) {
    textAlign(CENTER, CENTER);
    let sizeDiff = sizeY / 10;
    noStroke();
    fill("green");
    ellipse(x + sizeY / 24, y + sizeY / 4, sizeY, sizeY / 4, 0, 0, Math.PI * 2);
    ellipse(x + sizeY / 2, y + sizeY / 8, sizeY / 2, sizeY / 4, Math.PI / 4 * 3, 0, Math.PI * 2);
    ellipse(x + sizeY / 2, y - sizeY / 16, sizeY / 8, sizeY / 4, 0, 0, Math.PI * 2);
    for (let i = 0; i < 5; i++) {
        stroke("orange");
        fill("darkorange");
        ellipse(x, y, sizeY / 1.5 - sizeDiff * i, sizeY / 1.5 - sizeDiff * i);
    }
    fill("black");
    textStyle("bold");
    textSize(sizeY / 5);
    text(number, x, y);
}