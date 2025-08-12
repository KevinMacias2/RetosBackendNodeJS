export { encontrarMayor, procesarNumeros };

function encontrarMayor(numeros) {
  if (!numeros || numeros.length === 0) {
    throw new Error('El arreglo no puede estar vacío');
  }
  const numerosValidos = numeros.every(num => !isNaN(num) && isFinite(num));
  if (!numerosValidos) {
    throw new Error('Todos los elementos deben ser números válidos');
  }
  return Math.max(...numeros);
}

function procesarNumeros(numerosString) {
  if (!numerosString || numerosString.trim() === '') {
    throw new Error('El parámetro numeros es requerido');
  }
  
  const numeros = numerosString.split(',').map(str => {
    const num = Number(str.trim());
    if (isNaN(num) || !isFinite(num)) {
      throw new Error(`"${str.trim()}" no es un número válido`);
    }
    return num;
  });
  
  return numeros;
}
