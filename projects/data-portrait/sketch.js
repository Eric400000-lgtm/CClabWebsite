let dates = ["10/11", "10/12", "10/13", "10/14", "10/15", "10/16", "10/17"];

let opens = [
  [0, 0, 1, 4, 4, 5, 9, 14],
  [1, 0, 3, 8, 4, 4, 6, 11],
  [0, 0, 1, 4, 4, 4, 6, 9],
  [0, 0, 1, 5, 4, 10, 11, 21],
  [0, 0, 1, 3, 4, 4, 5, 9],
  [0, 0, 2, 9, 8, 8, 13, 17],
  [0, 0, 1, 2, 3, 4, 4, 7]
];

let progress = 0;

function setup() {
  createCanvas(600, 600).parent("sketch-holder");
  describe("Seven groups of colored bars show how often I opened apps from October 11 to 17. Taller bars mean more openings.");
}

function draw() {
  background(255);

  let left = 30;
  let baseY = 470;
  let dayGap = 540 / 7;

  progress = min(progress + 0.02, 1);

  stroke(0);
  strokeWeight(1);
  line(left, baseY, 570, baseY);

  for (let d = 0; d < 7; d++) {
    let x = left + d * dayGap + 5;
    drawDay(x, opens[d], dates[d], baseY);
  }
}

function drawDay(x, data, date, baseY) {
  let barW = 7;
  let step = 8.5;

  for (let t = 0; t < 8; t++) {
    let h = map(data[t], 0, 21, 0, 350) * progress;
    let barX = x + t * step;

    fill(getTimeColor(t));
    noStroke();

    if (data[t] == 0) {
      rect(barX, baseY - 2, barW, 2);
    } else {
      rect(barX, baseY - h, barW, h);
    }
  }

  fill(0);
  textAlign(CENTER);
  textSize(7);

  for (let i = 0; i <= 8; i++) {
    let labelX = x + i * step;
    text(i * 3, labelX, baseY + 15);
  }

  textSize(13);
  text(date, x + 33, baseY + 45);
}

function getTimeColor(t) {
  let colors = [
    [20, 40, 100],    // 0-3 深夜
    [35, 65, 140],    // 3-6 凌晨
    [245, 205, 75],   // 6-9 日出
    [240, 135, 60],   // 9-12 上午
    [225, 55, 55],    // 12-15 正午
    [240, 105, 55],   // 15-18 下午
    [245, 195, 75],   // 18-21 日落
    [65, 100, 175]    // 21-24 夜晚
  ];

  return color(colors[t][0], colors[t][1], colors[t][2]);
}