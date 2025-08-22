let divListaPro = document.querySelector('.pedido');


document.addEventListener("DOMContentLoaded",()=>{
 ponerDatos();

})

function ponerDatos() {
  let proResumen = JSON.parse(localStorage.getItem('ordenPagada') || '{}');

  if (proResumen && proResumen.productos) {
    
    proResumen.productos.forEach((dato) => {
      let div = document.createElement('div');
      div.innerHTML = `
        <div class="d-flex justify-content-between align-items-center mb-2">
          <p class="lead color-black">${dato.nombre} (x${dato.cantidad || 1})</p>
          <p class="lead">$<span>${(dato.precio * (dato.cantidad || 1)).toLocaleString()}</span></p>
        </div>
      `;
      divListaPro.appendChild(div);
    });

   
    let divTotales = document.createElement('div');
    divTotales.innerHTML = `
      <hr>
      <div class="d-flex justify-content-between mb-1">
        <p>Subtotal:</p>
        <p>${proResumen.subtotal}</p>
      </div>
      <div class="d-flex justify-content-between mb-1">
        <p>Domicilio:</p>
        <p>${proResumen.domicilio}</p>
      </div>
      <div class="d-flex justify-content-between mb-1">
        <p>Descuento:</p>
        <p>${proResumen.descuento}</p>
      </div>
      <div class="d-flex justify-content-between mb-1">
        <p>Destino:</p>
        <p>${proResumen.destino}</p>
      </div>
      <div class="d-flex justify-content-between fw-bold">
        <p>Total a pagar:</p>
        <p>${proResumen.totalPagar}</p>
      </div>
      <hr>
    `;
    divListaPro.appendChild(divTotales);


    let divCliente = document.createElement('div');
    divCliente.innerHTML = `
      <h4>Datos del Cliente</h4>
      <p><strong>Nombre:</strong> ${proResumen.nombres} ${proResumen.apellidos}</p>
      <p><strong>Email:</strong> ${proResumen.email}</p>
      <p><strong>Teléfono:</strong> ${proResumen.telefono}</p>
      <p><strong>Dirección:</strong> ${proResumen.direccion} ${proResumen.direccion2}</p>
      <p><strong>Información adicional:</strong> ${proResumen.informacionAdicional || 'N/A'}</p>
      <p><strong>Método de pago:</strong> ${proResumen.tipoPago}</p>
    `;
    divListaPro.appendChild(divCliente);
  }
}