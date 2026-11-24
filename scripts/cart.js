
document.addEventListener('DOMContentLoaded', () => cargarProductosCarrito());

const endpointCupones = "https://6afc6f35892984c4494b9624.mockapi.io/api/tpfinal/cupones";


// codigo desechado
// <input type="number" value="${producto.cantidad}" min="1" class="cantidad-producto" data-id="${producto.idx}">




// 1 Cargar y renderizar los productos del carrito

function cargarProductosCarrito(){
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    const tabla = document.querySelector('#tabla_carrito');

    if (carrito.length === 0){
        tabla.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 20px;">
                    Tu carrito está vacío. Aprovecha ahora y agrega tus productos desde la 
                    <a href="tienda.html">tienda</a> o desde el 
                    <a href="../index.html">home</a>.
                </td>
            </tr>`;
    } else {
        carrito.forEach(producto => {
            tabla.innerHTML += creaFilaProducto(producto);
        });
    }

    addEventos(carrito);
    
    actualizarTotal(carrito);

}



// 2 Genera el HTML de una fila de la tabla
function creaFilaProducto(producto){
    const subtotalProducto = producto.precio * producto.cantidad
    // Estas linea es para corregir el path a la imagen, dependiendo de donde estoy parado, en que pagina...
    const rutaBase = window.location.pathname.includes("/pages/") ? "../img/" : "./img/";
    const rutaImagen = `${rutaBase}${producto.imagen}`;
    return `
        <tr>
            <td>
                <button class="remove-btn" data-id="${producto.idx}">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        <line x1="10" y1="11" x2="10" y2="17"></line>
                        <line x1="14" y1="11" x2="14" y2="17"></line>
                    </svg>
                </button>
            </td>
            <td>
                <img src="${rutaImagen}" alt="${producto.titulo}" style="height:80px; width:auto; object-fit:contain;">
            </td>
            <td>${producto.titulo}</td>
            <td>$${producto.precio.toFixed(2)}</td>
            <td>
                <div class="control-numerico">
                    <button id="btn-restar-${producto.idx}">-</button>
                    <input type="number" id="cantidad-${producto.idx}" value="${producto.cantidad}" min="1" step="1" class="cantidad-producto" data-id="${producto.idx}" readonly>
                    <button id="btn-sumar-${producto.idx}">+</button>
                </div>
            </td>
            <td>
                <div id="subtotal-${producto.idx}" data-subtotal="${subtotalProducto}">$${subtotalProducto.toFixed(2)}</div>
            </td>
        </tr>
    `;
}

// 3 Actualizar el subtotal del producto

function addEventos(arrProductos) {
    arrProductos.forEach(producto => {

        const btnSumar = document.getElementById(`btn-sumar-${producto.idx}`);
        const btnRestar = document.getElementById(`btn-restar-${producto.idx}`);
        if (btnSumar) {
            btnSumar.addEventListener('click', () => {
                // sumar cantidad, acumular total
                const inputCantidad = document.getElementById(`cantidad-${producto.idx}`);
                inputCantidad.value = parseInt(inputCantidad.value) + parseInt(inputCantidad.step);
                const subtotalElemento = document.getElementById(`subtotal-${producto.idx}`);
                const nuevoSubtotal = producto.precio * parseInt(inputCantidad.value);
                subtotalElemento.textContent = `$${nuevoSubtotal.toFixed(2)}`;
            })
        }
        if (btnRestar) {
            btnRestar.addEventListener('click', () => {
                // restar cantidad, actualizar total
                const inputCantidad = document.getElementById(`cantidad-${producto.idx}`);
                if (parseInt(inputCantidad.value) > 1) {
                    inputCantidad.value = parseInt(inputCantidad.value) - parseInt(inputCantidad.step);
                    const subtotalElemento = document.getElementById(`subtotal-${producto.idx}`);
                    const nuevoSubtotal = producto.precio * parseInt(inputCantidad.value);
                    subtotalElemento.textContent = `$${nuevoSubtotal.toFixed(2)}`;
                }
            })
        }
      
    })
}


// PASO 4: Actualizar tabla TOTALES

function actualizarTotal(arrProductos)
{
    const eTotal = document.querySelectorAll("#total");
    const eeTotal = document.getElementById("total");
    let sumaTotal = 0;
    arrProductos.forEach(item => 
    {
        const eSubTotal = document.getElementById(`subtotal-${item.idx}`);
        const valor = parseFloat(eSubTotal.dataset.subtotal);
        if (valor != 0) 
        {
            sumaTotal += valor
        }
    });
    eTotal.forEach(e => {
        e.textContent = `$${sumaTotal.toFixed(2)}`
    });
}


// PASO 5: Obtener/Aplicar Cupones

// AQUI //
function AplicarCupon()
{
    const botonCupon = document.getElementById("btnAplicarCupon");
    if (botonCupon) {
        botonCupon.addEventListener('click', () => ObtenerCupones());
    };
}

// function ObtenerCupones()
// {
//     fetch(endpointCupones)
//         .then((response) => response.json())
//         .then((data) => {
//             ActualizarCupon(data)
//         })
//         .catch((error) => { console.error("Error al obtener los cupones:", error); });
// }

async function ObtenerCupones() {
    try {
        const response = await fetch(endpointCupones);
        const data = await response.json();
        ActualizarCupon(data);
    } catch (error) {
        console.error("Error al obtener los cupones:", error);
    }
}


function ActualizarCupon(cupones)
{
    const eCupon = document.getElementById("cupon-aplicado");
    const txtCupon = document.getElementById("txtCupon");
    const eTotal = document.querySelectorAll("#total");
    cupones.forEach(cupon => {
        if (cupon.Codigo === txtCupon.value) {
            const numero = parseFloat((eTotal[0].textContent).slice(1));
            const descuento = (cupon.Valor / 100) * numero;
            const TotalCuponAplicado = numero - descuento;
            
            eCupon.textContent = cupon.Valor + "% - ($" + (descuento.toFixed(2)) + ")"

            eTotal.forEach(e => {
                e.textContent = "$" + TotalCuponAplicado.toFixed(2);
            });
        }
    });
}

AplicarCupon()
