(() => {
  const cfg = document.getElementById("app-config").dataset;
  const URL_PREDICT = cfg.urlPredict;
  const URL_STATUS = cfg.urlStatus;
  const TRAIN_MIN = parseFloat(cfg.trainMin);
  const TRAIN_MAX = parseFloat(cfg.trainMax);

  const $ = (id) => document.getElementById(id);
  const form = $("predict-form");
  const input = $("metros");
  const fmt = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });

  function actualizarAviso() {
    const v = parseFloat(input.value);
    input.classList.remove("is-invalid");
    $("range-warning").classList.toggle("d-none", !(v > 0 && (v < TRAIN_MIN || v > TRAIN_MAX)));
  }
  input.addEventListener("input", actualizarAviso);

  $("opciones").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-m2]");
    if (!btn) return;
    input.value = btn.dataset.m2;
    actualizarAviso();
    form.requestSubmit();
  });

  function setLoading(on) {
    $("btn-calcular").disabled = on;
    $("spinner").classList.toggle("d-none", !on);
    $("btn-icon").classList.toggle("d-none", on);
    $("btn-text").textContent = on ? "Calculando..." : "Calcular precio";
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    $("resultado").classList.add("d-none");
    $("error").classList.add("d-none");

    const m2 = parseFloat(input.value);
    if (!(m2 > 0)) { input.classList.add("is-invalid"); return; }

    setLoading(true);
    try {
      const resp = await fetch(URL_PREDICT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ metros_cuadrados: m2 })
      });
      if (!resp.ok) {
        const err = await resp.json().catch(() => ({}));
        throw new Error(typeof err.detail === "string" ? err.detail : "Error al consultar la API.");
      }
      const data = await resp.json();
      $("precio").textContent = fmt.format(data.precio_estimado);
      $("detalle").textContent = `Para una vivienda de ${data.metros_cuadrados} m²`;
      $("resultado").classList.remove("d-none");
    } catch (err) {
      $("error-text").textContent = err.message.includes("Failed to fetch")
        ? "No se pudo conectar con la API. ¿Está corriendo el servidor?"
        : err.message;
      $("error").classList.remove("d-none");
    } finally {
      setLoading(false);
    }
  });

  fetch(URL_STATUS).then((r) => {
    if (!r.ok) throw 0;
    $("api-status").className = "badge rounded-pill text-bg-success";
    $("api-status").innerHTML = '<i class="bi bi-check-circle-fill me-1"></i>API activa';
  }).catch(() => {
    $("api-status").className = "badge rounded-pill text-bg-danger";
    $("api-status").innerHTML = '<i class="bi bi-x-circle-fill me-1"></i>API sin conexión';
  });
})();