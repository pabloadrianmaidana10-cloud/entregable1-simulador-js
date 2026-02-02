// ===============================
// ENTREGABLE 1 - SIMULADOR JS
// Tema: Catálogo de Zapatillas + Carrito
// Interacción: prompt / confirm / alert
// Salida principal: consola
// ===============================

// ---------- Datos base ----------
const CATALOGO = [
  { id: 1, nombre: "Nike Air Force 1", precio: 120000 },
  { id: 2, nombre: "Nike Air Max", precio: 150000 },
  { id: 3, nombre: "Air Jordan 1", precio: 180000 },
  { id: 4, nombre: "New Balance 9060", precio: 170000 },
  { id: 5, nombre: "Nike SB Dunk", precio: 165000 }
];

// ✅ Talles con stock / sin stock
const TALLES_DISPONIBLES = [
  { talle: 38, stock: true },
  { talle: 39, stock: false },
  { talle: 40, stock: true },
  { talle: 41, stock: true },
  { talle: 42, stock: false },
  { talle: 43, stock: true },
  { talle: 44, stock: true }
];

let carrito = [];

// ---------- Mostrar catálogo ----------
function mostrarCatalogoEnConsola() {
  console.clear();
  console.log("=== CATÁLOGO DISPONIBLE ===");
  for (let i = 0; i < CATALOGO.length; i++) {
    const p = CATALOGO[i];
    console.log(`#${p.id} - ${p.nombre} | $${p.precio}`);
  }
  console.log("===========================");
}

// ---------- Pedir ID producto ----------
function pedirIdProducto() {
  let texto = "Elegí un producto por ID:\n\n";
  for (let i = 0; i < CATALOGO.length; i++) {
    texto += `${CATALOGO[i].id}) ${CATALOGO[i].nombre} - $${CATALOGO[i].precio}\n`;
  }
  texto += "\n(Escribí 0 para cancelar)";

  const ingreso = prompt(texto);
  if (ingreso === null) return null;

  const id = Number(ingreso);
  if (Number.isNaN(id)) return "NaN";
  return id;
}

// ---------- Buscar producto ----------
function buscarProductoPorId(id) {
  for (let i = 0; i < CATALOGO.length; i++) {
    if (CATALOGO[i].id === id) return CATALOGO[i];
  }
  return null;
}

// ---------- Pedir talle con control de stock ----------
function pedirTalle() {
  let texto = "Elegí un talle:\n\n";

  for (let i = 0; i < TALLES_DISPONIBLES.length; i++) {
    const t = TALLES_DISPONIBLES[i];
    texto += `${t.talle} ${t.stock ? "" : "(SIN STOCK)"}\n`;
  }

  texto += "\n(Escribí 0 para cancelar)";

  while (true) {
    const ingreso = prompt(texto);

    if (ingreso === null) return null;

    const talleIngresado = Number(ingreso);

    if (Number.isNaN(talleIngresado)) {
      alert("⚠️ Ingresá un número de talle válido.");
      continue;
    }

    if (talleIngresado === 0) return 0;

    const talleEncontrado = TALLES_DISPONIBLES.find(
      t => t.talle === talleIngresado
    );

    if (!talleEncontrado) {
      alert("❌ Ese talle no existe.");
      continue;
    }

    if (!talleEncontrado.stock) {
      alert("❌ No hay stock para ese talle. Elegí otro.");
      continue;
    }

    return talleIngresado;
  }
}

// ---------- Agregar al carrito ----------
function agregarAlCarrito(producto, talle) {
  carrito.push({
    nombre: producto.nombre,
    precio: producto.precio,
    talle: talle
  });

  console.log(
    `✅ Agregado: ${producto.nombre} | Talle ${talle} | $${producto.precio}`
  );
}

// ---------- Total ----------
function calcularTotal() {
  let total = 0;
  for (let i = 0; i < carrito.length; i++) {
    total += carrito[i].precio;
  }
  return total;
}

// ---------- Mostrar carrito ----------
function mostrarCarritoEnConsola() {
  console.log("=== CARRITO ===");

  if (carrito.length === 0) {
    console.log("Carrito vacío.");
    return;
  }

  for (let i = 0; i < carrito.length; i++) {
    console.log(
      `- ${carrito[i].nombre} | Talle ${carrito[i].talle} | $${carrito[i].precio}`
    );
  }

  console.log(`TOTAL: $${calcularTotal()}`);
  console.log("================");
}

// ---------- Descuento ----------
function aplicarDescuentoSiCorresponde(total) {
  const descuento = confirm("¿Aplicar descuento del 10%?");
  if (descuento) {
    return total * 0.9;
  }
  return total;
}

// ---------- Simulador ----------
function ejecutarSimulador() {
  alert(
    "Bienvenido/a al simulador.\n\n" +
    "Vas a elegir productos y talles.\n" +
    "Algunos talles pueden no tener stock.\n\n" +
    "Abrí la consola (F12)."
  );

  let seguir = true;

  while (seguir) {
    mostrarCatalogoEnConsola();
    mostrarCarritoEnConsola();

    const opcion = prompt(
      "MENÚ\n\n" +
      "1) Agregar producto\n" +
      "2) Ver carrito\n" +
      "3) Finalizar compra\n" +
      "0) Salir"
    );

    switch (opcion) {
      case "1": {
        const id = pedirIdProducto();
        if (!id || id === "NaN") break;

        const producto = buscarProductoPorId(id);
        if (!producto) {
          alert("Producto inexistente.");
          break;
        }

        const talle = pedirTalle();
        if (!talle) break;

        agregarAlCarrito(producto, talle);
        alert(
          `Producto agregado:\n\n${producto.nombre}\nTalle: ${talle}\nPrecio: $${producto.precio}`
        );
        break;
      }

      case "2":
        alert("Revisá la consola para ver el carrito.");
        break;

      case "3": {
        if (carrito.length === 0) {
          alert("Carrito vacío.");
          break;
        }

        const total = calcularTotal();
        const totalFinal = aplicarDescuentoSiCorresponde(total);

        alert(
          `Compra finalizada.\n\nItems: ${carrito.length}\nTotal: $${totalFinal}`
        );
        seguir = false;
        break;
      }

      case "0":
        seguir = false;
        break;

      default:
        alert("Opción inválida.");
    }
  }

  console.log("Simulador finalizado.");
}

// ---------- Ejecutar ----------
ejecutarSimulador();
