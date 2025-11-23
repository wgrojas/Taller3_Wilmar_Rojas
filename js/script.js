/* ============================================================
 *                     ARRAY DE PRODUCTOS
 * ============================================================ */
const productos = [
  {
    id: 1,
    nombre: "Laptop Gamer Pro",
    precio: 1200,
    categoria: {
      nombre: "Tecnología",
      descripcion: "Dispositivos electrónicos y computadoras",
      formatos: [{ formato: "Caja", cantidad: 1 }, { formato: "Paquete", cantidad: 1 }],
    },
    proveedor: {
      nombre: "TechImport S.A.",
      entregas: [
        { fecha: "2020-01-15", cantidad: 25 },
        { fecha: "2020-01-08", cantidad: 30 },
        { fecha: "2020-01-02", cantidad: 20 },
        { fecha: "2021-12-28", cantidad: 35 },
        { fecha: "2021-12-20", cantidad: 15 },
      ],
      estado: "activo",
    },
    inventario: { disponible: 85, reservado: 10, total: 95 },
  },

  {
    id: 2,
    nombre: "Smartphone Ultra",
    precio: 800,
    categoria: {
      nombre: "Tecnología",
      descripcion: "Dispositivos electrónicos y computadoras",
      formatos: [{ formato: "Caja", cantidad: 1 }, { formato: "Blíster", cantidad: 1 }],
    },
    proveedor: {
      nombre: "MobileTech Ltda.",
      entregas: [
        { fecha: "2020-01-14", cantidad: 50 },
        { fecha: "2020-01-07", cantidad: 45 },
        { fecha: "2020-01-03", cantidad: 60 },
        { fecha: "2021-12-29", cantidad: 40 },
        { fecha: "2021-12-22", cantidad: 55 },
      ],
      estado: "inactivo",
    },
    inventario: { disponible: 210, reservado: 35, total: 245 },
  },

  {
    id: 3,
    nombre: "Tablet Android Pro",
    precio: 450,
    categoria: {
      nombre: "Tecnología",
      descripcion: "Dispositivos electrónicos y computadoras",
      formatos: [{ formato: "Caja", cantidad: 1 }, { formato: "Blíster", cantidad: 1 }],
    },
    proveedor: {
      nombre: "TechImport S.A.",
      entregas: [
        { fecha: "2020-01-16", cantidad: 40 },
        { fecha: "2020-01-09", cantidad: 35 },
        { fecha: "2021-01-04", cantidad: 45 },
        { fecha: "2021-12-30", cantidad: 30 },
        { fecha: "2021-12-23", cantidad: 25 },
      ],
      estado: "activo",
    },
    inventario: { disponible: 145, reservado: 20, total: 165 },
  },

  {
    id: 4,
    nombre: "Auriculares Bluetooth Premium",
    precio: 120,
    categoria: {
      nombre: "Tecnología",
      descripcion: "Dispositivos electrónicos y computadoras",
      formatos: [{ formato: "Caja", cantidad: 1 }, { formato: "Blíster", cantidad: 1 }],
    },
    proveedor: {
      nombre: "AudioTech Solutions",
      entregas: [
        { fecha: "2020-01-13", cantidad: 75 },
        { fecha: "2021-01-06", cantidad: 60 },
        { fecha: "2021-01-01", cantidad: 85 },
        { fecha: "2021-12-27", cantidad: 70 },
        { fecha: "2021-12-21", cantidad: 65 },
      ],
      estado: "inactivo",
    },
    inventario: { disponible: 285, reservado: 25, total: 310 },
  },

  {
    id: 5,
    nombre: "Smartwatch Fitness Pro",
    precio: 180,
    categoria: {
      nombre: "Tecnología",
      descripcion: "Dispositivos electrónicos y computadoras",
      formatos: [{ formato: "Caja", cantidad: 1 }, { formato: "Blíster", cantidad: 1 }],
    },
    proveedor: {
      nombre: "MobileTech Ltda.",
      entregas: [
        { fecha: "2020-01-17", cantidad: 60 },
        { fecha: "2021-01-10", cantidad: 55 },
        { fecha: "2021-01-05", cantidad: 65 },
        { fecha: "2022-12-31", cantidad: 50 },
        { fecha: "2022-12-24", cantidad: 45 },
      ],
      estado: "activo",
    },
    inventario: { disponible: 245, reservado: 30, total: 275 },
  }
];

/* ============================================================
 *                     PROGRAMACIÓN O.O.
 * ============================================================ */

