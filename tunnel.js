//tunnel
let targetVector;
let twistVector;
let vectorWeight = 0.1;
let transformSpeed = 0.01;

let ringCount = 30;
let pointCount = 24;
let tunnelRadius = 650;
let ringDistance = 300;
let lengthCount = 0;

function calcuVector(){
    if(lengthCount < routeData.length){
        if(routeData[routeData.length-1].location != undefined){
            if(routeData[routeData.length-1].location.error != true){
                let curX = routeData[routeData.length-1].location.longitude;
                let curY = routeData[routeData.length-1].location.latitude;
                    targetVector.set(atan((curX-x)*vectorWeight/HALF_PI), atan((curY-y)*vectorWeight/HALF_PI), 0)
                    x = curX;
                    y = curY;
                    lengthCount++;
                    console.log(targetVector);

            }
        }
    }
    
  let lerpX = lerp(twistVector.x, targetVector.x, transformSpeed);
  let lerpY = lerp(twistVector.y, targetVector.y, transformSpeed);
  twistVector.set(lerpX, lerpY, 0);
}

function drawTunnel(){
    stroke(green);
    strokeWeight(3);
    noFill();

    let speed = 1;
    let frameCount = (millis()*speed%ringDistance) / ringDistance;

    //circle
    for (let ring = 0; ring < ringCount; ring++) {
        beginShape();
        for (let point = 0; point <= pointCount; point++) {
            let position = getTunnelPoint(ring, point);
            let positionPrev = getTunnelPoint(ring-1, point);
            let targetX = lerp(position.x, positionPrev.x, frameCount);
            let targetY = lerp(position.y, positionPrev.y, frameCount);
            let targetZ = lerp(position.z, positionPrev.z, frameCount);
            vertex(targetX, targetY, targetZ);
        }

        endShape();
    }

    // line
    for (let point = 0; point < pointCount; point++) {
        beginShape();
        for (let ring = 0; ring < ringCount; ring++) {
            let position = getTunnelPoint(ring, point);
            let positionPrev = getTunnelPoint(ring-1, point);
            let targetX = lerp(position.x, positionPrev.x, frameCount);
            let targetY = lerp(position.y, positionPrev.y, frameCount);
            let targetZ = lerp(position.z, positionPrev.z, frameCount);
            vertex(targetX, targetY, targetZ);
        }
        endShape();
    }
}

function getTunnelPoint(ring, point) {
    let distance = ring * ringDistance;
    let angle = TWO_PI * point / pointCount;

    let curveDistance = distance * distance * 0.0005;
    let centerX = twistVector.x * curveDistance;
    let centerY = twistVector.y * curveDistance;

    let rotation = twistVector.heading() * ring * 0.12;
    let x = centerX + cos(angle + rotation) * tunnelRadius;
    let y = centerY + sin(angle + rotation) * tunnelRadius;
    let z = -distance;

    return createVector(x, y, z);
}
