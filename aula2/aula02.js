
//Primeira aula
function limiteRapido(soma){
    if(soma <= 0){
        return -1;
    }
    return 1;

}

function rampa(soma){
    if(soma < 0){
        return 0;
    }
    if(soma >= 0 && soma <= 1){
        return soma;
    }
    if(soma > 1){
        return 1;
    }
}

function sigmoide(soma){
    if(soma >= 0){
       return 1-(1/(1+soma));
    }
    return -1+(1/(1-soma));
}

function soma(entrada1, peso1){
    return (entrada1 * peso1);
}

pesoNeuronio1 = 1;
pesoNeuronio2 = -2;

entrada = 0;

resultadoSoma = soma(entrada, pesoNeuronio1);

saida1 = limiteRapido( resultadoSoma);
saida2 = rampa(resultadoSoma);
saida3 = sigmoide(resultadoSoma);

console.log("LimiteRapido(LR) - Primeiro numero - " + saida1);
console.log("FunçãoRampa(FR) - Primeiro numero - " + saida2);
console.log("Sigmoide(SG) - Primeiro numero - " + saida3);

entradaLimiteRapido = saida1;
entradaFuncaoRampa = saida2;
entradaSigmoide = saida3;

resultadoSomaLimiteRapido = soma(entradaLimiteRapido, pesoNeuronio2);
resultadoSomaFuncaoRampa = soma(entradaFuncaoRampa, pesoNeuronio2);
resultadoSomaSigmoide = soma(entradaSigmoide, pesoNeuronio2);

resultadoLimiteRapido = limiteRapido( resultadoSomaLimiteRapido);
resultadoFuncaoRampa = rampa( resultadoSomaFuncaoRampa);
resultadoSigmoide = sigmoide( resultadoSomaSigmoide);

console.log("\n");
console.log("___________________________________________");
console.log("\n");

console.log("LimiteRapido(LR) - Primeiro numero - " + resultadoLimiteRapido);
console.log("FunçãoRampa(FR) - Primeiro numero - " + resultadoFuncaoRampa);
console.log("Sigmoide(SG) - Primeiro numero - " + resultadoSigmoide);