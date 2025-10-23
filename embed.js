const body = document.body;
const head = document.head;
body.innerHTML += `<div class="sub_body">
      <div id="mlem" class="mlem" style="z-index: 2000"></div>
      <div id="mlem2" class="mlem" style="z-index: 1999"></div>
      <div id="mlem3" class="mlem" style="z-index: 1998"></div>
      <div id="mlem4" class="mlem" style="z-index: 1997"></div>
      <div id="mlem5" class="mlem" style="z-index: 1996"></div>
      <div id="mlem6" class="mlem" style="z-index: 1995"></div>
      <div id="mlem7" class="mlem" style="z-index: 1994"></div>
      <div id="mlem8" class="mlem" style="z-index: 1993"></div>
      <div id="mlem9" class="mlem" style="z-index: 1992"></div>
      <div id="mlem10" class="mlem" style="z-index: 1991"></div>
      <div id="mlem11" class="mlem" style="z-index: 1990"></div>
      <div id="mlem12" class="mlem" style="z-index: 1989"></div>
      <div id="mlem13" class="mlem" style="z-index: 1988"></div>
      <div id="mlem14" class="mlem" style="z-index: 1987"></div>
      <div id="mlem15" class="mlem" style="z-index: 1986"></div>
      <div id="mlem16" class="mlem" style="z-index: 1985"></div>
      <div id="mlem17" class="mlem" style="z-index: 1984"></div>
      <div id="mlem18" class="mlem" style="z-index: 1983"></div>
      <div id="mlem19" class="mlem" style="z-index: 1982"></div>
      <div id="mlem20" class="mlem" style="z-index: 1981"></div>
    
    </div>
    <div  id="score">
    </div>`;
head.innerHTML += `
    <style>
      
.mlem {
  position: fixed;
  width: 50px;
  height: 50px;
  border-radius: 9999px;
  background-color: red;
  z-index: 999;
}
#score {
  width: 8vw;
  height: 10vh;
  border: 2px black solid;
  border-radius: 5px;
  position: fixed;
  top: 0;
  left: 46vw;
  z-index: 3000;
  background-color: lightgreen;
  color: red;
  justify-content: center;
  align-items: center;
  text-align: center;
  font-size: 4em;
  font-family: 'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif;
}
    </style>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />`;
const a1 = document.getElementById("mlem");
const a2 = document.getElementById("mlem2");
const a3 = document.getElementById("mlem3");
const a4 = document.getElementById("mlem4");
const a5 = document.getElementById("mlem5");
const a6 = document.getElementById("mlem6");
const a7 = document.getElementById("mlem7");
const a8 = document.getElementById("mlem8");
const a9 = document.getElementById("mlem9");
const a10 = document.getElementById("mlem10");
const a11 = document.getElementById("mlem11");
const a12 = document.getElementById("mlem12");
const a13 = document.getElementById("mlem13");
const a14 = document.getElementById("mlem14");
const a15 = document.getElementById("mlem15");
const a16 = document.getElementById("mlem16");
const a17 = document.getElementById("mlem17");
const a18 = document.getElementById("mlem18");
const a19 = document.getElementById("mlem19");
const a20 = document.getElementById("mlem20");

let pos = [
  { x: 0, y: 0 },
  { x: 0, y: 0 },
  { x: 0, y: 0 },
  { x: 0, y: 0 },
  { x: 0, y: 0 },
  { x: 0, y: 0 },
  { x: 0, y: 0 },
  { x: 0, y: 0 },
  { x: 0, y: 0 },
  { x: 0, y: 0 },
  { x: 0, y: 0 },
  { x: 0, y: 0 },
  { x: 0, y: 0 },
  { x: 0, y: 0 },
  { x: 0, y: 0 },
  { x: 0, y: 0 },
  { x: 0, y: 0 },
  { x: 0, y: 0 },
  { x: 0, y: 0 },
  { x: 0, y: 0 },
];

function setDiv(div, x, y, color) {
  div.style.left = x - 25 + "px";
  div.style.top = y - 25 + "px";
  div.style.backgroundColor = color;
}

document.addEventListener("mousemove", function (event) {
  pos[19].x = event.clientX;
  pos[19].y = event.clientY;
  setDiv(a20, pos[19].x, pos[19].y, "rgb(255, 0, 0)");
});

