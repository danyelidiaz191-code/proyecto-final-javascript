# proyecto-final-javascript
Sistema de pedidos
Integrantes del equipo:

* Danyeli Daniela Diaz Ruiz
* Laura Sofia Grajales Madrid 
* Cheelsea Faria Moreno


 CARGA DE LA PÁGINA
   ├─ se crean catalogo y pedido = []
   ├─ se conectan los elementos del HTML
   ├─ se registran los eventos
   └─ dibujar()  →  pantalla en ceros

EL USUARIO INTERACTÚA
   ├─ elige producto ──► change ──► mostrarPrecio()
   ├─ escribe cantidad ─► input ───► mostrarPrecio()
   ├─ clic en Agregar ─► click ───► agregar() ──► dibujar()
   └─ clic en Nuevo ───► click ───► nuevoPedido() ──► dibujar()


1. *Carga de la página:* se crea el catálogo y el arreglo pedido (vacío), se conectan los elementos del HTML, se registran los eventos con addEventListener y se llama a dibujar() para mostrar todo en $0.
2. *Elegir producto y cantidad:* al cambiar el producto (change) o escribir la cantidad (input), mostrarPrecio() muestra el precio y el subtotal de la línea. Es solo una vista previa; todavía no se guarda nada.
3. *Agregar al pedido:* agregar() valida que haya un producto y que la cantidad sea un entero mayor que cero. Si algo falla, muestra un mensaje y se detiene. Si todo está bien, guarda la línea en pedido, limpia el formulario y llama a dibujar().
4. *Dibujar la pantalla:* dibujar() recorre pedido, arma las filas de la tabla, suma unidades y subtotal, aplica el descuento y muestra el total (subtotal - descuento).
5. *Nuevo pedido:* nuevoPedido() vacía el arreglo, limpia el formulario y vuelve a dibujar todo en ceros.

*Idea clave del diseño:* modificar los datos y luego llamar a dibujar() para mostrarlos. Los datos viven en el arreglo pedido y lo que se ve en pantalla lo genera dibujar() a partir de ellos. 
