
// Función tradicional
function sumar(a, b) {
  return a + b;
}
console.log("Suma tradicional:", sumar(3, 4));

// Arrow Function
const sumarArrow = (a, b) => a + b;
console.log("Suma con arrow:", sumarArrow(3, 4));


// Fase 2.2: Practicar Arrow Functions con un solo parámetro
const cuadrado = x => x * x;
console.log("El cuadrado de 5 es:", cuadrado(5));


// Fase 2.3: Arrow Functions como callbacks en arrays
const numbers = [1, 2, 3, 4, 5];
const dobles = numbers.map(n => n * 2);
console.log("Dobles:", dobles); 

const pares = numbers.filter(n => n % 2 === 0);
console.log("Pares:", pares); 


const user = {
  name: "Ana",
  normalFunction: function() {
    console.log("Normal:", this.name);
  },
  arrowFunction: function() { 
    console.log("Arrow:", this.name);
  }
};

user.normalFunction(); // Imprime "Normal: Ana"
user.arrowFunction();  // Imprime "Arrow: Ana"