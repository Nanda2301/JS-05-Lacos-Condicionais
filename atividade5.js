const leia = require('readline-sync');

let codigo = leia.questionInt("Digite o Codigo do produto 1 ate 6:  ");
let quantidade = leia.questionInt("Digite a quantidade:  ");

let total;

switch (codigo) {
// Hot-dog
    case 1:
        produto = "Hot-dog";
        total = quantidade * 10;
        break;
// X-Salad    
    case 2:
        produto = "X-Salad";
        total = quantidade * 15;
        break;
// X-Bacon
    case 3:
        produto = "X-Bacon";
        total = quantidade * 18;
        break;
// Bauru    
    case 4:
        produto = "Bauru";
        total = quantidade * 12;
        break;
// Soda
    case 5:
        produto = "Soda";
        total = quantidade * 8;
        break;
// Orange Juice
    case 6:
        produto = "Orange Juice";
        total = quantidade * 13;
        break;
    
    default:
        console.log("Digite um nimero valido de 1 a 6!!")
}
console.log("O produto é: ", produto +  `, valor total: R$ ${total.toFixed(2)}`);