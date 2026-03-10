let mode = 0;
let brushes = ['✏️ PENCIL', '🌟 GLOW', '💥 EXPLODE'];
let particles = [];
let strokeSize = 4;
let explosionSize = 60;

let colors = [
  [255, 255, 255],
  [255, 80,  80 ],
  [80,  180, 255],
  [80,  255, 140],
  [255, 220, 50 ],
  [220, 80,  255],
  [255, 140, 0  ],
];

let selectedColor = 0;
let explosionColors = [0, 1, 2];

function setup() {
  createCanvas(800, 700);
  background(20);
}

function draw() {
  for (let i = particles.length - 1; i >= 0; i--) {
    let p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.15;
    p.life -= 2;
    fill(p.r, p.g, p.b, p.life);
    noStroke();
    circle(p.x, p.y, p.size);
    if (p.life <= 0) particles.splice(i, 1);
  }

  if (mouseIsPressed && mouseY < 560 && mode !== 2) {
    drawBrush();
  }

  drawUI();
}

function drawBrush() {
  let c = colors[selectedColor];
  if (mode === 0) {
    stroke(c[0], c[1], c[2]);
    strokeWeight(strokeSize);
    line(pmouseX, pmouseY, mouseX, mouseY);
  } else if (mode === 1) {
    for (let i = 3; i >= 1; i--) {
      stroke(c[0], c[1], c[2], 40 / i);
      strokeWeight(strokeSize * i * 1.5);
      line(pmouseX, pmouseY, mouseX, mouseY);
    }
    stroke(c[0], c[1], c[2], 220);
    strokeWeight(strokeSize * 0.5);
    line(pmouseX, pmouseY, mouseX, mouseY);
  }
}

function drawUI() {
  fill(30);
  noStroke();
  rect(0, 560, width, 140);

  // --- Row 1: Mode buttons + Clear ---
  for (let i = 0; i < brushes.length; i++) {
    fill(mode === i ? '#00cc66' : '#444');
    noStroke();
    rect(10 + i * 180, 568, 170, 30, 4);
    fill(255);
    textSize(13);
    textAlign(CENTER);
    text(brushes[i], 95 + i * 180, 588);
  }
  fill('#cc3333');
  noStroke();
  rect(width - 90, 568, 80, 30, 4);
  fill(255);
  textSize(13);
  textAlign(CENTER);
  text('CLEAR', width - 50, 588);

  // --- Row 2: Brush color ---
  fill(180); noStroke(); textSize(11); textAlign(LEFT);
  text('BRUSH COLOR', 10, 613);
  for (let i = 0; i < colors.length; i++) {
    let c = colors[i];
    let x = 10 + i * 44;
    fill(c[0], c[1], c[2]);
    stroke(selectedColor === i ? 255 : 60);
    strokeWeight(selectedColor === i ? 2.5 : 1);
    rect(x, 617, 36, 36, 4);
  }

  // --- Row 3: Explosion colors ---
  fill(180); noStroke(); textSize(11); textAlign(LEFT);
  text('EXPLOSION COLORS  (click to toggle)', 10, 665);
  for (let i = 0; i < colors.length; i++) {
    let c = colors[i];
    let x = 10 + i * 44;
    let on = explosionColors.includes(i);
    fill(c[0], c[1], c[2], on ? 255 : 80);
    stroke(on ? 255 : 60);
    strokeWeight(on ? 2.5 : 1);
    rect(x, 669, 36, 36, 4);
    if (on) {
      fill(0, 0, 0, 180);
      noStroke();
      textSize(16);
      textAlign(CENTER);
      text('✓', x + 18, 692);
    }
  }

  // --- Sliders ---
  fill(180); noStroke(); textSize(11); textAlign(LEFT);
  text('STROKE: ' + strokeSize, 380, 613);
  fill(60); rect(380, 617, 200, 8, 3);
  fill('#00cc66'); rect(380, 617, map(strokeSize, 1, 30, 0, 200), 8, 3);
  fill(255); noStroke(); circle(380 + map(strokeSize, 1, 30, 0, 200), 621, 16);

  fill(180); noStroke(); textSize(11); textAlign(LEFT);
  text('BURST: ' + explosionSize, 620, 613);
  fill(60); rect(620, 617, 170, 8, 3);
  fill('#ff6622'); rect(620, 617, map(explosionSize, 10, 150, 0, 170), 8, 3);
  fill(255); noStroke(); circle(620 + map(explosionSize, 10, 150, 0, 170), 621, 16);
}

function mousePressed() {
  // Mode buttons
  for (let i = 0; i < brushes.length; i++) {
    if (mouseX > 10 + i * 180 && mouseX < 180 + i * 180 && mouseY > 568 && mouseY < 598) {
      mode = i; return;
    }
  }

  // Clear
  if (mouseX > width - 90 && mouseX < width - 10 && mouseY > 568 && mouseY < 598) {
    background(20); return;
  }

  // Brush color
  for (let i = 0; i < colors.length; i++) {
    let x = 10 + i * 44;
    if (mouseX > x && mouseX < x + 36 && mouseY > 617 && mouseY < 653) {
      selectedColor = i; return;
    }
  }

  // Explosion colors
  for (let i = 0; i < colors.length; i++) {
    let x = 10 + i * 44;
    if (mouseX > x && mouseX < x + 36 && mouseY > 669 && mouseY < 705) {
      if (explosionColors.includes(i)) {
        if (explosionColors.length > 1) {
          explosionColors = explosionColors.filter(c => c !== i);
        }
      } else {
        explosionColors.push(i);
      }
      return;
    }
  }

  // Stroke slider
  if (mouseX > 380 && mouseX < 580 && mouseY > 613 && mouseY < 629) {
    strokeSize = floor(map(mouseX, 380, 580, 1, 30)); return;
  }

  // Burst slider
  if (mouseX > 620 && mouseX < 790 && mouseY > 613 && mouseY < 629) {
    explosionSize = floor(map(mouseX, 620, 790, 10, 150)); return;
  }

  // Explode
  if (mode === 2 && mouseY < 560) {
    for (let i = 0; i < explosionSize; i++) {
      let ci = explosionColors[floor(random(explosionColors.length))];
      let c = colors[ci];
      particles.push({
        x: mouseX, y: mouseY,
        vx: random(-6, 6),
        vy: random(-10, 2),
        r: c[0], g: c[1], b: c[2],
        size: random(3, map(explosionSize, 10, 150, 4, 18)),
        life: random(150, 255)
      });
    }
  }
}

function mouseDragged() {
  if (mouseX > 380 && mouseX < 580 && mouseY > 613 && mouseY < 629) {
    strokeSize = floor(map(constrain(mouseX, 380, 580), 380, 580, 1, 30));
  }
  if (mouseX > 620 && mouseX < 790 && mouseY > 613 && mouseY < 629) {
    explosionSize = floor(map(constrain(mouseX, 620, 790), 620, 790, 10, 150));
  }
}

function keyPressed() {
  if (key === 'c' || key === 'C') background(20);
}