export  function exportCelsiusToFahrenheit(Temperatura){
    let result = (Temperatura * 9/5) + 32;
    return result;
}

export  function exportFahrenheitToCelsius(Temperatura){
    let result = (Temperatura - 32) * 5/9;
    return result;
}

