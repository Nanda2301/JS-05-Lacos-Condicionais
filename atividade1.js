const leia = require('readline-sync');

let n1 = leia.questionInt("\nDigite o numero A: ");
let n2 = leia.questionInt("\nDigite o numero B: ");
let n3 = leia.questionInt("\nDigite o numero C: ");

if(n1 + n2 > n3) {
    console.log("A Soma de A + B é Maior do que C");
} else if (n1 + n2 < n3) {
    console.log("A Soma de A + B é Menor do que C");
} else {
    console.log("A Soma de A + B é Igual a C");
} 