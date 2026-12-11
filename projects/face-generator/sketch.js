let Angry = 0;  // 0= calm  1= vert angry

function setup() {
  createCanvas(400, 400).parent("sketch-holder");
  describe("A yellow face follows the pointer with its eyes. Clicking changes how red the face is and how deeply it frowns.");
}

function draw() {
  background(240);

  drawFace();
  drawEyes();
  drawPupils();
  drawEyebrows();
  drawMouth();
}


// Click to randomize Angry
function mousePressed() {
  Angry = random(0, 1);
}


// Face
function drawFace() {
  let faceSize = map(Angry, 0, 1, 250, 250);    //don't need to move

  let faceR = map(Angry, 0, 1, 255, 220);
  let faceG = map(Angry, 0, 1, 220, 50);    //don't need to move
  let faceB = map(Angry, 0, 1, 50, 50);    //don't need to move

  fill(faceR, faceG, faceB);
  stroke(0);
  strokeWeight(4);

  circle(200, 200, faceSize);
}


// Eyes
function drawEyes() {
  let eyeWidth = map(Angry, 0, 1, 50, 50);     //don't need to move
  let eyeHeight = map(Angry, 0, 1, 35, 35);    //don't need to move
  let leftEyeX = map(Angry, 0, 1, 155, 155);   //don't need to move
  let rightEyeX = map(Angry, 0, 1, 245, 245);   //don't need to move
  let eyeY = map(Angry, 0, 1, 175, 175);    //don't need to move

  fill(255);
  stroke(0);
  strokeWeight(4);

  ellipse(leftEyeX, eyeY, eyeWidth, eyeHeight);
  ellipse(rightEyeX, eyeY, eyeWidth, eyeHeight);
}


// Pupils
function drawPupils() {
  let pupilSize = map(Angry, 0, 1, 22, 14);

  let leftPupilX = map(Angry, 0, 1, 160, 160);   // don't need to move
  let rightPupilX = map(Angry, 0, 1, 240, 240);   // don't need to move
  let pupilY = map(Angry, 0, 1, 178, 178);

  // Move pupils slightly based on mouse position from the center point (200, 200)
  let pupilOffsetX = map(mouseX - 200, -200, 200, -4, 4);
  let pupilOffsetY = map(mouseY - 200, -200, 200, -3, 3);

  fill(0);
  noStroke();

  circle(
    leftPupilX + pupilOffsetX,
    pupilY + pupilOffsetY,
    pupilSize
  );

  circle(
    rightPupilX + pupilOffsetX,
    pupilY + pupilOffsetY,
    pupilSize
  );
}


// Eyebrows
function drawEyebrows() {
  let leftOuterX = map(Angry, 0, 1, 125, 125);  // don't need to move
  let leftOuterY = map(Angry, 0, 1, 145, 135);

  let leftInnerX = map(Angry, 0, 1, 175, 175);   //don't need to move
  let leftInnerY = map(Angry, 0, 1, 145, 155);

  let rightInnerX = map(Angry, 0, 1, 225, 225);    //don't need to move
  let rightInnerY = map(Angry, 0, 1, 145, 155);

  let rightOuterX = map(Angry, 0, 1, 275, 275);   //don't need to move
  let rightOuterY = map(Angry, 0, 1, 145, 135);

  let eyebrowWeight = map(Angry, 0, 1, 8, 8);      //don't need to move

  stroke(0);
  strokeWeight(eyebrowWeight);

  line(
    leftOuterX,
    leftOuterY,
    leftInnerX,
    leftInnerY
  );

  line(
    rightInnerX,
    rightInnerY,
    rightOuterX,
    rightOuterY
  );
}


// Mouth
function drawMouth() {
  let leftX = 155;
  let rightX = 245;
  let sideY = 255;

  // 0 = flat
  // 1 = angry face curve
  let controlY = map(Angry, 0, 1, 255, 220);

  noFill();
  stroke(0);
  strokeWeight(7);

  bezier(
    leftX,
    sideY,

    175,
    controlY,

    225,
    controlY,

    rightX,
    sideY
  );
}