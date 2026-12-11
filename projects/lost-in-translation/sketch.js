function setup() {
  createCanvas(400, 400).parent("sketch-holder");
  describe("Two dark towers frame a pale sun, a river, and the Manhattan skyline.");
  noLoop();        // Something kind of like break
}

function draw() {
  background(245);

  let top = 88;   // I should make it as a global variable......

  //let sceneH = 224;   Abandoned variable  88+224(Scene Hight)+88=400

  drawSky(top);
  drawManhattan(top);
  drawForeground(top);
  drawRiver(top);
  drawBridge(top);
  drawLeftBuildings(top);
  drawStreet(top);
  drawConstruction(top);
}

function drawSky(top) {
  let horizon = top + 138;

  for (let y = top; y < horizon; y++) {
    let t = map(y, top, horizon, 0, 1);    //New Learned: calculate the colar
    stroke(lerpColor(color(115, 165, 215), color(235, 220, 185), t));
    line(0, y, 400, y);
  }

  noStroke();
  fill(255, 225, 145);

  ellipse(78, top + 95, 24, 24);
}

function drawManhattan(top) {
  noStroke();

  fill(80, 90, 105);
  rect(152, top + 111, 5, 28);
  rect(159, top + 106, 7, 33);
  rect(168, top + 102, 5, 37);
  rect(176, top + 98, 8, 41);
  rect(186, top + 106, 5, 33);
  rect(195, top + 93, 6, 46);
  rect(204, top + 100, 6, 39);
  rect(214, top + 88, 5, 51);
  rect(222, top + 103, 6, 36);

  fill(65, 75, 88);
  rect(211, top + 76, 4, 63);
  rect(220, top + 82, 3, 57);
  rect(230, top + 85, 4, 54);
  rect(241, top + 94, 4, 45);

  triangle(211, top + 76, 213, top + 67, 215, top + 76);
  triangle(220, top + 82, 221.5, top + 71, 223, top + 82);

  fill(85, 95, 108);
  rect(250, top + 101, 7, 38);
  rect(260, top + 96, 5, 43);
  rect(269, top + 103, 7, 36);
  rect(280, top + 99, 5, 40);
  rect(290, top + 106, 6, 33);
  rect(300, top + 101, 6, 38);
  rect(312, top + 107, 8, 32);
}

function drawForeground(top) {
  noStroke();
  fill(110, 105, 95);
  rect(0, top + 153, 400, 71);
}

function drawRiver(top) {
  noStroke();
  fill(120, 165, 195);
  rect(0, top + 138, 400, 15);
}

function drawBridge(top) {
  noStroke();
  fill(85, 90, 95);
  quad(
    245, top + 132,
    310, top + 151,
    310, top + 157,
    245, top + 138
  );
}

function drawLeftBuildings(top) {
  noStroke();

  fill(65, 70, 74);
  quad(
    38, top + 53,
    73, top + 55,
    75, top + 224,
    36, top + 224
  );

  fill(75, 80, 82);
  rect(42, top + 49, 30, 7);

  fill(69, 77, 82);
  rect(111, top + 52, 51, 172);

  fill(57, 63, 67);
  rect(111, top + 49, 51, 5);

  stroke(110, 125, 135, 90);
  strokeWeight(0.5);

  for (let x = 115; x < 160; x += 5) {
    line(x, top + 58, x, top + 219);
  }

  for (let y = top + 63; y < top + 215; y += 7) {
    line(113, y, 160, y);
  }

  for (let y = top + 70; y < top + 210; y += 10) {
    line(40, y, 72, y);
  }

  noStroke();
}

function drawStreet(top) {
  noStroke();

  fill(75, 75, 72);
  quad(
    197, top + 224,
    230, top + 224,
    221, top + 153,
    212, top + 153
  );

  stroke(210, 200, 170);
  strokeWeight(1);
  line(216, top + 157, 216, top + 224);

  noStroke();
}

function drawConstruction(top) {
  noStroke();

  fill(80, 87, 91);
  rect(304, top + 99, 27, 125);

  fill(120, 82, 72);
  rect(329, top + 129, 33, 95);

  stroke(180, 145, 130);
  strokeWeight(1);

  for (let y = top + 135; y < top + 218; y += 8) {
    line(329, y, 362, y);
  }

  for (let x = 335; x < 360; x += 8) {
    line(x, top + 129, x, top + 220);
  }

  stroke(75, 70, 65);
  strokeWeight(1.5);

  line(351, top + 129, 352, top + 112);
  line(352, top + 112, 379, top + 102);
  line(379, top + 102, 382, top + 106);

  strokeWeight(0.8);
  line(376, top + 103, 364, top + 130);

  noStroke();

  fill(80, 95, 105);
  rect(365, top + 177, 35, 47);

  fill(135, 160, 170);
  rect(364, top + 176, 36, 11);
}