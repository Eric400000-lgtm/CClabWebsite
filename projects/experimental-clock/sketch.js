let shipAngle = 0;
let timeDifference = 0;

function setup() {
  createCanvas(600, 600).parent("sketch-holder");
  describe("A white spaceship orbits a blue Earth. Two clocks show the time on Earth and aboard the ship.");
  textAlign(CENTER, CENTER);
}

function draw() {
  background(5, 12, 35);

  // Earth
  noStroke();
  fill(40, 130, 255);
  circle(300, 300, 18);

  // Current Earth time in seconds
  let earthSeconds = hour() * 3600 + minute() * 60 + second();

  // Earth Time
  fill(255);
  textSize(14);
  text("Earth Time", 300, 245);

  textSize(20);
  text(formatTime(earthSeconds), 300, 265);

  // Spaceship Function
  drawSpaceship();

  // Spaceship Time
  let spaceshipSeconds = earthSeconds + timeDifference;  //
  if (spaceshipSeconds < 0) {
    spaceshipSeconds += 86400;// 1 day= 86400 second
  }

  textSize(14);
  text("Spaceship Time", 300, 550);

  textSize(20);
  text(formatTime(spaceshipSeconds), 300, 575);
}


function drawSpaceship() {
  let y = constrain(mouseY, 0, height);

  // Higher mouse = faster spaceship
  let speed = map(y, 0, height, 0.3, 0);

  // Higher speed = faster time difference
  let dilation = map(y, 0, height, 2, 0);

  timeDifference -= dilation * deltaTime / 1000;

  push();

  translate(300, 300);
  rotate(shipAngle);
  translate(210, 0);

  // Time difference
  push();
  rotate(-shipAngle);

  fill(255);
  textSize(14);
  text(round(timeDifference) + "s", 0, -25);

  pop();

  // Spaceship
  rotate(PI);

  fill(255);
  triangle(
    0, -10,
    -7, 8,
    7, 8
  );

  pop();

  shipAngle += speed;
}


function formatTime(time) {
  let h = floor(time / 3600);
  let m = floor((time % 3600) / 60);
  let s = floor(time % 60);

  return nf(h, 2) + ":" + nf(m, 2) + ":" + nf(s, 2);
}

/*    -----------------------------Note-------------------------------------------------
map() - 把一个范围里的数值转换到另一个范围，例如把 mouseY 转换成飞船速度。

constrain() - 把数值限制在指定范围内，防止 mouseY 超出画布后出现负速度。

hour() - 获取当前小时。

minute() - 获取当前分钟。

second() - 获取当前秒数。

floor() - 向下取整，例如 12.8 变成 12。

round() - 四舍五入取整，例如 12.6 变成 13。

nf() - 给数字补位，例如 8 变成 08。

deltaTime - 表示上一帧到这一帧经过了多少毫秒。

translate() - 移动坐标原点。

rotate() - 旋转整个坐标系统。

push() - 暂时保存当前的坐标和绘图设置。

pop() - 恢复到之前保存的坐标和绘图设置。

triangle() - 画一个三角形。

circle() - 画一个圆。

fill() - 设置图形或文字的填充颜色。

noStroke() - 取消图形外边框。

text() - 在画布上显示文字。

textSize() - 设置文字大小。

textAlign() - 设置文字对齐方式。

createCanvas() - 创建画布。

background() - 设置每一帧的背景颜色。

height - 当前画布的高度。

mouseY - 鼠标当前的纵向位置。


% - 取余数，例如算时间时用来取剩下的分钟和秒。
*/