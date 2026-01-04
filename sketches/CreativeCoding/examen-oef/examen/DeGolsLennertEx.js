///////////////////////////////////
////  Examen CC1 November '25  ////
////      De Gols Lennert      ////
///////////////////////////////////
function setup() {
// Basis (canvas grootte bepalen, kleurcode, geen lijnen, achtergrond instellen)
createCanvas(400, 400);
colorMode(HSB);
noStroke();
background(0);

// Variabelen
let amount = 10;
let space = 2;
let randomc = random(50);

// Cirkels tekenen
let size = (50, 200, 50);
for (let x = 0; x < amount; x++){
    
        fill(x * 35, 255, 255, 255);
        circle(25+x * 40, 200, 40);
    
    for(let y = space; y < 10; y+= space){
        fill(y * 35, 255, 255, 255, 50);
        circle(40, y * 20, 40);
    }
}
}