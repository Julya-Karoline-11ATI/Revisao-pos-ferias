let input1 = document.getElementById('numero1');
let input2 = document.getElementById('numero2');
let botaoSomar = document.getElementById('botaoSomar');
let resultado = document.getElementById('resultado');

botaoSomar.addEventListener('click', () => {
  let valor1 = parseFloat(input1.value);
  let valor2 = parseFloat(input2.value);

  let soma = valor1 + valor2;
  resultado.textContent = soma;
});