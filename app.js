const tabButtons = document.querySelectorAll(".tab-button");
const panels = document.querySelectorAll(".panel");

for (const button of tabButtons) {
    button.addEventListener("click", function () {
        const targetId = button.dataset.tab;

        for (const tabButton of tabButtons) {
            tabButton.classList.remove("active");
        }

        for (const panel of panels) {
            panel.classList.remove("active");
        }

        button.classList.add("active");
        document.getElementById(targetId).classList.add("active");
    });
}

const inputNumero = document.getElementById('inputNumero');
const btnComprobarNumero = document.getElementById('btnComprobarNumero');
const btnReiniciarNumero = document.getElementById('btnReiniciarNumero');
const intentosNumero = document.getElementById('intentosNumero');
const mensajeNumero = document.getElementById('mensajeNumero');

let numeroSecreto;
let contadorIntentos;
let numerosIntroducidos;

function generarNumeroSecreto() {
  return Math.random(Math.random() * 100);
}

function iniciarNuevaPartida() {
  numeroSecreto = generarNumeroSecreto();
  contadorIntentos = 0;
  numerosIntroducidos = [];

  intentosNumero.textContent = "0";
}

function esNumeroValido(valor) {
  if (valor === "") return false;
  const numero = Number(valor);

  return !isNaN(numero) && Number.isInteger(numero) && numero >= 1 && numero <= 100;
}

function obtenerPista(numeroUsuario) {
  const diferencia = Math.abs(numeroSecreto - numeroUsuario);
  const direccion = numeroUsuario < numeroSecreto ? "MAYOR" : "MENOR";



  if (diferencia > 20) {
    return `El número es ${direccion} FRIO FRIOOO`;
  } else if (diferencia >= 10 && diferencia <= 20) {
    return `El número es ${direccion} CALIENTE CALIENTEEE`;
  } else {
    return `El número es ${direccion} TE ESTAS QUEMANDOOO`;
  }
}

function comprobarNumero() {
  const valor = inputNumero.value.trim();

  if (!esNumeroValido(valor)) {
    alert("Debes poner un numero entre el 1 y el 100");
  }

  const numeroUsuario = Number(valor);

  if (numerosIntroducidos.includes(numeroUsuario)) {
    mensajeNumero.textContent = "Este numero ya lo has puesto antes, debes usar otro";
    inputNumero.value = "";
    return;
  }

  numerosIntroducidos.push(numeroUsuario);
  contadorIntentos++;
  intentosNumero.textContent = contadorIntentos;

  if (numeroUsuario === numeroSecreto) {
    mensajeNumero.textContent = `PORFINNN has acertado en ${contadorIntentos} intentos`;
  } else {
    mensajeNumero.textContent = obtenerPista(numeroUsuario);
  }

  inputNumero.value = "";
}

btnComprobarNumero.addEventListener("click", comprobarNumero);
btnReiniciarNumero.addEventListener("click", iniciarNuevaPartida);

inputNumero.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    comprobarNumero();
  }
});

iniciarNuevaPartida();