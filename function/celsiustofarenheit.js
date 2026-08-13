// Function to convert celsius to farenheit

function celsiusToFahrenheit(celsius) {
    var fahrenheit = celsius * 9 / 5 + 32;
    return fahrenheit;
}
console.log(celsiusToFahrenheit(9))


// Function to convert fahrenheit to celsius

function fahrenheitTocelsius(fahrenheit) {
    var celsius = (fahrenheit - 32) * 5 / 9;
    return celsius;
}
console.log(fahrenheitTocelsius(178))