function animate() {
  pos[18].x += (pos[19].x - pos[18].x) * 0.2;
  pos[18].y += (pos[19].y - pos[18].y) * 0.2;
  setDiv(a19, pos[18].x, pos[18].y, "rgb(255, 64, 0)");

  pos[17].x += (pos[18].x - pos[17].x) * 0.2;
  pos[17].y += (pos[18].y - pos[17].y) * 0.2;
  setDiv(a18, pos[17].x, pos[17].y, "rgb(255, 128, 0)");

  pos[16].x += (pos[17].x - pos[16].x) * 0.2;
  pos[16].y += (pos[17].y - pos[16].y) * 0.2;
  setDiv(a17, pos[16].x, pos[16].y, "rgb(255, 191, 0)");

  pos[15].x += (pos[16].x - pos[15].x) * 0.2;
  pos[15].y += (pos[16].y - pos[15].y) * 0.2;
  setDiv(a16, pos[15].x, pos[15].y, "rgb(255, 255, 0)");

  pos[14].x += (pos[15].x - pos[14].x) * 0.2;
  pos[14].y += (pos[15].y - pos[14].y) * 0.2;
  setDiv(a15, pos[14].x, pos[14].y, "rgb(191, 255, 0)");

  pos[13].x += (pos[14].x - pos[13].x) * 0.2;
  pos[13].y += (pos[14].y - pos[13].y) * 0.2;
  setDiv(a14, pos[13].x, pos[13].y, "rgb(128, 255, 0)");

  pos[12].x += (pos[13].x - pos[12].x) * 0.2;
  pos[12].y += (pos[13].y - pos[12].y) * 0.2;
  setDiv(a13, pos[12].x, pos[12].y, "rgb(64, 255, 0)");

  pos[11].x += (pos[12].x - pos[11].x) * 0.2;
  pos[11].y += (pos[12].y - pos[11].y) * 0.2;
  setDiv(a12, pos[11].x, pos[11].y, "rgb(0, 255, 0)");

  pos[10].x += (pos[11].x - pos[10].x) * 0.2;
  pos[10].y += (pos[11].y - pos[10].y) * 0.2;
  setDiv(a11, pos[10].x, pos[10].y, "rgb(0, 255, 64)");

  pos[9].x += (pos[10].x - pos[9].x) * 0.2;
  pos[9].y += (pos[10].y - pos[9].y) * 0.2;
  setDiv(a10, pos[9].x, pos[9].y, "rgb(0, 255, 128)");

  pos[8].x += (pos[9].x - pos[8].x) * 0.2;
  pos[8].y += (pos[9].y - pos[8].y) * 0.2;
  setDiv(a9, pos[8].x, pos[8].y, "rgb(0, 255, 191)");

  pos[7].x += (pos[8].x - pos[7].x) * 0.2;
  pos[7].y += (pos[8].y - pos[7].y) * 0.2;
  setDiv(a8, pos[7].x, pos[7].y, "rgb(0, 255, 255)");

  pos[6].x += (pos[7].x - pos[6].x) * 0.2;
  pos[6].y += (pos[7].y - pos[6].y) * 0.2;
  setDiv(a7, pos[6].x, pos[6].y, "rgb(0, 191, 255)");

  pos[5].x += (pos[6].x - pos[5].x) * 0.2;
  pos[5].y += (pos[6].y - pos[5].y) * 0.2;
  setDiv(a6, pos[5].x, pos[5].y, "rgb(0, 128, 255)");

  pos[4].x += (pos[5].x - pos[4].x) * 0.2;
  pos[4].y += (pos[5].y - pos[4].y) * 0.2;
  setDiv(a5, pos[4].x, pos[4].y, "rgb(0, 64, 255)");

  pos[3].x += (pos[4].x - pos[3].x) * 0.2;
  pos[3].y += (pos[4].y - pos[3].y) * 0.2;
  setDiv(a4, pos[3].x, pos[3].y, "rgb(64, 0, 255)");

  pos[2].x += (pos[3].x - pos[2].x) * 0.2;
  pos[2].y += (pos[3].y - pos[2].y) * 0.2;
  setDiv(a3, pos[2].x, pos[2].y, "rgb(128, 0, 255)");

  pos[1].x += (pos[2].x - pos[1].x) * 0.2;
  pos[1].y += (pos[2].y - pos[1].y) * 0.2;
  setDiv(a2, pos[1].x, pos[1].y, "rgb(191, 0, 255)");

  pos[0].x += (pos[1].x - pos[0].x) * 0.2;
  pos[0].y += (pos[1].y - pos[0].y) * 0.2;
  setDiv(a1, pos[0].x, pos[0].y, "rgb(255, 0, 255)");

  requestAnimationFrame(animate);
}

animate();
const score = document.getElementById("score");
let count = 0;
for (let i = 0; i < 50; i++) {
  const appleContainer = document.createElement("div");
  appleContainer.style.cssText =
    "position: fixed; width: 2.5px; height: 2.5px; margin: 5px auto; z-index: 2001;";

  const apple = document.createElement("div");
  apple.style.cssText =
    "width: 40px; height: 40px; background: red; border-radius: 50%; position: absolute; top: 2.5px; left: 2.5px;";

  const stem = document.createElement("div");
  stem.style.cssText =
    "width: 2px; height: 5px; background: brown; position: absolute; top: -1.25px; left: 50%; transform: translateX(-50%);";

  const leaf = document.createElement("div");
  leaf.style.cssText =
    "width: 10px; height: 7.5px; background: green; border-radius: 0 50% 0 50%; position: absolute; top: -2.5px; left: 55%; transform: rotate(-20deg);";

  appleContainer.appendChild(apple);
  appleContainer.appendChild(stem);
  appleContainer.appendChild(leaf);
  document.body.appendChild(appleContainer);

  function randomPosition(container) {
    const x = Math.random() * (window.innerWidth - 20);
    const y = Math.random() * (window.innerHeight - 20);
    container.style.left = x + "px";
    container.style.top = y + "px";
    container.style.display = "block";
  }

  randomPosition(appleContainer);
  appleContainer.addEventListener("mouseover", () => {
    appleContainer.style.display = "none";
    count = count + 1;
    score.innerText = count;
    setTimeout(() => randomPosition(appleContainer), 1000);
  });
}
