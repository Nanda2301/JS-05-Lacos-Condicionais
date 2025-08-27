const leia = require('readline-sync');

let nome = leia.question("Digite seu nome completo: ");
let codigo = leia.questionInt("Digite o Codigo do produto 1 ate 6:  ");
let salario = leia.questionInt("Digite o seu salario:  ");

let novoSalario;

switch (codigo) {

    case 1:
        cargo = "Gerente";
        novoSalario = salario + (salario * 0.1);
        break;
   
    case 2:
        cargo = "Vendedor";
        novoSalario = salario + (salario * 0.07);
        break;

    case 3:
        cargo = "Supervisor";
        novoSalario = salario + (salario * 0.09);
        break;
   
    case 4:
        cargo = "Motorista";
        novoSalario = salario + (salario * 0.06);
        break;

    case 5:
        cargo = "Estoquista";
        novoSalario = salario + (salario * 0.05);
        break;

    case 6:
        cargo = "Tecnico de TI";
        novoSalario = salario + (salario * 0.08);
        break;
    
    default:
        console.log("Digite um nimero valido de 1 a 6!!")
}

if (novoSalario !== undefined) {
  console.log("\n--- Resultado ---");
  console.log("Nome do colaborador: " + nome);
  console.log("Cargo: " + cargo);
  console.log("Salário: R$ " + novoSalario.toFixed(2));
}  
