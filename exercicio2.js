const input = require("readline-sync");

let idade = Number(input.question("Digite uma idade: "));

let menores21 = 0;
let maiores50 = 0;

while (idade >= 0) {
    // processa
    idade = Number(input.question("Digite outra idade: "));
    if (idade < 21) {
    menores21++;
}

if (idade > 50) {
    maiores50++;
}

}
console.log(`Total de pessoas menores de 21 anos: ${menores21}`);
console.log(`Total de pessoas maiores de 50 anos: ${maiores50}`);
