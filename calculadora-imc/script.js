const botaoCalcular = document.querySelector('.botao_calcular');
botaoCalcular.addEventListener('click', calcularImc);

function calcularImc() {
    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);
    const resultadoElement = document.getElementById("resultado");

    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        resultadoElement.innerHTML = "Por favor, insira valores válidos para peso e altura.";
    
        return; 
    }

    const imc = (peso / (altura * altura)).toFixed(2);

    let classificacao = '';

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc >= 18.5 && imc <= 24.9) {
        classificacao = "Peso normal";
    } else if (imc > 24.9 && imc < 30) {
        classificacao = "Sobrepeso";
    } else {
        classificacao = "Obesidade";
    }

 
    resultadoElement.innerHTML = `Seu IMC é de ${imc} ➡️ ${classificacao}`;
}