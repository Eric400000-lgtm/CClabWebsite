function setup() {
  createCanvas(400, 600).parent("sketch-holder");
  describe("A black outline drawing of a creature with a spiky head, large oval eyes and ears, and three angular legs.");
}

function draw() {
  background(255);
  stroke(0);
  strokeWeight(3);
  noFill();

  // Draw the three parts of the character
  drawHead(65, 100, 0.78);
  drawBody(65, 100, 0.78);
  drawLegs(65, 100, 0.78);
}



// Head
// x, y = position
// s = size

function drawHead(x, y, s) {
  push();
  translate(x, y);
  scale(s);

  // ears
  ellipse(12, 95, 50, 95);
  ellipse(216, 98, 55, 120);

  // head and crown
  line(30, 140, 35, 10);
  line(35, 10, 55, -80);
  line(55, -80, 80, -25);
  line(80, -25, 125, -65);
  line(125, -65, 145, -20);
  line(145, -20, 190, -80);
  line(190, -80, 200, 10);
  line(200, 10, 200, 140);
  line(30, 140, 200, 140);

  // eyes
  drawEye(78, 72, 90, 60);
  drawEye(150, 72, 105, 65);

  // teeth
  arc(55, 140, 22, 38, PI, TWO_PI);
  arc(82, 140, 25, 42, PI, TWO_PI);
  arc(110, 140, 25, 42, PI, TWO_PI);
  arc(137, 140, 22, 38, PI, TWO_PI);
  arc(160, 140, 18, 32, PI, TWO_PI);

  pop();
}


// Draw one eye
// x, y = position
// w, h = eye size

function drawEye(x, y, w, h) {
  ellipse(x, y, w, h);
  ellipse(x, y, 42, 28);

  // cross pupil
  line(x - 10, y, x + 10, y);
  line(x, y - 10, x, y + 10);
}


// body

function drawBody(x, y, s) {
  push();
  translate(x, y);
  scale(s);

  // left side
  line(30, 140, 12, 210);
  line(12, 210, 0, 285);
  line(0, 285, 12, 315);
  line(12, 315, 30, 300);
  line(30, 300, 48, 250);

  // torn bottom
  line(48, 250, 45, 305);
  line(45, 305, 75, 305);
  line(75, 305, 90, 322);
  line(90, 322, 110, 305);
  line(110, 305, 140, 315);
  line(140, 315, 155, 292);
  line(155, 292, 180, 312);

  // right side
  line(180, 312, 200, 290);
  line(200, 290, 225, 305);
  line(225, 305, 240, 285);
  line(240, 285, 240, 240);
  line(240, 240, 220, 185);
  line(220, 185, 200, 170);
  line(200, 170, 200, 140);

  // Curve in the middle
  arc(115, 305, 90, 165, PI, TWO_PI);

  pop();
}


// legs

function drawLegs(x, y, s) {
  push();
  translate(x, y);
  scale(s);

  // ----- short left leg -----

  line(70, 310, 55, 345);
  line(55, 345, 35, 400);
  line(35, 400, 25, 440);

  line(92, 318, 75, 355);
  line(75, 355, 55, 410);
  line(55, 410, 45, 445);

  // small foot
  line(25, 440, 8, 457);
  line(8, 457, 25, 454);
  line(25, 454, 38, 462);
  line(38, 462, 48, 452);
  line(48, 452, 58, 458);
  line(58, 458, 45, 445);


  // ----- long middle leg -----

  line(105, 315, 95, 350);
  line(95, 350, 75, 410);
  line(75, 410, 50, 475);
  line(50, 475, 18, 525);

  // long foot
  line(18, 525, -10, 545);
  line(-10, 545, 25, 540);
  line(25, 540, 70, 535);
  line(70, 535, 120, 500);
  line(120, 500, 175, 455);

  // inside of the leg
  line(175, 455, 150, 430);
  line(150, 430, 115, 458);
  line(115, 458, 90, 475);
  line(90, 475, 105, 420);
  line(105, 420, 128, 360);
  line(128, 360, 135, 320);


  //  right leg

  line(150, 315, 180, 330);
  line(180, 330, 205, 360);
  line(205, 360, 215, 410);

  // upper bend
  line(215, 410, 265, 365);
  line(265, 365, 305, 320);

  // outer side
  line(305, 320, 295, 360);
  line(295, 360, 287, 400);
  line(287, 400, 278, 455);
  line(278, 455, 292, 480);
  line(292, 480, 305, 505);
  line(305, 505, 295, 555);

  // inner side
  line(325, 558, 320, 515);
  line(320, 515, 300, 465);
  line(300, 465, 315, 395);
  line(315, 395, 295, 360);

  line(315, 395, 280, 425);
  line(280, 425, 240, 465);
  line(240, 465, 215, 475);
  line(215, 475, 202, 420);
  line(202, 420, 190, 370);
  line(190, 370, 165, 335);

  // right foot
  line(295, 555, 282, 580);
  line(282, 580, 302, 568);
  line(302, 568, 315, 592);
  line(315, 592, 326, 568);
  line(326, 568, 345, 585);
  line(345, 585, 336, 555);
  line(336, 555, 325, 558);

  pop();
}