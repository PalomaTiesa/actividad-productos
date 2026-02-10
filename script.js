
let productos = {
    Electronica: [
        { nombre: "Laptop", precio: 15000, stock: 5 },
        { nombre: "Mouse", precio: 300, stock: 20 },
        { nombre: "Teclado", precio: 800, stock: 10 }
    ],
    Ropa: [
        { nombre: "Playera", precio: 250, stock: 30 },
        { nombre: "Pantalón", precio: 600, stock: 15 },
        { nombre: "Sudadera", precio: 900, stock: 8 }
    ],
    Alimentos: [
        { nombre: "Pan", precio: 40, stock: 50 },
        { nombre: "Leche", precio: 25, stock: 40 },
        { nombre: "Huevos", precio: 60, stock: 35 }
    ]
};



function mostrarEnConsola() {
    for (let categoria in productos) {
        console.log("Categoría:", categoria);

        for (let producto of productos[categoria]) {
            console.log(" -", producto.nombre, "| Precio:", producto.precio, "| Stock:", producto.stock);
        }
    }
}

mostrarEnConsola();

const selectCategorias = document.getElementById("categorias");
const listaProductos = document.getElementById("listaProductos");

function cargarCategorias() {
    selectCategorias.innerHTML = '<option value="">-- Seleccionar --</option>';

    for (let categoria in productos) {
        const option = document.createElement("option");
        option.value = categoria;
        option.textContent = categoria;
        selectCategorias.appendChild(option);
    }
}

cargarCategorias();


selectCategorias.addEventListener("change", function () {
    const categoriaSeleccionada = this.value;
    listaProductos.innerHTML = "";

    if (!categoriaSeleccionada) return;

    for (let producto of productos[categoriaSeleccionada]) {
        const li = document.createElement("li");
        li.textContent = `Nombre: ${producto.nombre} | Precio: $${producto.precio} | Stock: ${producto.stock}`;
        listaProductos.appendChild(li);
    }
});



document.getElementById("exportarBtn").addEventListener("click", function () {
    const datosJSON = JSON.stringify(productos, null, 4);

    const blob = new Blob([datosJSON], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "productos.json";
    a.click();

    URL.revokeObjectURL(url);
});



document.getElementById("importarInput").addEventListener("change", function (event) {
    const archivo = event.target.files[0];
    if (!archivo) return;

    const reader = new FileReader();

    reader.onload = function (e) {
        try {
            productos = JSON.parse(e.target.result);
            cargarCategorias();
            listaProductos.innerHTML = "";
            console.log("Archivo importado correctamente");
        } catch (error) {
            alert("Error al cargar el archivo JSON");
        }
    };

    reader.readAsText(archivo);
});
