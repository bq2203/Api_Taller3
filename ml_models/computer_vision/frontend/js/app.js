const API_URL = window.APP_CONFIG.API_URL.replace(/\/$/, "");
const SEND_WIDTH = 480;      // ancho del frame enviado (más pequeño = más rápido)
const MIN_INTERVAL = 80;     // ms mínimos entre peticiones

const $ = (id) => document.getElementById(id);
const video = $("video"), overlay = $("overlay"), ctx = overlay.getContext("2d");
const stage = $("stage"), statusEl = $("status"), errorEl = $("error");
const toggleBtn = $("toggleBtn"), snapBtn = $("snapBtn");
const grab = document.createElement("canvas");

let stream = null, running = false, lastFaces = [], lastScale = 1;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function setStatus(text, kind) {
  statusEl.textContent = text;
  statusEl.className = `pill pill--${kind}`;
}

function showError(msg) {
  errorEl.textContent = msg;
  errorEl.hidden = !msg;
}

async function start() {
  showError("");
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: "user" },
      audio: false,
    });
  } catch (e) {
    setStatus("Sin cámara", "error");
    showError("No se pudo acceder a la cámara. Revisa los permisos del navegador (y que el sitio use HTTPS).");
    return;
  }
  video.srcObject = stream;
  await video.play();
  overlay.width = video.videoWidth;
  overlay.height = video.videoHeight;

  stage.classList.add("live");
  toggleBtn.textContent = "Detener cámara";
  toggleBtn.classList.add("is-stop");
  snapBtn.disabled = false;
  setStatus("En vivo", "live");
  running = true;
  loop();
}

function stop() {
  running = false;
  stream?.getTracks().forEach((t) => t.stop());
  video.srcObject = null;
  ctx.clearRect(0, 0, overlay.width, overlay.height);
  stage.classList.remove("live");
  toggleBtn.textContent = "Iniciar cámara";
  toggleBtn.classList.remove("is-stop");
  snapBtn.disabled = true;
  lastFaces = [];
  $("faceCount").textContent = "0";
  $("latency").textContent = "–";
  $("fps").textContent = "–";
  setStatus("Inactivo", "idle");
}

async function loop() {
  while (running) {
    const t0 = performance.now();

    grab.width = SEND_WIDTH;
    grab.height = Math.round((SEND_WIDTH * video.videoHeight) / video.videoWidth);
    grab.getContext("2d").drawImage(video, 0, 0, grab.width, grab.height);

    try {
      const res = await fetch(`${API_URL}/api/detect`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: grab.toDataURL("image/jpeg", 0.7) }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!running) break;

      lastFaces = data.faces;
      lastScale = overlay.width / data.width;
      draw();

      const dt = performance.now() - t0;
      $("faceCount").textContent = data.faces.length;
      $("latency").textContent = `${Math.round(dt)} ms`;
      $("fps").textContent = (1000 / Math.max(dt, MIN_INTERVAL)).toFixed(1);
      showError("");
      setStatus("En vivo", "live");
    } catch (e) {
      if (!running) break;
      setStatus("Error de servidor", "error");
      showError("No hay conexión con el servidor de detección. Reintentando…");
      await sleep(1500);
    }

    await sleep(Math.max(0, MIN_INTERVAL - (performance.now() - t0)));
  }
}

function roundRect(c, x, y, w, h, r) {
  c.beginPath();
  c.roundRect ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h);
}

// flip=true: el canvas se ve espejado, así que el texto se dibuja invertido para leerse bien
function drawBoxes(c, scale, flip) {
  lastFaces.forEach((f, i) => {
    const x = f.x * scale, y = f.y * scale, w = f.w * scale, h = f.h * scale;
    const g = c.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, "#7c5cff");
    g.addColorStop(1, "#22d3ee");

    c.lineWidth = 3;
    c.strokeStyle = g;
    c.shadowColor = "rgba(34, 211, 238, 0.6)";
    c.shadowBlur = 12;
    roundRect(c, x, y, w, h, 14);
    c.stroke();
    c.shadowBlur = 0;

    const label = `Rostro ${i + 1}`;
    c.font = "600 16px Inter, sans-serif";
    const tw = c.measureText(label).width + 20;
    c.save();
    if (flip) {
      const cx = x + tw / 2;
      c.translate(cx, 0);
      c.scale(-1, 1);
      c.translate(-cx, 0);
    }
    c.fillStyle = g;
    roundRect(c, x, y - 30, tw, 26, 8);
    c.fill();
    c.fillStyle = "#fff";
    c.fillText(label, x + 10, y - 11);
    c.restore();
  });
}

function draw() {
  ctx.clearRect(0, 0, overlay.width, overlay.height);
  drawBoxes(ctx, lastScale, true); // el CSS espeja el canvas
}

function snapshot() {
  const c = document.createElement("canvas");
  c.width = video.videoWidth;
  c.height = video.videoHeight;
  const cx = c.getContext("2d");
  cx.save();
  cx.translate(c.width, 0);
  cx.scale(-1, 1);
  cx.drawImage(video, 0, 0);
  drawBoxes(cx, lastScale, true);
  cx.restore();
  const a = document.createElement("a");
  a.href = c.toDataURL("image/png");
  a.download = `facescan-${Date.now()}.png`;
  a.click();
}

toggleBtn.addEventListener("click", () => (running ? stop() : start()));
snapBtn.addEventListener("click", snapshot);
