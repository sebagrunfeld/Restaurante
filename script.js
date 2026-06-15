// Datos de los productos
const productos = [
    { categoria: "entradas", nombre: "Empanadas (3 unidades)", precio: 30000, imagen: "empanadas.jpg" },
    { categoria: "entradas", nombre: "Sopa paraguaya", precio: 25000, imagen: "sopa.jpg" },
    { categoria: "platos", nombre: "Ravioles a la bolognesa", precio: 45900, imagen: "ravioles.jpg" },
    { categoria: "platos", nombre: "Fugazza", precio: 35000, imagen: "fugazza.jpg" },
    { categoria: "platos", nombre: "Pascualina", precio: 65000, imagen: "pascualina.jpg" },
    { categoria: "platos", nombre: "Milanesa con papas fritas", precio: 50000, imagen: "milanesa.jpg" },
    { categoria: "postres", nombre: "Helado de vainilla", precio: 18000, imagen: "helado.jpg" },
    { categoria: "bebidas", nombre: "Coca Cola", precio: 10000, imagen: "coca.jpg" },
    { categoria: "bebidas", nombre: "Jugo de Naranja", precio: 12000, imagen: "jugo.jpg" },
];

// Validar usuario y contraseña en la pantalla de inicio
document.getElementById("login-form")?.addEventListener("submit", (event) => {
    event.preventDefault(); // Prevenir el envío del formulario

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    const validUser = "admin";
    const validPassword = "Americana1";

    if (username === validUser && password === validPassword) {
        alert("Bienvenido, Admin!");
        window.location.href = "menu.html"; // Redirige al menú principal
    } else {
        alert("Usuario o contraseña incorrectos.");
    }
});

// Entrar como invitado
const entrarComoInvitado = () => {
    alert("Entrando como invitado...");
    window.location.href = "menu.html"; // Redirige al menú principal
};

// Inicializar carrito si no existe
if (!localStorage.getItem("carrito")) {
    localStorage.setItem("carrito", JSON.stringify([]));
}

// Función para mostrar productos según la categoría
const mostrarCategoria = (categoria) => {
    const menuContainer = document.getElementById("menu-container");
    menuContainer.innerHTML = ""; // Limpiar el contenedor

    // Actualizar clases de las categorías
    const categorias = document.querySelectorAll(".menu-header ul li");
    categorias.forEach((item) => {
        if (item.textContent === categoria) {
            item.classList.add("active");
        } else {
            item.classList.remove("active");
        }
    });

    // Filtrar y renderizar productos de la categoría seleccionada
    productos
        .filter((producto) => producto.categoria === categoria)
        .forEach((producto) => {
            const item = document.createElement("div");
            item.classList.add("menu-item");
            item.innerHTML = `
                <img src="assets/${producto.imagen}" alt="${producto.nombre}">
                <h3>${producto.nombre}</h3>
                <p>${producto.precio.toLocaleString()} Gs.</p>
                <button onclick="agregarProducto('${producto.nombre}', ${producto.precio})">Add</button>
            `;
            menuContainer.appendChild(item);
        });
};

// Función para agregar productos al carrito
const agregarProducto = (nombre, precio) => {
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    const productoExistente = carrito.find((item) => item.nombre === nombre);

    if (productoExistente) {
        productoExistente.cantidad += 1;
    } else {
        carrito.push({ nombre, precio, cantidad: 1 });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));
    alert(`${nombre} agregado al carrito!`);
};

// Mostrar productos en el carrito
const cargarCarrito = () => {
    const carrito = JSON.parse(localStorage.getItem("carrito"));
    const tablaCarrito = document.querySelector("#carrito-table tbody");
    const subtotalElement = document.getElementById("subtotal");
    let subtotal = 0;

    tablaCarrito.innerHTML = ""; // Limpiar la tabla

    carrito.forEach((producto, index) => {
        const fila = document.createElement("tr");
        fila.innerHTML = `
            <td>${producto.nombre}</td>
            <td>
                <input type="number" value="${producto.cantidad}" min="1" onchange="actualizarCantidad(${index}, this.value)">
            </td>
            <td>${(producto.precio * producto.cantidad).toLocaleString()} Gs.</td>
            <td><button onclick="eliminarProducto(${index})">Eliminar</button></td>
        `;
        tablaCarrito.appendChild(fila);
        subtotal += producto.precio * producto.cantidad;
    });

    subtotalElement.textContent = `${subtotal.toLocaleString()} Gs.`; // Actualizar subtotal
};

