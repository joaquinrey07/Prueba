// PARTE TESORERÍA 
function calcularPago() {
  let monto = parseFloat(document.getElementById("monto").value);
  let total = aplicarDescuento(monto);
  document.getElementById("resultadoTesoreria").innerText = "Total a pagar: $" + total;
  document.getElementById("monto").value = "";
}

function aplicarDescuento(monto) {
  if (monto > 70000) {
    return monto * 0.85;
  } else {
    return monto * 0.95;
  }
}

// PARTE SALUD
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
}
// PARTE SUBSIDIOS 
let beneficiarios = ["JuanitoPrevals", "SuperMario", "PedritoMunñoz", "AnuelAA", "LuisFonsi", "EladioCarrión"];

function verificar() {
  let nombre = document.getElementById("buscar").value;
  let resultado = buscarBeneficiario(nombre);
  document.getElementById("resultadoBusqueda").innerText = resultado;
  document.getElementById("buscar").value = "";
}

function buscarBeneficiario(nombre) {
  for (let i = 0; i < beneficiarios.length; i++) {
    if (beneficiarios[i].toLowerCase() === nombre.toLowerCase()) {
      return "Beneficiario Verificado";
    }
  }
  return "No registrado";
}



