//Document link:
//https://docs.google.com/document/d/1jtFQJnDxbg-36-051GUKXtCSE-KB_-jNtNEMG8o-E8k/edit?tab=t.0


//------------Variable List------------------------
let pictures = [], canvas, ball, scene = 0, state = "ready";
let start = {x:400, y:332}, black, bankStart;
let power = 0, clock = 0, kick = 0, angle = 0, keeper = 401, keeperSpeed = 1.5;
let irisRadius = 1000, changed = false;
let pockets = [[37,66],[395,56],[757,66],[37,435],[395,443],[757,435]];
let redBalls = [[470,230],[500,230],[530,230],[560,230],[590,230]];
//--------------------------------------------------

async function setup() {
  const gameCanvas = createCanvas(800, 500);
  gameCanvas.parent("sketch-holder");
  canvas = gameCanvas.elt;
  describe("A ball moves from a football pitch to a pool table and then to a basketball court. An arrow shows the shot direction, and a meter shows its power.");
  // allow the game to be sellected
  canvas.tabIndex = 0;
  frameRate(60); // fps 60

//background-----------------------------------------
  pictures[0] = await loadImage("football.png");
  pictures[1] = await loadImage("pool.png");
  pictures[2] = await loadImage("basketball.png");
//background-----------------------------------------

  textAlign(CENTER,CENTER); // center of words = (x,y)
  retry(); // setup (same as retry)
}

function draw() {
  if (!ball) return;
  updateBall(); // ball function include:
  //new location of ball
  //state of ball

  // load background
  image(pictures[scene],0,0,800,500);
  switch (scene) {
    case 0:
      footballScene();
      break;
    case 1:
      poolScene();
      break;
    case 2:
      basketballScene();
      break;
  }

  // player and arrow
  drawPlayer();
  if (aiming()) drawArrow();
  let ballColor = "white";

  // basketball color
  if (scene === 2) ballColor = "#a56232";
  gameCircle(ball.x,ball.y,20,ballColor);
  drawUI();

  if (state === "transition") drawIris(); // calling the special effect function
}

function updateBall() {
  clock++;
  kick = max(0,kick-1); // counting down f

  //football gaol keeper
  if (scene === 0 && (aiming() || state === "flying")) {
    keeper += keeperSpeed;
    if (keeper < 354 || keeper > 448) keeperSpeed *= -1; // go back and foward
  }

  if (aiming()) {
    aim(); //calling direction manger
    if (state === "charging") {
      let phase = clock%144; // the number bounce back when it get over the limit
      if (phase <= 72) power = map(phase,0,72,0,1); // increase in first half
      else power = map(phase,72,144,1,0); // decrease in second part
    }
  }
  if (state === "flying") moveBall(); // still moving
  else if (state === "rolling" || state === "sinking" || state === "bank") animateGoal(); //winning
  else if (state === "transition") transition(); //switching
}

//direction manager
function aim() {
  let shoulderY = start.y; // starting point
  if (scene === 2) shoulderY += 42; //starting point change for basketball

  angle = atan2(mouseY-shoulderY,mouseX-start.x); //calculating direction

  if (scene === 2) {
    ball.x = start.x+cos(angle)*42; //x axis away from shoulder
    ball.y = shoulderY+sin(angle)*42; // y axis away from shoulder
  }
}
// state manager
function aiming() {
  return state === "ready" || state === "charging";
}

function changeState(next) {
  //reset the variables, velocity
  state = next;
  clock = 0;
  if (next === "rolling") power = 0;
  ball.vx = 0;
  ball.vy = 0;
}

function retry() { // r for retry this scene if not win yet, for resetting the entire game if already win
  // not allow to retry when switching scene
  if (state === "transition") return;

  if (state === "win") {
    scene = 0;
    start = {x:400,y:332};
  }

  //reset all the main objects
  ball = {x:start.x,y:start.y,vx:0,vy:0};
  black = {x:720,y:395,size:24};
  power = 0;
  keeper = 401;
  keeperSpeed = 1.5;
  kick = 0;
  angle = -PI/2; // =
  changeState("ready");
}

function keyPressed(event) {
  if (event.code === "KeyR" && !event.repeat) {
    retry();
  }
}
//restart button
function mousePressed(event) {
  if (event.button !== 0 || (mouseX < 0 || mouseX > 800 || mouseY < 0 || mouseY > 500)) return;
  canvas.focus();

  if (state === "spent" && mouseX >= 185 && mouseX <= 615 && mouseY >= 220 && mouseY <= 280) retry();
  else if (state === "ready") changeState("charging");
  return false;
}

function mouseReleased(event) {
  if (event.button !== 0 || state !== "charging") return;
  aim();
  state = "flying";
  kick = 14;

  //calculating veloctity x & y
  ball.vx = cos(angle)*(2+14*power);
  ball.vy = sin(angle)*(2+14*power);
  return false;
}

// box collider

function touching(points,radius) {
  for (let i = 0; i < points.length; i++) {
    if (dist(ball.x,ball.y,points[i][0],points[i][1]) <= radius) return true;
  }
  return false;
}

// physics
function moveBall() {
  if (scene === 2) ball.vy += 0.18; // gravity
  ball.x += ball.vx;
  ball.y += ball.vy;
  if (state !== "flying") return;
  if (ball.x < 10 || ball.x > 790 || ball.y > 490 || (scene !== 2 && ball.y < 10)) {
    changeState("spent");
    return;
  }
  if (scene !== 2) {
    ball.vx *= 0.99; //friction
    ball.vy *= 0.99;
    if (abs(ball.vx)+abs(ball.vy) < 0.3) changeState("spent");
  }
}

