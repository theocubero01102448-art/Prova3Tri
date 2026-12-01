let quantidade = 2;
let atraso = 1;

if (quantidade >= 3 && atraso <= 0) {
    console.log(`Você não pode alugar mais livros, você já tem ${quantidade} livros.`);
} else if (quantidade < 3 && atraso > 0) {
    console.log(`Você não pode alugar mais livros, você tem um total de atraso de ${atraso} dias.`);
} else if (quantidade >= 3 && atraso > 0) {
    console.log(`Você não pode alugar mais livros, você tem um total de atraso de ${atraso} dias e você já tem ${quantidade} livros.`);
} else {
    console.log("Você pode alugar mais livros.");
}