// Actualizar cantidad de un producto en el carrito
const actualizarCantidad = (index, nuevaCantidad) => {
    const carrito = JSON.parse(localStorage.getItem("carrito"));
    carrito[index].cantidad = parseInt(nuevaCantidad);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    cargarCarrito(); // Recargar carrito
};

// Eliminar un producto del carrito
const eliminarProducto = (index) => {
    const carrito = JSON.parse(localStorage.getItem("carrito"));
    carrito.splice(index, 1); // Elimina el producto por índice
    localStorage.setItem("carrito", JSON.stringify(carrito)); // Guarda el carrito actualizado
    cargarCarrito(); // Recarga la tabla
};

// Mostrar el total en la página de pago
if (document.title === "Pago") {
    const carrito = JSON.parse(localStorage.getItem("carrito"));
    const total = carrito.reduce(
        (sum, producto) => sum + producto.precio * producto.cantidad,
        0
    );
    document.getElementById("total-pago").textContent = `${total.toLocaleString()} Gs.`;
}

// Función para procesar el pago
const procesarPago = () => {
    alert("Pago procesado. ¡Gracias por tu compra!");
    localStorage.removeItem("carrito"); // Vaciar el carrito
    window.location.href = "menu.html"; // Regresar al menú principal
};

// División de cuenta con validaciones
let personas = [];

const actualizarDivision = () => {
    const total = JSON.parse(localStorage.getItem("carrito"))
        .reduce((sum, producto) => sum + producto.precio * producto.cantidad, 0);

    const divisionContainer = document.getElementById("division-container");
    divisionContainer.innerHTML = "";

    let totalDividido = 0;
    personas.forEach((persona, index) => {
        totalDividido += persona.monto;
        divisionContainer.innerHTML += `
            <div>
                <span>${persona.nombre}</span>
                <input type="number" value="${persona.monto}" min="0" onchange="editarMonto(${index}, this.value)">
                <button onclick="eliminarPersona(${index})">Eliminar</button>
            </div>
        `;
    });

    divisionContainer.innerHTML += `
        <p>Total: ${total.toLocaleString()} Gs.</p>
        <p>Asignado: ${totalDividido.toLocaleString()} Gs.</p>
        <p>Pendiente: ${(total - totalDividido).toLocaleString()} Gs.</p>
    `;

    const confirmarSeleccionButton = document.createElement("button");
    confirmarSeleccionButton.textContent = "Confirmar Selección";
    confirmarSeleccionButton.onclick = () => {
        if (totalDividido < total) {
            alert(`Faltan ${(total - totalDividido).toLocaleString()} Gs. para completar el pago.`);
        } else if (totalDividido > total) {
            const propina = totalDividido - total;
            const usarComoPropina = confirm(
                `El monto asignado excede el total en ${propina.toLocaleString()} Gs. ¿Desea usarlo como propina?`
            );
            if (usarComoPropina) {
                alert("Gracias por la propina. Pago completado.");
                procesarPago();
            } else {
                alert("Reajuste los montos para continuar.");
            }
        } else {
            alert("Pago completado. ¡Gracias por su compra!");
            procesarPago();
        }
    };

    divisionContainer.appendChild(confirmarSeleccionButton);
};

const editarMonto = (index, monto) => {
    personas[index].monto = parseInt(monto) || 0;
    actualizarDivision();
};

const agregarPersona = () => {
    const nombre = prompt("Nombre de la persona:");
    if (nombre) {
        personas.push({ nombre, monto: 0 });
        actualizarDivision();
    }
};

const eliminarPersona = (index) => {
    personas.splice(index, 1);
    actualizarDivision();
};

// Cargar carrito automáticamente en la página de carrito
if (document.title === "Carrito de Compras") {
    cargarCarrito();
}

// Mostrar categoría por defecto al cargar el menú
if (document.title === "Menú Principal") {
    mostrarCategoria("entradas");
}

const toggleDivision = () => {
    const division = document.getElementById("division");
    const confirmarSeleccion = document.getElementById("confirmar-seleccion");
  
    if (document.getElementById("split-bill").checked) {
      division.style.display = "block"; // Mostrar división de cuenta
      confirmarSeleccion.style.display = "none"; // Ocultar botón de confirmación principal
    } else {
      division.style.display = "none"; // Ocultar división de cuenta
      confirmarSeleccion.style.display = "block"; // Mostrar botón de confirmación principal
    }
  };
  
