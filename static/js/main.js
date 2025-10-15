(function () {
  const form = document.getElementById("form-suma");
  const numeroUno = document.getElementById("numero_uno");
  const numeroDos = document.getElementById("numero_dos");
  const resultado = document.getElementById("resultado");
  const submit = document.getElementById("submit");
  const reset = document.getElementById("reset");
  const operacion = document.getElementById("operacion");
  const operacionRadios = document.getElementsByName("operacion");

  const clear = () => {
    numeroUno.value = "";
    numeroDos.value = "";
    resultado.value = "";
    numeroUno.focus();
  };


  const calcularResultado = () => {
    const a = parseFloat(numeroUno.value.trim());
    const b = parseFloat(numeroDos.value.trim());
    let res;
    let op = "sumar";
    if (operacion && operacion.value) op = operacion.value;
    else if (operacionRadios && operacionRadios.length) {
      for (let i = 0; i < operacionRadios.length; i++) {
        if (operacionRadios[i].checked) {
          op = operacionRadios[i].value;
          break;
        }
      }
    }

    switch (op) {
      case "sumar":
        res = a + b;
        break;
      case "restar":
        res = a - b;
        break;
      case "multiplicar":
        res = a * b;
        break;
      case "dividir":
        if (b === 0) {
          alert("No se puede dividir entre 0");
          numeroDos.focus();
          return null;
        }
        res = a / b;
        break;
      default:
        // por defecto sumar
        res = a + b;
    }

    resultado.value = res;
    return res;
  };

  const validarNumeros = () => {
    const v1 = numeroUno.value.trim();
    const v2 = numeroDos.value.trim();

    if (v1 === "" || isNaN(parseFloat(v1))) {
      alert("El primer número no es válido");
      numeroUno.focus();
      return false;
    }
    if (v2 === "" || isNaN(parseFloat(v2))) {
      alert("El segundo número no es válido");
      numeroDos.focus();
      return false;
    }
    return true;
  };

  // Guardas por si los elementos no existen en el DOM
  if (!form || !numeroUno || !numeroDos || !resultado) {
    console.error("Elementos del formulario no encontrados:", { form, numeroUno, numeroDos, resultado });
    return;
  }

  // Si hay botón reset, conectarlo a clear()
  if (reset) {
    reset.addEventListener("click", function (e) {
      e.preventDefault();
      clear();
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!validarNumeros()) {
      return;
    }


    let opLabel = "sumar";
    if (operacion && operacion.value) opLabel = operacion.value;
    else if (operacionRadios && operacionRadios.length) {
      for (let i = 0; i < operacionRadios.length; i++) {
        if (operacionRadios[i].checked) {
          opLabel = operacionRadios[i].value;
          break;
        }
      }
    }

    const confirmar = confirm(`¿Estás seguro que quieres ${opLabel} ${numeroUno.value} y ${numeroDos.value}?`);

    if (!confirmar) {
      clear();
      return;
    }

    const result = calcularResultado();
    // si hubo un error (por ejemplo división por cero), result será null
    if (result === null) return;

  });
})();