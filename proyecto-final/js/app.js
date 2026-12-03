// DATOS
const catalogo = {
  P001: { nombre: "Hamburguesa", precio: 15000 },
  P002: { nombre: "Perro caliente", precio: 12000 },
  P003: { nombre: "Sándwich", precio: 10000 },
  P004: { nombre: "Papas fritas", precio: 7000 },
  P005: { nombre: "Bebida", precio: 5000 }
};
let pedido = [];


const selectProducto = document.getElementById("producto");
const inputPrecio = document.getElementById("precio");
const inputCantidad = document.getElementById("cantidad");
const textoSubtotalRegistro = document.getElementById("subtotalRegistro");
const textoMensaje = document.getElementById("mensaje");
const cuerpoTabla = document.getElementById("detalle");


function formatear(valor) {
  return "$" + valor.toLocaleString("es-CO");
} 

function mostrarPrecio() {
  const p = catalogo[selectProducto.value];
  const cant = Number(inputCantidad.value);
  inputPrecio.value = "$0";
  textoSubtotalRegistro.textContent = "Subtotal: $0";
  if (p) {
    inputPrecio.value = formatear(p.precio);
    if (Number.isInteger(cant) && cant > 0) {
      textoSubtotalRegistro.textContent = "Subtotal: " + formatear(p.precio * cant);
    }
  }
}

function agregar() {
  const p = catalogo[selectProducto.value];
  const cant = Number(inputCantidad.value);
  if (!p) {
    textoMensaje.textContent = "Debes seleccionar un producto.";
    return;
  }
  if (!Number.isInteger(cant) || cant <= 0) {
    textoMensaje.textContent = "La cantidad debe ser un número entero mayor que cero.";
    return;
  }
  textoMensaje.textContent = "";
  pedido.push({ nombre: p.nombre, precio: p.precio, cantidad: cant, subtotal: p.precio * cant });
  selectProducto.value = "";
  inputCantidad.value = "";
  mostrarPrecio();
  dibujar();
}

function dibujar() {
  let filas = "";
  let unidades = 0;
  let subtotal = 0;
  for (let i = 0; i < pedido.length; i++) {
    filas += `<tr><td>${pedido[i].nombre}</td><td>${formatear(pedido[i].precio)}</td><td>${pedido[i].cantidad}</td><td>${formatear(pedido[i].subtotal)}</td></tr>`;
    unidades += pedido[i].cantidad;
    subtotal += pedido[i].subtotal;
  }
  cuerpoTabla.innerHTML = filas;

  let porcentaje = 0;
  if (subtotal >= 100000) {
    porcentaje = 10;
  } else if (subtotal >= 50000) {
    porcentaje = 5;
  }
  const descuento = subtotal * porcentaje / 100;

  document.getElementById("totalUnidades").textContent = unidades;
  document.getElementById("subtotal").textContent = formatear(subtotal);
  document.getElementById("porcentaje").textContent = porcentaje;
  document.getElementById("valorDescuento").textContent = formatear(descuento);
  document.getElementById("total").textContent = formatear(subtotal - descuento);
}

function nuevoPedido() {
  pedido = [];
  selectProducto.value = "";
  inputCantidad.value = "";
  textoMensaje.textContent = "";
  mostrarPrecio();
  dibujar();
}

// EVENTOS
selectProducto.addEventListener("change", mostrarPrecio);
inputCantidad.addEventListener("input", mostrarPrecio);
document.getElementById("agregar").addEventListener("click", agregar);
document.getElementById("nuevo").addEventListener("click", nuevoPedido);

dibujar();