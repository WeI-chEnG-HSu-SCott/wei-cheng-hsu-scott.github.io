let panelWidth = 450;
let panelHeight = 260;
let panelRight = 32;
let panelBottom = 32;

let panelTextSize = 16;
let panelPadding = 24;

function drawPanel() {
    let panelX = width - panelWidth - panelRight;
    let panelY = height - panelHeight - panelBottom;

    let lastHop = routeData[routeData.length - 1];
    let city = "N/A";
    let country = "N/A";
    let latitude = "N/A";
    let longitude = "N/A";
    let nextHop = "N/A";
    let roundTripTime = "N/A";

    if (lastHop) {
        nextHop = getPanelValue(lastHop.ip);
        if (lastHop.rtt !== null && lastHop.rtt !== undefined) {
            roundTripTime = lastHop.rtt.toFixed(2);
        }else{
            roundTripTime = "N/A";
        }

        if (lastHop.location) {
            city = getPanelValue(lastHop.location.city);
            country = getPanelValue(lastHop.location.country);
            latitude = getPanelValue(lastHop.location.latitude);
            longitude = getPanelValue(lastHop.location.longitude);
        }
    }

    let panelLines = [
        "Next Hop: " + nextHop,
        "Round-Trip Time: " + roundTripTime,
        "City: " + city,
        "Country: " + country,
        "Latitude: " + latitude,
        "Longitude: " + longitude
    ];

    let lineSpacing = (panelHeight - panelPadding * 2) / panelLines.length;

    push();
    translate(-width / 2, -height / 2);

    fill(0);
    stroke(green);
    strokeWeight(4);
    rect(panelX, panelY, panelWidth, panelHeight);

    noStroke();
    fill(green);
    textSize(panelTextSize);

    textFont(panelFont);

    for (let line = 0; line < panelLines.length; line++) {
        let textX = panelX + panelPadding;
        let textY = panelY + panelPadding + panelTextSize + line * lineSpacing;
        text(panelLines[line], textX, textY);
    }

    pop();
}

function getPanelValue(value) {
    if (value === null || value === undefined || value === "") {
        return "N/A";
    }

    return value;
}
