function solicitarTemperatura() {
    let temperatura;

    while (true) {
        let entrada = prompt("Ingresa la temperatura en grados Celsius:");
        temperatura = parseFloat(entrada);
        if (!isNaN(temperatura)) { //verificar entrada de numero
            break; 
        } else {
            alert("Error: Debes ingresar un número válido.");
        }
    }
    return temperatura;
}

function celsiusAFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

function celsiusAKelvin(celsius) {
    return celsius + 273.15;
}

//
let celsius = solicitarTemperatura();
let fahrenheit = celsiusAFahrenheit(celsius);
let kelvin = celsiusAKelvin(celsius);

console.log("Grados Kelvin: " + kelvin.toFixed(2));
console.log("Grados Fahrenheit: " + fahrenheit.toFixed(2));

//colocacion dentro de la pagina
document.body.innerHTML = ` 
    <h2>Resultados de Conversión</h2>
    <p>Grados Kelvin: ${kelvin.toFixed(2)}</p>
    <p>Grados Fahrenheit: ${fahrenheit.toFixed(2)}</p>
`;