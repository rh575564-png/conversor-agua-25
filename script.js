function calcularTemperatura() {
    const input = document.getElementById("celsius").value;
    const cajaResultado = document.getElementById("resultado");
    const textoFahrenheit = document.getElementById("texto-fahrenheit");
    const textoEstado = document.getElementById("texto-estado");

    if (input === "") {
        alert("Por favor, ingresa una temperatura válida.");
        return;
    }

    const celsius = parseFloat(input);
    // Fórmula de conversión: (°C × 9/5) + 32
    const fahrenheit = (celsius * 9 / 5) + 32;

    let estado = "";

    // Lógica basada en la gráfica de enfriamiento
    if (celsius > 100) {
        estado = "GAS (Vapor de agua)";
    } else if (celsius === 100) {
        estado = "CONDENSACIÓN / EBULLICIÓN (Cambio de estado entre gas y líquido)";
    } else if (celsius > 0 && celsius < 100) {
        estado = "LÍQUIDO";
    } else if (celsius === 0) {
        estado = "SOLIDIFICACIÓN / FUSIÓN (Cambio de estado entre líquido y sólido)";
    } else {
        estado = "SÓLIDO (Hielo)";
    }

    textoFahrenheit.innerHTML = `<strong>Equivalencia:</strong> ${celsius} °C = ${fahrenheit.toFixed(2)} °F`;
    textoEstado.innerHTML = `<strong>Estado del agua:</strong> ${estado}`;

    cajaResultado.classList.remove("oculto");
}