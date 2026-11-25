document.addEventListener('DOMContentLoaded', () => cargarCatalogoProductos());

const endpointProductos = "https://6afc6f35892984c4494b9624.mockapi.io/api/tpfinal/productos";

function obtenerProductos() {
    fetch(endpointProductos)
        .then((response) => response.json())
        .then((data) => {
            // Obtengo dataset.limite para controlar la cantidad de productos a mostrar
            const contenedor = document.getElementById("contenedor-productos");
            const limite = Number(contenedor.dataset.limite) || 0;
            console.log(limite);
            if (limite > 0) {
                data = data.slice(0, limite);
            } else {
                data = data;
            }
            crearPLP(data);
        })
        .catch((error) => { console.error("Error al obtener los productos:", error); });
}

function crearPLP(listaProductos) {
    const contenedor = document.getElementById("contenedor-productos");
    let html = "";

    // contenedor.innerHTML = "";

    // variable para obtener la ubicacion donde estoy parado actualmente para completar la ruta completa para traer la imagen
    // Issue #1 - notas.md
    const rutaBase = window.location.pathname.includes("/pages/") ? "../img/" : "./img/";


    listaProductos.map((producto) => {
        html += `

            <article class="producto-card">
                <div class="card-imagen">
                    ${producto.tipobadge === "oferta" ? `<span class="badge oferta">${producto.badge}</span>`
                    : `<span class="badge">${producto.badge}</span>`}
                    <img src="${rutaBase}${producto.imagen}" alt="${producto.titulo}">
                </div>
                <div class="card-contenido">
                    <span class="producto-categoria">${producto.categoria}</span>
                    <h3 class="producto-titulo">${producto.titulo}</h3>
                    <p class="producto-descripcion">${producto.descripcion}</p>
                    <h6 class="producto-marca">${producto.marca}</h6>
                    <div class="card-footer">
                        <span class="producto-precio">$${producto.precio.toFixed(3)}</span>
                        <button class="btn-agregar" type="button" id="cart-prodidx-${producto.idx}">Agregar</button>
                </div>
                </div>
            </article>
        `;
        
        contenedor.innerHTML = html;
        
        // catchEventos(listaProductos);
    });
    console.log(html);
}


function cargarCatalogoProductos()
{
    obtenerProductos()
}

