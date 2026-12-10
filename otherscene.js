let startDots = [];
let startDotRadius = 30;
let startDotCount = 10;

function createStartDots() {
    for (let dot = 0; dot < startDotCount; dot++) {
        startDots.push({
            noiseX: random(10000),
            noiseY: random(10000),
            x: 0,
            y: 0
        });
    }
}

function startscreen() {
    background(0);

    if (startDots.length === 0) {
        createStartDots();
    }

    push();
    translate(-width / 2, -height / 2);
    noStroke();
    fill(0, 204, 0);

    for (let dot = 0; dot < startDots.length; dot++) {
        let currentDot = startDots[dot];

        currentDot.x = map(
            noise(currentDot.noiseX + frameCount * 0.004),
            0, 1, startDotRadius, width - startDotRadius
        );
        currentDot.y = map(
            noise(currentDot.noiseY + frameCount * 0.004),
            0, 1, startDotRadius, height - startDotRadius
        );

        push();
        noFill();
        stroke(green);
        strokeWeight(1);
        translate(currentDot.x, currentDot.y, 0);
        let vecX = noise(currentDot.noiseX + frameCount * 0.004)-noise(currentDot.noiseX + (frameCount-1) * 0.004);
        let vecY = noise(currentDot.noiseY + frameCount * 0.004)-noise(currentDot.noiseY + (frameCount-1) * 0.004);
        rotateZ(atan2(vecY, vecX)+PI);
        rotateX(PI/2);
        scale(0.3);
        model(bee);
        pop();
    }

    pop();
}

function loadscreen() {
    background(0);

    let barWidth = min(width * 0.55, 520);
    let barHeight = 42;
    let barX = width / 2 - barWidth / 2;
    let barY = height / 2 + 20;

    push();
    // 以左上角為 2D 座標原點。
    translate(-width / 2, -height / 2);

    noStroke();
    fill(0, 204, 0);
    textFont(panelFont);
    textSize(24);
    textAlign(CENTER, CENTER);
    text("LOADING...", width / 2, barY - 45);

    noFill();
    stroke(0, 204, 0);
    strokeWeight(4);
    rect(barX, barY, barWidth, barHeight);

    noStroke();
    fill(0, 204, 0);
    rect(barX + 8, barY + 8, (barWidth - 16) * 0.62, barHeight - 16);

    pop();
}

function mousePressed() {
    if (loadmode != 1) {
        return;
    }

    for (let dot = 0; dot < startDots.length; dot++) {
        let currentDot = startDots[dot];
        let clickDistance = dist(mouseX, mouseY, currentDot.x, currentDot.y);
        if (clickDistance <= startDotRadius) {
            loadmode = 0;
            bgm.loop(true);
            bgm.play();
            runTraceroute(targetIP);
            return;
        }
    }
}
