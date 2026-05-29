let ctx;
let canvas;

function init() {
  canvas = document.getElementById("canvas");
  ctx = canvas.getContext("2d");

  drawClock();
}

function drawClock() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawTicks();
  drawHands();
  drawText();

  requestAnimationFrame(drawClock);
}

function drawTicks() {
  ctx.save();
  ctx.translate(100, 100);

  for (let i = 0; i < 60; i++) {
    ctx.save();
    ctx.rotate((Math.PI / 30) * i);

    ctx.beginPath();
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 1;

    if (i % 5 === 0) {
      ctx.moveTo(0, -90);
      ctx.lineTo(0, -70);
    } else {
      ctx.moveTo(0, -90);
      ctx.lineTo(0, -80);
    }

    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}

function drawHands() {
  const now = new Date();
  const sec = now.getSeconds() + now.getMilliseconds() / 1000;
  const min = now.getMinutes() + sec / 60;
  const hour = (now.getHours() % 12) + min / 60;

  ctx.save();
  ctx.translate(100, 100);

  // 時針（青）
  ctx.save();
  ctx.rotate((Math.PI / 6) * hour);
  ctx.strokeStyle = "#0066cc";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(0, 10);
  ctx.lineTo(0, -45);
  ctx.stroke();
  ctx.restore();

  // 分針（青）
  ctx.save();
  ctx.rotate((Math.PI / 30) * min);
  ctx.strokeStyle = "#0066cc";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 15);
  ctx.lineTo(0, -70);
  ctx.stroke();
  ctx.restore();

  // 秒針（赤）
  ctx.save();
  ctx.rotate((Math.PI / 30) * sec);
  ctx.strokeStyle = "red";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 20);
  ctx.lineTo(0, -80);
  ctx.stroke();
  ctx.restore();

  // 中心点
  ctx.beginPath();
  ctx.fillStyle = "#000";
  ctx.arc(0, 0, 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawText() {
  const now = new Date();

  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const ss = String(now.getSeconds()).padStart(2, "0");

  const text = `${hh}:${mm}:${ss} GMT+0900 (日本標準時)`;

  ctx.save();
  ctx.font = "12px sans-serif";
  ctx.fillStyle = "#000";
  ctx.textAlign = "center";
  ctx.fillText(text, 100, 220);
  ctx.restore();
}
