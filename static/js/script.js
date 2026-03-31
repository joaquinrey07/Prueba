/*1. Módulo de Tesorería: Pago de Permisos (Cálculos y Retorno)
El vecino ingresa el monto de su permiso de circulación para saber cuánto pagará tras el descuento municipal.
Lógica: Si el monto es mayor a $70.000, el descuento es del 15%. Si es menor, es del 5%.
Regla: La Función Principal debe mostrar el total a pagar con un signo de peso ($).
 */
function calcularPago() {
  let monto = parseFloat(document.getElementById("monto").value);
  let total = aplicarDescuento(monto);
  document.getElementById("resultadoTesoreria").innerText = "Total a pagar: $" + total;
  document.getElementById("monto").value = "";
  const container = document.getElementById('resultadoContainer1');
  container.classList.remove('d-none');
}

function aplicarDescuento(monto) {
  if (monto > 70000) {
    return monto * 0.85;
  } else {
    return monto * 0.95;
  }
}

/*2. Módulo de Salud: Fila de Vacunación (Arreglos y Prioridad)
Gestión de nombres en la fila de espera del consultorio local.
Lógica: * Botón Normal: Agrega el nombre al final de la lista (push).
Botón Urgencia: Agrega el nombre al inicio de la lista (unshift).
Regla: El resultado debe mostrarse como una lista ordenada en el HTML. <ol>
 */
let fila = [];
function agregarNormal() {
  let nombre = document.getElementById("nombre").value;
  agregarFinal(nombre);
  mostrarLista();
  document.getElementById("nombre").value = "";
}
function agregarUrgente() {
  let nombre = document.getElementById("nombre").value;
  agregarInicio(nombre);
  mostrarLista();
  document.getElementById("nombre").value = "";
}
function agregarFinal(nombre) {
  fila.push(nombre);
}
function agregarInicio(nombre) {
  fila.unshift(nombre);
}
// Mostrar lista en HTML
function mostrarLista() {
  let listaHTML = document.getElementById("lista");
  listaHTML.innerHTML = "";

  for (let i = 0; i < fila.length; i++) {
    listaHTML.innerHTML += "<li>" + fila[i] + "</li>";
  }
  const container = document.getElementById('resultadoContainer2');
  container.classList.remove('d-none');
}

/*3. Módulo de Subsidios: Buscador de Beneficiarios (Ciclos e If)
Verificar si un RUT o nombre está en el listado de entrega de beneficios.
Lógica: Tener un arreglo con al menos 6 nombres. Usar un ciclo for para buscar si el dato ingresado existe en la lista.
Regla: La función debe devolver "Beneficiario Verificado" o "No registrado".
 */
let beneficiarios = ["JuanitoPrevals", "SuperMario", "PedritoMunñoz", "AnuelAA", "LuisFonsi", "EladioCarrion"];

function verificar() {
  let nombre = document.getElementById("buscar").value;
  let resultado = buscarBeneficiario(nombre);
  document.getElementById("resultadoBusqueda").innerText = resultado;
  document.getElementById("buscar").value = "";
  const container = document.getElementById('resultadoContainer3');
  container.classList.remove('d-none');
}

function buscarBeneficiario(nombre) {
  for (let i = 0; i < beneficiarios.length; i++) {
    if (beneficiarios[i].toLowerCase() === nombre.toLowerCase()) {
      return "Beneficiario Verificado";
    }
  }
  return "No registrado";
}



