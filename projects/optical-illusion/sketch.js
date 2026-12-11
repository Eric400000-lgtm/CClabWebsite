let stripe = 22;
let gap = 18;
let step = stripe + gap;
let speed = 1.2;


let outer = [
  [0, 0, 150, 300, "v", -1],
  [150, 0, 150, 150, "v", -1],
  [300, 0, 300, 150, "h", -1],
  [450, 150, 150, 150, "h", -1],
  [0, 300, 150, 150, "h", 1],
  [0, 450, 300, 150, "h", 1],
  [300, 450, 150, 150, "v", 1],
  [450, 300, 150, 300, "v", 1]
];

let inner = [
  [150, 150, 150, 150, "h", 1],
  [300, 150, 150, 150, "v", -1],
  [150, 300, 150, 150, "v", 1],
  [300, 300, 150, 150, "h", -1]
];

function setup() {
  createCanvas(600, 600).parent("sketch-holder");
  describe("Black and white stripes move sideways in some blocks and up or down in others.");
  noStroke();
}

function draw() {
  background(255);

  let offset = (frameCount * speed) % step;

  fill(0);

  drawStripes(outer, offset);
  drawStripes(inner, offset);
}

function drawStripes(blocks, offset) {

  for (let i = 0; i < blocks.length; i++) {
    let b = blocks[i];

    let x = b[0];
    let y = b[1];
    let w = b[2];
    let h = b[3];
    let type = b[4];
    let dir = b[5];

    if (type === "v") {

      for (let j = -step; j < width + step; j += step) {
        let xx = j + offset * dir;

        let left = max(xx, x);
        let right = min(xx + stripe, x + w);

        if (right > left) {
          rect(left, y, right - left, h);
        }
      }

    } else {

      for (let j = -step; j < height + step; j += step) {
        let yy = j + offset * dir;

        let top = max(yy, y);
        let bottom = min(yy + stripe, y + h);

        if (bottom > top) {
          rect(x, top, w, bottom - top);
        }
      }
    }
  }
}