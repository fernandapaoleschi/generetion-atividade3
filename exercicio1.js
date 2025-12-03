const input = require("readline-sync");

let n1 = Number(input.question("Digite um número (ele precisa ser menor do que o segundo): "));
let n2 = Number(input.question("Digite o segundo número: "));

if (n1 >= n2){
    console.log("Intervalo inválido!");
    process.exit();
}

for (let i = n1; i <= n2; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log(`No Intervalo entre ${n1} e ${n2}:`)
        console.log(`${i} é múltiplo de 3 e 5`);
    }
}
