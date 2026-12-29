const cart = JSON.parse(localStorage.getItem("golden_cart_v3") || "{}");
const selSize = {};
const $ = id => document.getElementById(id);
const precio = p => p ? "RD$" + Number(p).toLocaleString("es-DO") : "Precio a consultar";
const norm = t => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const params = new URLSearchParams(window.location.search);
let cat = params.get("cat") || document.body.dataset.cat || "Todos";

function guardarCart() {
  localStorage.setItem("golden_cart_v3", JSON.stringify(cart));
}

function getTamanos(prod) {
  if (prod.precios && typeof prod.precios === "object") {
    return Object.keys(prod.precios);
  }
  return [""];
}

function getPrecio(prod, tam) {
  if (prod.precios && typeof prod.precios[tam] !== "undefined") {
    return prod.precios[tam];
  }
  return prod.p || 0;
}

function elegirTam(i, tam) {
  selSize[i] = tam;
  pintar();
}

function irAlCatalogo() {
  const el = $("catalogo");
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

function buscarProducto() {
  cat = "Todos";
  pintar();
}

function pintar() {
  const grid = $("grid");
  const fil = $("fil");
  if (!grid || !fil) return;

  if (typeof P === "undefined" || !Array.isArray(P)) {
    grid.innerHTML = "Error: no se pudo cargar productos.js.";
    return;
  }

  const titulo = $("titulo-cat");
  if (titulo) {
    titulo.textContent = cat === "Todos" ? "Catálogo completo" : cat;
  }

  const categorias = ["Todos", ...new Set(P.map(x => x.c))];
  fil.innerHTML = categorias
    .map(c => `<button type="button" aria-pressed="${c === cat}" onclick="ir('${c.replace(/'/g, "\\'")}')">${c}</button>`)
    .join("");

  const q = norm($("q") ? $("q").value : "");
  let vistos = 0;
  const html = P.map((x, i) => {
    if ((cat !== "Todos" && x.c !== cat) || !norm(x.n).includes(q)) return "";
    if (!q && ++vistos > (Number(document.body.dataset.limite) || Infinity)) return "";

    const tamanos = getTamanos(x);
    if (!selSize[i] || !tamanos.includes(selSize[i])) {
      selSize[i] = tamanos[0];
    }
    const tamActual = selSize[i];
    const pActual = getPrecio(x, tamActual);
    const fotoGuardada = x.f;

    const botonesTam = tamanos.map(t =>
      `<button type="button" aria-pressed="${t === tamActual}" onclick="elegirTam(${i}, '${t}')">${t}</button>`
    ).join("");

    return `<article class="p">
      <div class="foto" style="--f:url('${fotoGuardada}')">
        <img id="img-${i}" src="${fotoGuardada}" alt="${x.n}" loading="lazy" onerror="this.style.display='none'">
        </div>
      <div class="t">
        <h3>${x.n}</h3>
        ${tamActual ? `<div class="tamanos" role="group" aria-label="Tamaño de ${x.n}">${botonesTam}</div>` : ""}
        <span>${precio(pActual)}</span>
        <button type="button" onclick="agregarSeleccion(${i})">Agregar al pedido</button>
      </div>
    </article>`;
  }).join("");

  grid.innerHTML = html || "No encontramos ese producto. Prueba con otro nombre.";
}

function ir(c) {
  cat = c;
  if ($("q")) $("q").value = "";
  pintar();
  irAlCatalogo();
}

function agregarSeleccion(i) {
  const prod = P[i];
  if (!prod) return;
  const tam = selSize[i] || getTamanos(prod)[0];
  sumar(i, tam, 1);
}

function sumar(i, tam, q) {
  if (typeof P === "undefined" || !P[i]) return;
  const key = `${i}|${tam}`;
  cart[key] = (cart[key] || 0) + q;
  if (cart[key] <= 0) delete cart[key];
  guardarCart();
  renderCart();
}

function renderCart() {
  if (typeof P === "undefined" || !Array.isArray(P)) return;
  const keys = Object.keys(cart).filter(k => P[k.split("|")[0]]);

  if ($("n")) $("n").textContent = keys.reduce((s, k) => s + cart[k], 0);
  if ($("aviso")) $("aviso").textContent = "";
  if ($("total")) $("total").textContent = "RD$" + totalPedido().toLocaleString("es-DO");
  if ($("lista")) {
    $("lista").innerHTML = keys.length
      ? keys.map(k => {
          const [idx, tam] = k.split("|");
          const prod = P[idx];
          const p = getPrecio(prod, tam);
          return `<div class="it">
            <span>${prod.n} ${tam ? "— <strong>" + tam + "</strong>" : ""} (${precio(p)})</span>
            <span>
              <button type="button" aria-label="Quitar uno" onclick="sumar(${idx}, '${tam}', -1)">−</button>
              ${cart[k]}
              <button type="button" aria-label="Agregar uno" onclick="sumar(${idx}, '${tam}', 1)">+</button>
            </span>
          </div>`;
        }).join("")
      : "Tu pedido está vacío. Agrega productos del catálogo.";
  }
}

function combo() {
  if (typeof COMBO === "undefined" || !Array.isArray(COMBO)) return;
  COMBO.map(n => P.findIndex(x => x.n === n))
    .filter(i => i >= 0)
    .forEach(i => sumar(i, getTamanos(P[i])[0], 1));
  abrirCarrito();
}

function abrir(texto) {
  if (typeof WHATSAPP === "undefined" || !WHATSAPP) {
    alert('Falta poner el número de WhatsApp en productos.js (ejemplo: "18095551234").');
    return;
  }
  window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(texto), "_blank");
}

