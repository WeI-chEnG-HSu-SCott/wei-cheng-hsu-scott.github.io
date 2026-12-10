let access;
let targetIP;
let loadmode = 1;

//color map
let green;

//drawing
let x;
let y;
let z;

//bee
let bee;

//font
let panelFontPath = "PressStart2P-Regular.ttf";
let panelFont;

//sound
let bgm;

let routeData = [];
let probeInfo = null;

let isLoading = false;

const API_BASE = "https://api.globalping.io/v1";

async function setup() {
  panelFont = await loadFont(panelFontPath);
  bgm = await loadSound("stick_bug.mp3");
  
  createCanvas(windowWidth, windowHeight, WEBGL);

  // canvas 建立後才能把自訂游標套用到它。
  // cursor.png 是 19 x 27，因此 (0, 0) 是左上角的點擊位置。
  cursor("cursor.png", 0, 0);

  access = await loadJSON("select_ip.json");

  targetIP = access[int(random(0, 5))].client_ip;

  targetVector = createVector(0, 0, 0);
  twistVector = createVector(0, 0, 0);
  x = 40.69370;
  y = -73.96353;
  z = 0;

  //bee
  bee = await loadModel("bee.obj", true);

  //def color
  green = 'rgb(0, 204, 0)';
}

function draw() {

  background(0);

  fill(green);

  if (loadmode == 1) {
    startscreen();
    return;
  } else if (routeData.length === 0) {
    loadscreen();
    return;
  }
  calcuVector();
  drawBee();
  drawTunnel();
  drawPanel();
}

