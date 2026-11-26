// ============================================================
// SIMULADOR DE CARRITO DE COMPRAS
// ============================================================

// ---------- 1. DATOS INICIALES ----------
const primerCliente = confirm("¿Es tu primera vez en nuestra tienda?");
const cantidadProductos = parseInt(prompt("¿Cuántos productos deseas comprar?"));
const montoMinimo = 50000; // desde este subtotal se suma un 5% extra de descuento
let subTotal = 0;          // acumulador: va a ir creciendo dentro del bucle

// ---------- 2. FUNCIÓN: pedir precio ----------
function pedirPrecio(nombreProducto) {
    let precio = parseFloat(prompt(`Ingrese el precio de ${nombreProducto}:`));

    while (isNaN(precio) || precio <= 0) {
        alert("El precio debe ser un número mayor a 0. Intente de nuevo.");
        precio = parseFloat(prompt(`Ingrese el precio de ${nombreProducto}:`));
    }

    return precio;
}



    // ---------- 3. CARGA DE PRODUCTOS ----------
for (let i = 1; i <= cantidadProductos; i++) {
    const nombreProducto = prompt(`Ingrese el nombre del producto ${i}:`);
    const precioProducto = pedirPrecio(nombreProducto);   // <- invocación: nombreProducto es el argumento

    subTotal += precioProducto;
    console.log(`Producto ${i}: ${nombreProducto} - $${precioProducto.toFixed(2)}`);
}

// ---------- 4. DESCUENTOS (después del bucle, ya conocemos el subtotal) ----------
function calcularPorcentajeDescuento(subTotal, esPrimerCliente, montoMinimo) {
    let porcentaje = 0;

    if (esPrimerCliente) {
        porcentaje += 0.10; // 10% de descuento por ser primer cliente
    }
    if (subTotal > montoMinimo) {
        porcentaje += 0.05; // 5% de descuento por compra mayor a montoMinimo
    }

    return porcentaje;
}
// ---------- 5. CÁLCULOS ----------
const porcentajeDescuento = calcularPorcentajeDescuento(subTotal, primerCliente, montoMinimo);
const calcularMontoDescuento = (subTotal, porcentaje) => subTotal * porcentaje;
const montoDescuento = calcularMontoDescuento(subTotal, porcentajeDescuento);
const total = subTotal - montoDescuento;
// ---------- 6. MENSAJE: explica qué descuento se aplicó (if / else if / else) ----------
let detalleDescuento;

if (primerCliente && subTotal > montoMinimo) {
    detalleDescuento = "Descuento por primera compra (10%) + compra mayor a $" + montoMinimo + " (5%)";
} else if (primerCliente) {
    detalleDescuento = "Descuento por primera compra (10%)";
} else if (subTotal > montoMinimo) {
    detalleDescuento = "Descuento por compra mayor a $" + montoMinimo + " (5%)";
} else {
    detalleDescuento = "Sin descuento aplicado";
}

// ---------- 7. RESUMEN FINAL ----------
function mostrarResumen(cantidad, subTotal, detalle, montoDescuento, total) {
    const resumen = `RESUMEN DE TU COMPRA
Productos: ${cantidad}
Subtotal: $${subTotal.toFixed(2)}
${detalle}
Descuento: -$${montoDescuento.toFixed(2)}
Total a pagar: $${total.toFixed(2)}`;

    console.log(resumen);
    alert(resumen);
}
mostrarResumen(cantidadProductos, subTotal, detalleDescuento, montoDescuento, total);