function footballScene() {
  gameCircle(keeper,177,36,"#ee7d2d");
  if (state !== "flying") return;
  if (touching([[keeper,177]],28)) changeState("spent");
  else if (ball.y <= 127 && ball.x > 348 && ball.x < 454) {
    ball.y = 127;
    finish();
  } else if (ball.y < 147 && (ball.x <= 348 || ball.x >= 454)) changeState("spent");
}

function poolScene() {
  for (let i = 0; i < redBalls.length; i++) gameCircle(redBalls[i][0],redBalls[i][1],30,"#d23741");
  gameCircle(black.x,black.y,black.size,"#141414");
  if (state !== "flying") return;
  if (touching(pockets,18) || touching(redBalls,25)) changeState("spent");
  else if (touching([[black.x,black.y]],22)) changeState("rolling");
  else {
    if (ball.y >= 105 && ball.y <= 398) bounce("x","vx",60,740);
    if (ball.x >= 85 && ball.x <= 715 && abs(ball.x-395) >= 28) bounce("y","vy",88,420);
  }
}

function basketballScene() {
  if (state !== "flying") return;
  let nearestY = constrain(ball.y,70,122);
  if (dist(ball.x,ball.y,160,nearestY) <= 10) {
    bankStart = {x:ball.x,y:ball.y};
    changeState("bank");
  }
}

function bounce(position,velocity,low,high) {
  if (ball[position] < low || ball[position] > high) {
    ball[position] = constrain(ball[position],low,high);
    ball[velocity] *= -1;
  }
}
// black ball
function animateGoal() {
  if (state === "rolling") {
    let t = constrain(clock,0,38);
    black.x = map(t,0,38,720,757);
    black.y = map(t,0,38,395,435);
    if (t === 38) changeState("sinking");
  } else if (state === "sinking") {
    black.size = map(constrain(clock,0,36),0,36,24,0);
    if (black.size === 0) finish();
  } else {
    ball.x = bankStart.x;
    if (clock <= 24) ball.y = map(clock,0,24,bankStart.y,bankStart.y-20);
    else ball.y = map(constrain(clock,24,60),24,60,bankStart.y-20,163);
    if (clock >= 60) finish();
  }
}
//switch scene or win the game
function finish() {
  power = 0;
  changed = false;
  if (scene === 2) changeState("win");
  else changeState("transition");
}

//change scene
function transition() {
  if (clock < 39) irisRadius = map(clock,0,39,1000,14);
  else {
    if (!changed) {
      scene++;
      start = {x:ball.x,y:ball.y};
      changed = true;
    }
    if (clock < 44) irisRadius = map(clock,39,44,14,26);
    else if (clock < 48) irisRadius = map(clock,44,48,26,14);
    else irisRadius = map(constrain(clock,48,87),48,87,14,1000);
    if (clock >= 87) changeState("ready");
  }
}
//drawing settings
function gameCircle(x,y,size,fillColor) {
  noStroke();
  fill(fillColor);
  ellipse(x,y,size,size);
}

function gameRect(x,y,w,h,fillColor) {
  noStroke();
  fill(fillColor);
  rect(x,y,w,h);
}

function gameText(words,x,y,size,fillColor) {
  noStroke();
  fill(fillColor);
  textSize(size);
  text(words,x,y);
}

function drawPlayer() {
  let stretch = map(kick,0,7,0,1);
  if (kick > 7) stretch = map(kick,7,14,1,0);
  push();
  translate(start.x,start.y);
  if (scene === 2) {
    gameCircle(0,20,24,"#37434a");
    gameRect(-9,34,18,48,"#37434a");
    translate(0,42);
  }

  rotate(angle);  // draw "player"
  if (scene === 0) {
    gameCircle(-32,0,28,"#37434a");
    if (kick > 0) gameRect(-32,-4,12+30*stretch,8,"#37434a");
  } else if (scene === 1) {
    translate(18*stretch,0);
    gameRect(-516,-3,500,6,"#cda574");
  } else gameRect(0,-5,42+80*stretch,10,"#37434a");
  pop();
}

function drawArrow() {
  let arrowLength = 40+100*power;
  push();
  translate(ball.x,ball.y);
  rotate(angle);
  // arrow look like: -  -   -  -  -  -  >
  for (let x = 18; x < arrowLength-12; x += 12) gameRect(x,-1,min(6,arrowLength-12-x),2,"white");
  triangle(arrowLength,0,arrowLength-12,-6,arrowLength-12,6);
  pop();
}

function drawUI() {
  gameRect(774,150,16,200,"white");
  gameRect(776,348-196*power,12,196*power,"#eb912d");
  gameText(round(power*100)+"%",782,136,12,"#222222");
  gameRect(215,7,370,23,"#333333");
  gameText("Hold to charge · Release to shoot · R to retry",400,19,13,"white");
  if (state === "spent") {
    gameRect(185,220,430,60,"white");
    gameText("press R to try again",400,250,28,"#222222");
  }
  if (state === "win") gameText("You Win",400,220,40,"black");
}

function drawIris() {
  // huge black circle
  push();
  noFill();
  stroke(0);
  strokeWeight(2000);
  ellipse(ball.x,ball.y,irisRadius*2+2000,irisRadius*2+2000);
  pop();
}