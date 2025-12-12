// sketch.js

let particles = [];
let maxParticles = 40;   // fewer, bigger particles
let bgHue = 0;           // background hue (0–360)

function setup() {
  createCanvas(windowWidth, windowHeight);

  // use HSB so we can do rainbow with hue
  colorMode(HSB, 360, 100, 100, 255);

  makeParticles(maxParticles);
}

function draw() {
  // time value for smooth color change
  let t = frameCount * 0.003;

  // noise → 0..1, map to 0..360 (full rainbow)
  bgHue = map(noise(t), 0, 1, 0, 360);

  // rainbow background: medium saturation, bright
  background(bgHue, 60, 90);

  // LOOP: update + draw particles
  for (let i = 0; i < particles.length; i++) {
    particles[i].update(0.003);   // noise speed for movement
    particles[i].display(220);   // alpha
  }
}

// simple function: create particles
function makeParticles(num) {
  particles = [];

  for (let i = 0; i < num; i++) {
    let x = random(0, width);
    let y = random(0, height);
    let d = random(1, 50);  // big particles
    particles.push(new particle(x, y, d));
  }
}
