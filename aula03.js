//Segunda aula

// e1c1 = Entrada 1 do caso1
// e2c1 = Entrada 1 do caso 1
// re = Resultado esperado 

let e1c1 = 0, e2c1 = 0, re1 = 0;
let e1c2 = 1, e2c2 = 1, re2 = 1;

let pesos = [-1, -1];

let c = 1; //constante

let ajustes = 0, repeticoes = 0, quantidadeDeAjustesNecessarios = 0;

function trasnferencia(soma){
    if(soma <= 0){
        return 0;
    }
    return 1;
}

function soma(valores){
    resultado = 0;   

    valores.forEach(valor => {
        resultado += valor.entrada * valor.peso;        
    });

    return resultado;
}

function ajuste(valores){
    i = 0;
    
    valores.forEach(valor => {
        valores[i].peso = valor.peso + c * (valor.resultadoDesejado - valor.resultadoObtido) * valor.entrada;
        i++;
    });

    return valores;
}

function minhaFuncaoAbstrata(entradas, pesos, resultadoEsperado) {
    const resultadoSoma = entradas.reduce((acc, entrada, i) => acc + entrada * pesos[i], 0);
    const resultadoObtido = trasnferencia(resultadoSoma);

    if (resultadoObtido !== resultadoEsperado) {
        for (let i = 0; i < entradas.length; i++) {
           pesos[i] += c * (resultadoEsperado - resultadoObtido) * entradas[i];
        }
        return { pesos, ajusteRealizado: true };
    }
    return { pesos, ajusteRealizado: false };
}

function minhaFuncaoAbstrata(entradas, pesos, resultadoEsperado) {
    const valores = entradas.map((entrada, i) => ({
        entrada,
        peso: pesos[i]
    }));
    const resultadoSoma = soma(valores);

    const resultadoObtido = trasnferencia(resultadoSoma);

    if (resultadoObtido !== resultadoEsperado) {
        const valoresAjuste = entradas.map((entrada, i) => ({
            entrada,
            peso: pesos[i],
            resultadoDesejado: resultadoEsperado,
            resultadoObtido
        }));
        const novosValores = ajuste(valoresAjuste);
        const novosPesos = novosValores.map(v => v.peso);
        return { pesos: novosPesos, ajusteRealizado: true };
    }
    return { pesos, ajusteRealizado: false };
}

do{
    ajustes = 0;
    
    //caso 1
    resultado = minhaFuncaoAbstrata([e1c1, e2c1], pesos, re1);
    pesos = resultado.pesos;
   if( resultado.ajusteRealizado){
        ajustes++;
        quantidadeDeAjustesNecessarios++;
    }

    //caso 2
    resultado = minhaFuncaoAbstrata([e1c2, e2c2], pesos, re2);
    pesos = resultado.pesos;
   if(resultado.ajusteRealizado){
        ajustes++;
        quantidadeDeAjustesNecessarios++;
    }
    repeticoes++;

}while(ajustes != 0);

console.log("------------------------------------------------------------------------\n");
console.log("Pesos finais após o treinamento da rede é: " + pesos[0] + " e " + pesos[1]);
console.log("Quantidade de ajustes necessários: " + quantidadeDeAjustesNecessarios);
console.log("Quantidade de repetições: " + repeticoes);
console.log("\n");
console.log("------------------------------------------------------------------------\n");

