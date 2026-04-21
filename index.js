document.addEventListener("DOMContentLoaded", () => {

  const contenedor_Carrito = document.querySelector('.contenedor-Carrito');
  const carrito_count = document.querySelector('.carrito-count');
  const carritoIcon = document.querySelector('.Carrito');

  let count = 0;
  let totalcarrito = [];

  // Mostrar carrito
  carritoIcon.addEventListener('mouseover', () => {
    document.getElementById('lista-carrito').style.display = "block";
    document.getElementById('total-carrito').style.display = "block";
  });

  carritoIcon.addEventListener('mouseout', () => {
    document.getElementById('lista-carrito').style.display = "none";
    document.getElementById('total-carrito').style.display = "none";
  });

  // BOTONES
  const buttons = document.querySelectorAll('.btn');

  buttons.forEach(button => {

    button.addEventListener('click', (e) => {
      e.preventDefault();

      count++;
      carrito_count.textContent = count;

      const producto = e.target.closest('.Producto'); // CORREGIDO

      leerDatos(producto);
    });

  });

  function leerDatos(producto) {

    const infoProducto = {
      id: producto.querySelector('a').getAttribute('data-id'),
      img: producto.querySelector('img').src,
      titulo: producto.querySelector('h5').textContent,
      precio: parseInt(producto.querySelector('.precio').textContent.replace(/\D/g, '')),
      cantidad: 1
    };

    const existe = totalcarrito.some(p => p.id === infoProducto.id);

    if (existe) {
      totalcarrito = totalcarrito.map(p => {
        if (p.id === infoProducto.id) {
          p.cantidad++;
        }
        return p;
      });
    } else {
      totalcarrito.push(infoProducto);
    }

    mostrarCarrito();
  }

  function mostrarCarrito() {

    const tbody = document.querySelector('#lista-carrito tbody');
    const total_productos = document.querySelector('#total-carrito');

    tbody.innerHTML = "";

    let sumaTotal = 0;

    totalcarrito.forEach(producto => {

      const row = document.createElement('tr');
      const total = producto.precio * producto.cantidad;

      row.innerHTML = `
        <td><img src="${producto.img}" width="50"></td>
        <td>${producto.titulo}</td>
        <td>$${total}</td>
        <td>${producto.cantidad}</td>
        <td><a href="#" class="eliminar" data-id="${producto.id}">X</a></td>
      `;

      sumaTotal += total;

      // eliminar
      row.querySelector('.eliminar').addEventListener('click', (e) => {
        e.preventDefault();
        eliminarProducto(producto.id);
      });

      tbody.appendChild(row);
    });

    total_productos.textContent = `Total: $${sumaTotal}`;
  }

  function eliminarProducto(id) {

    totalcarrito = totalcarrito.map(p => {
      if (p.id === id) {
        p.cantidad--;
      }
      return p;
    }).filter(p => p.cantidad > 0);

    count--;
    carrito_count.textContent = count;

    mostrarCarrito();
  }

});

//DOMContentLoaded → Ejecuta el código cuando carga la página
//erySelector() → Selecciona elementos del HTML
//erySelectorAll() → Selecciona varios elementos
//t count = 0 → Guarda cantidad de productos
//t totalcarrito = [] → Guarda productos del carrito
//dEventListener('mouseover') → Muestra carrito
//dEventListener('mouseout') → Oculta carrito
//dEventListener('click') → Detecta clic en botones
//e.preventDefault() → Evita que la página recargue
//count++ → Aumenta contador
//textContent → Cambia texto en pantalla
//closest() → Encuentra el producto clickeado


//Crea objeto del producto
// → Identificador
//tulo → Nombre
//ecio → Precio
//ntidad → Cantidad
//me() → Verifica si ya existe
//p() → Actualiza cantidad
//sh() → Agrega nuevo producto

//Función mostrarCarrito()
//innerHTML = "" → Limpia carrito
//forEach() → Recorre productos
//createElement() → Crea filas
//Muestra productos en tabla
//Suma total


//Función eliminarProducto()
//map() → Resta cantidad
//filter() → Elimina producto
//count-- → Reduce contador