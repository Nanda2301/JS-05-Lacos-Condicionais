const leia = require('readline-sync');

let n1 = leia.questionInt("\nDigite o numero: ");

let negativoPositivo = n1>=0 ? "Positivo" : "Negativo";

let parimpar = n1%2 === 0 ? "Par": "Impar";

console.log(`O número ${n1} é ${parimpar} e ${negativoPositivo}`);