function totalPedido() {
  return Object.keys(cart).reduce((s, k) => {
    const [i, tam] = k.split("|");
    return P[i] ? s + getPrecio(P[i], tam) * cart[k] : s;
  }, 0);
}

function enviar() {
  const keys = Object.keys(cart).filter(k => P[k.split("|")[0]]);
  const v = id => $(id).value.trim();
  const envio = $("c-envio").checked;
  const falla = m => { $("aviso").textContent = m; };
  if (!keys.length) return falla("Agrega al menos un producto.");
  if (!v("nombre")) return falla("Escribe tu nombre.");
  if (v("cedula").replace(/\D/g, "").length !== 11) return falla("La cédula debe tener 11 números.");
  if (v("tel").replace(/\D/g, "").length < 10) return falla("Escribe un teléfono de 10 números.");
  if (envio && !v("dir")) return falla("Escribe la dirección de envío.");
  if (envio && totalPedido() < 1500) return falla("El envío es para pedidos desde RD$1,500.");
  falla("");
  const lineas = keys.map(k => {
    const [i, tam] = k.split("|");
    return `- ${cart[k]} x ${P[i].n}${tam ? " (" + tam + ")" : ""}: ${precio(getPrecio(P[i], tam) * cart[k])}`;
  }).join("\n");
  abrir("Hola, quiero hacer este pedido:\n" + lineas +
    "\nTotal: " + precio(totalPedido()) +
    "\n\nNombre: " + v("nombre") + "\nCédula: " + v("cedula") + "\nTeléfono: " + v("tel") +
    (envio ? "\nEntrega: envío por " + v("via") + "\nDirección: " + v("dir") +
      (v("ref") ? "\nReferencia: " + v("ref") : "") +
      (v("mapa") ? "\nUbicación: " + v("mapa") : "")
           : "\nEntrega: paso a recoger"));
}

function abrirCarrito() {
  $("carrito").classList.add("abierto");
}

function crearCarrito() {
  const viejo = $("carrito");
  if (viejo) viejo.remove();
  document.body.insertAdjacentHTML("beforeend", `
  <aside id="carrito" aria-label="Carrito">
    <div class="c-cab"><h2>Mi carrito</h2><button type="button" id="c-cerrar">Cerrar</button></div>
    <div id="lista"></div>
    <p class="c-total">Total: <strong id="total"></strong></p>
    <h3>Tus datos</h3>
    <input id="nombre" placeholder="Nombre completo" aria-label="Nombre completo" autocomplete="name">
    <input id="cedula" placeholder="Cédula (000-0000000-0)" aria-label="Cédula" inputmode="numeric">
    <input id="tel" type="tel" placeholder="Número de teléfono" aria-label="Número de teléfono" autocomplete="tel">
    <label><input type="radio" name="entrega" checked> Paso a recoger</label>
    <label><input type="radio" name="entrega" id="c-envio"> Quiero envío</label>
    <div id="c-datos" hidden>
      <label for="via">¿Por dónde desea recibirlo?</label>
      <select id="via">${(typeof ENVIOS !== "undefined" ? ENVIOS : ["Mensajero a domicilio"]).map(x => `<option>${x}</option>`).join("")}</select>
      <input id="dir" placeholder="Provincia, sector, calle y número" aria-label="Dirección de envío">
      <input id="ref" placeholder="Punto de referencia o sucursal" aria-label="Punto de referencia o sucursal">
      <button type="button" id="c-gps">Usar mi ubicación actual</button>
      <input id="mapa" placeholder="Enlace de Google Maps (opcional)" aria-label="Enlace de Google Maps">
    </div>
    <button type="button" onclick="enviar()">Hacer pedido por WhatsApp</button>
    <p id="aviso" role="alert"></p>
    <small>Tus datos se usan solo para este pedido.</small>
  </aside>`);
  $("c-cerrar").onclick = () => $("carrito").classList.remove("abierto");
  $("carrito").addEventListener("change", () => { $("c-datos").hidden = !$("c-envio").checked; });
  $("c-gps").onclick = () => {
    const falla = () => { $("aviso").textContent = "No se pudo obtener tu ubicación. Pega el enlace de Google Maps."; };
    if (!navigator.geolocation) return falla();
    navigator.geolocation.getCurrentPosition(p => {
      $("mapa").value = "https://maps.google.com/?q=" + p.coords.latitude + "," + p.coords.longitude;
      $("aviso").textContent = "Ubicación agregada.";
    }, falla);
  };
  document.querySelectorAll('a[href="#carrito"]').forEach(a => {
    a.onclick = e => { e.preventDefault(); abrirCarrito(); };
  });
}
crearCarrito();

if (typeof COMBO !== "undefined" && Array.isArray(COMBO) && $("combo-texto")) {
  $("combo-texto").textContent = COMBO.join(", ") + ".";
}
pintar();
renderCart();