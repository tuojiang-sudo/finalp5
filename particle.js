// particle.js

class particle {

  constructor(posX, posY, diam) {

    this.x = posX;
    this.y = posY;

    this.d = diam;

    // Noise initial positions for movement
    this.nPos1 = random(-1000, 1000); // for x
    this.nPos2 = random(-1000, 1000); // for y
  }

  display(a) {
    // use global bgHue from sketch.js

    // FILL: hue on the opposite side of the rainbow (high contrast),
    // bright and fairly saturated (so not dark)
    let fillHue = (bgHue + 180) % 360;

    // small noise to make fill change slowly over time
    let t = frameCount * 0.001;
    let nFill = noise(this.nPos1 * 0.001 + t);

    let fillSat = map(nFill, 0, 1, 50, 100);
    let fillBri = 100;  // keep it bright

    // STROKE: different color than fill, e.g. 90 degrees away
    let strokeHue = (bgHue + 90) % 360;
    let nStroke = noise(this.nPos2 * 0.01 + t + 50);
    let strokeSat = map(nStroke, 0, 1, 40, 100);
    let strokeBri = 80;

    stroke(strokeHue, strokeSat, strokeBri, a);
    strokeWeight(2);

    fill(fillHue, fillSat, fillBri, a);
    circle(this.x, this.y, this.d);
  }

  update(nSpeed) {
    // USE OF NOISE for movement
    let xNoise = noise(this.nPos1 += nSpeed);
    let yNoise = noise(this.nPos2 += nSpeed);

    let xMove = map(xNoise, 0, 1, 0, width);
    let yMove = map(yNoise, 0, 1, 0, height);

    this.x = xMove;
    this.y = yMove;
  }
}
