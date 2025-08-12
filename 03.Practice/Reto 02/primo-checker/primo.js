// primo.js
export function esPrimo(n) {
  // Un número primo es mayor que 1
  if (n <= 1) {
    return false;
  }

  // 2 es el único número primo par
  if (n === 2) {
    return true;
  }

  // Los números pares mayores que 2 no son primos
  if (n % 2 === 0) {
    return false;
  }

  // Comprobar divisibilidad desde 3 hasta la raíz cuadrada del número,
  // incrementando de 2 en 2 (solo números impares)
  // Esto es eficiente porque si un número tiene un divisor mayor que su raíz cuadrada,
  // entonces también debe tener un divisor menor que su raíz cuadrada.
  for (let i = 3; i <= Math.sqrt(n); i += 2) {
    if (n % i === 0) {
      return false; // Si encontramos un divisor, no es primo
    }
  }

  return true; // Si no encontramos divisores, es primo
}