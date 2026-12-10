function drawBee(){
    push();
    noFill();
    stroke(green);
    strokeWeight(1);
    rotateX(PI);
    rotateY(twistVector.x);
    rotateY(PI/2);
    rotateZ(-PI/24);
    translate(50, -windowHeight/10, 0);
    let transX = windowWidth/10*(noise(0.01*frameCount)-.5);
    let transY = windowHeight/10*(noise(0.01*frameCount+10000)-.5);
    translate(0, transY, transX);
    model(bee);
    pop();
}