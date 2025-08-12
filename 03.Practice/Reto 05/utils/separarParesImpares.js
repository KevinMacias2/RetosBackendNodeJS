
export function separarParesImpares(numeros) {
  // Filtra números pares (resto de división por 2 es 0)
  const pares = numeros.filter(num => num % 2 === 0);
  
  // Filtra números impares (resto de división por 2 no es 0)
  const impares = numeros.filter(num => num % 2 !== 0);
  
  return {
    pares,
    impares
  };
}

export function validarNumeros(numerosString) {
  return numerosString.every(num => !isNaN(num) && !isNaN(parseFloat(num)));
}