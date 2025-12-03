const input = require("readline-sync");

let soma = 0;
let numero;

do {
    numero = Number(input.question("Digite um número: "));

    if (numero > 0) {
        soma = soma + numero; 
    }

} while (numero !== 0);

console.log(`A soma dos números positivos é: ${soma}`);