class Categoria {
  #nombre; #descripcion; #formatos;
  constructor(nombre, descripcion, formatos) {
    this.#nombre = nombre;
    this.#descripcion = descripcion;
    this.#formatos = formatos;
  }
  get nombre() { return this.#nombre; }
  get descripcion() { return this.#descripcion; }
  get formatos() { return this.#formatos; }
}

class Proveedor {
  #nombre; #entregas; #estado;
  constructor(nombre, entregas, estado) {
    this.#nombre = nombre;
    this.#entregas = entregas;
    this.#estado = estado;
  }
  get nombre() { return this.#nombre; }
  get entregas() { return this.#entregas; }
  get estado() { return this.#estado; }
}

class Inventario {
  #disponible; #reservado; #total;
  constructor(disponible, reservado, total) {
    this.#disponible = disponible;
    this.#reservado = reservado;
    this.#total = total;
  }
  get disponible() { return this.#disponible; }
  get reservado() { return this.#reservado; }
  get total() { return this.#total; }
}

class Producto {
  #id; #nombre; #precio; #categoria; #proveedor; #inventario;
  constructor(id, nombre, precio, categoria, proveedor, inventario) {
    this.#id = id;
    this.#nombre = nombre;
    this.#precio = precio;
    this.#categoria = categoria;
    this.#proveedor = proveedor;
    this.#inventario = inventario;
  }
  get nombre() { return this.#nombre; }
  get precio() { return this.#precio; }
  get proveedor() { return this.#proveedor; }
  get inventario() { return this.#inventario; }
}

class ProductoRepository {
  #productos;

  constructor(data) {
    this.#productos = data.map(p => new Producto(
      p.id, p.nombre, p.precio,
      new Categoria(p.categoria.nombre, p.categoria.descripcion, p.categoria.formatos),
      new Proveedor(p.proveedor.nombre, p.proveedor.entregas, p.proveedor.estado),
      new Inventario(p.inventario.disponible, p.inventario.reservado, p.inventario.total)
    ));
  }

  get activos() {
    return this.#productos.filter(p => p.proveedor.estado === "activo");
  }

  get totalInventario() {
    return this.#productos.reduce((t, p) => t + p.inventario.total, 0);
  }

  entregasDesde(ano) {
    return this.#productos.flatMap(p =>
      p.proveedor.entregas
        .filter(e => new Date(e.fecha).getFullYear() >= ano)
        .map(e => ({ producto: p.nombre, ...e }))
    );
  }

  convertirPreciosCOP(tasa) {
    return this.#productos.map(p => ({
      nombre: p.nombre,
      precioUSD: p.precio,
      precioCOP: p.precio * tasa
    }));
  }
}

/* ============================================================
 *                     CONTROLADOR CON SWEETALERT
 * ============================================================ */

class AppController {
  constructor(repo) { this.repo = repo; }

  ejecutar(id) {

    switch (id) {

      case "btn_ej_1":
        let h1 = `<h3>Productos Activos</h3>`;
        this.repo.activos.forEach((p, i) => {
          h1 += `<b>${i+1}. ${p.nombre}</b><br>
                 Precio: $${p.precio}<br>
                 Stock: ${p.inventario.total}<br>
                 Proveedor: ${p.proveedor.nombre}<hr>`;
        });
        Swal.fire({ title:"Ejercicio 1", html:h1, width:700, icon:"info" });
        break;

      case "btn_ej_2":
        let total = this.repo.activos.reduce((t,p)=>t+p.precio,0);
        Swal.fire({ title:"Ejercicio 2", html:`<h3>Total:</h3><b>$${total}</b>`, icon:"success" });
        break;

      case "btn_ej_3":
        let entregas = this.repo.entregasDesde(2020);
        let h3 = `<h3>Total entregas: ${entregas.length}</h3>`;
        entregas.forEach((e,i)=>{
          h3 += `<b>Entrega #${i+1}</b><br>
                 Producto: ${e.producto}<br>
                 Fecha: ${e.fecha}<br>
                 Cantidad: ${e.cantidad}<hr>`;
        });
        Swal.fire({ title:"Ejercicio 3", html:h3, width:700, icon:"info" });
        break;

      case "btn_ej_4":
        const tasa = 4250;
        let conv = this.repo.convertirPreciosCOP(tasa);
        let h4 = `<h3>1 USD = ${tasa.toLocaleString()} COP</h3>`;
        conv.forEach(p=>{
          h4 += `<b>${p.nombre}</b><br>
                 ${p.precioUSD} USD → ${p.precioCOP.toLocaleString()} COP<hr>`;
        });
        Swal.fire({ title:"Ejercicio 4", html:h4, width:700, icon:"info" });
        break;

      case "btn_ej_5":
        Swal.fire({
          title: "Ejercicio 5",
          html: `<h3>Total Inventario</h3>
                 <b>${this.repo.totalInventario} unidades</b>`,
          icon: "success"
        });
        break;
    }
  }
}

const repo = new ProductoRepository(productos);
const app = new AppController(repo);

function genericFunction(id) {
  app.ejecutar(id);
}

