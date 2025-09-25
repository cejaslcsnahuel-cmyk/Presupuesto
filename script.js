let maxProductos = 5;

document.getElementById("agregar").addEventListener("click", agregarProducto);
document.getElementById("calcular").addEventListener("click", calcular);

function agregarProducto() {
  let productosDiv = document.getElementById("productos");
  let totalProductos = productosDiv.querySelectorAll(".producto").length;
  if (totalProductos >= maxProductos) {
    alert("Máximo 5 productos.");
    return;
  }

  let nuevo = document.createElement("div");
  nuevo.classList.add("producto");
  nuevo.innerHTML = `
    <select class="productoSelect">
      <option value="">Seleccione producto</option>
      <option value="Notebook">Notebook</option>
      <option value="Servidor">Servidor</option>
      <option value="Router">Router</option>
      <option value="Switch">Switch</option>
      <option value="Impresora">Impresora</option>
    </select>
    <input type="number" placeholder="Cantidad" class="cantidad" min="1">
    <input type="number" placeholder="Precio Unitario" class="precio" min="0">
  `;
  productosDiv.appendChild(nuevo);
}

function calcular() {
  let cliente = document.getElementById("cliente").value;
  let productos = document.querySelectorAll(".producto");
  let subtotal = 0;

  productos.forEach(p => {
    let cant = parseFloat(p.querySelector(".cantidad").value) || 0;
    let precio = parseFloat(p.querySelector(".precio").value) || 0;
    subtotal += cant * precio;
  });

  let iva = subtotal * 0.21;
  let total = subtotal + iva;

  // Ahora 12 (sin interés)
  let cuota12 = (total / 12).toFixed(2);
  // Ahora 18 (con 75% interés)
  let total18 = total * 1.75;
  let cuota18 = (total18 / 18).toFixed(2);

  document.getElementById("resultado").innerHTML = `
    <h2>Presupuesto</h2>
    <p><b>Cliente:</b> ${cliente}</p>
    <p>Subtotal: $${subtotal.toFixed(2)}</p>
    <p>IVA (21%): $${iva.toFixed(2)}</p>
    <p><b>Total: $${total.toFixed(2)}</b></p>
    <p><b>Ahora 12:</b> 12 cuotas de $${cuota12}</p>
    <p><b>Ahora 18:</b> 18 cuotas de $${cuota18} (Total con interés: $${total18.toFixed(2)})</p>
  `;
}
