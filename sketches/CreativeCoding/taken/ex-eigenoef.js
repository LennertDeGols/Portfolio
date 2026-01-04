   createCanvas(400, 400);
    background("white");
    colorMode(HSB);

    let middleX = width / 2;
    let middleY = height / 2;

    let size = 50;
    let sat = 25;
    noStroke();
    fill(180, sat, 100);
    circle(middleX / 2, middleY / 2, size);
    size = size + 50;
    fill(180, sat * 2, 100);
    circle(middleX / 2 + middleX, middleY / 2, size);
    size = size + 50;
    fill(180, sat * 3, 100);
    circle(middleX / 2, middleY / 2 + middleY, size);
    size = size + 50;
    fill(180, sat * 4, 100);
    circle(middleX / 2 + middleX, middleY / 2 + middleY, size);