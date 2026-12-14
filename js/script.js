const checkboxes = document.querySelectorAll(".chk-servicio");
const spanSubtotal = document.getElementById("cot-subtotal");
const spanDescuento = document.getElementById("cot-descuento");
const spanTotal = document.getElementById("cot-total");
const btnGuardarPaquete = document.getElementById("btn-guardar-paquete");
const btnLimpiarCotizador = document.getElementById("btn-limpiar-cotizador");
const msgCotizador = document.getElementById("msg-cotizador");


function calcularCotizacion() {
 let subtotal = 0;
 const elegidos = [];


 checkboxes.forEach((chk) => {
   if (chk.checked) {
     subtotal += Number(chk.dataset.precio);
     elegidos.push(chk.dataset.nombre);
   }
 });


 // 10% de descuento si supera $250
 const descuento = subtotal > 250 ? subtotal * 0.10 : 0;
 const total = subtotal - descuento;


 if (spanSubtotal) spanSubtotal.textContent = subtotal.toFixed(2);
 if (spanDescuento) spanDescuento.textContent = descuento.toFixed(2);
 if (spanTotal) spanTotal.textContent = total.toFixed(2);


 return { elegidos, total };
}


if (checkboxes.length > 0) {
 checkboxes.forEach((chk) => chk.addEventListener("change", calcularCotizacion));


 if (btnGuardarPaquete) {
   btnGuardarPaquete.addEventListener("click", () => {
     const { elegidos, total } = calcularCotizacion();
     if (elegidos.length === 0) {
       msgCotizador.textContent = "Selecciona al menos un servicio antes de continuar.";
       return;
     }
     // Guardamos en localStorage para precargar agendar.html
     localStorage.setItem("barberia_paquete", JSON.stringify({
       descripcion: elegidos.join(" + "),
       total: total.toFixed(2)
     }));
     window.location.href = "agendar.html";
   });
 }


 if (btnLimpiarCotizador) {
   btnLimpiarCotizador.addEventListener("click", () => {
     checkboxes.forEach((chk) => (chk.checked = false));
     localStorage.removeItem("barberia_paquete");
     msgCotizador.textContent = "";
     calcularCotizacion();
   });
 }
}
