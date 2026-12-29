const visor = document.querySelector("#resultado");
const botoesNumericos = document.querySelectorAll(".numeros button");
const botoesOperacao = document.querySelectorAll("#operacoes button");
const igual = document.querySelector("#igual");
const apagar = document.querySelector("#apagar");
const limpar = document.querySelector("#limpar, #deletar"); // aceita os dois ids

let primeiro = null;
let operacao = "";
let novoNumero = true; // true = o próximo dígito começa um número novo

function calcular(a, b, op) {
  if (op === "+") return a + b;
  if (op === "-") return a - b;
  if (op === "*") return a * b;
  if (op === "/") return a / b;
}

function limparTudo() {
  visor.textContent = "0";
  primeiro = null;
  operacao = "";
  novoNumero = true;
}

// Faz a conta pendente. Retorna false se der erro.
function resolver() {
  const resultado = calcular(primeiro, Number(visor.textContent), operacao);

  if (!Number.isFinite(resultado)) {
    // divisão por zero
    limparTudo();
    visor.textContent = "Erro";
    return false;
  }

  primeiro = Number(resultado.toPrecision(12)); // corrige o 0.30000000000000004
  visor.textContent = primeiro;
  return true;
}

botoesNumericos.forEach(function (botao) {
  botao.addEventListener("click", function () {
    const valor = botao.textContent.trim();

    if (novoNumero) {
      visor.textContent = valor === "." ? "0." : valor;
      novoNumero = false;
    } else if (valor === ".") {
      if (!visor.textContent.includes(".")) visor.textContent += ".";
    } else if (visor.textContent === "0") {
      visor.textContent = valor;
    } else {
      visor.textContent += valor;
    }
  });
});

botoesOperacao.forEach(function (botao) {
  botao.addEventListener("click", function () {
    if (visor.textContent === "Erro") return;

    if (operacao !== "" && !novoNumero) {
      if (!resolver()) return; // conta em sequência: 2 + 3 + ...
    } else {
      primeiro = Number(visor.textContent);
    }

    operacao = botao.textContent.trim();
    novoNumero = true;
  });
});

igual.addEventListener("click", function () {
  if (operacao === "" || novoNumero) return; // nada para calcular

  if (resolver()) {
    operacao = "";
    novoNumero = true;
  }
});

apagar.addEventListener("click", function () {
  if (visor.textContent === "Erro") {
    limparTudo();
    return;
  }
  if (operacao !== "" && novoNumero) return;

  visor.textContent = visor.textContent.slice(0, -1);
  if (visor.textContent === "" || visor.textContent === "-")
    visor.textContent = "0";
  novoNumero = false;
});

limpar.addEventListener("click", limparTudo);

limparTudo();

// ---------------------------------------------------------

document.addEventListener("keydown", function (event) {

//     eventos para teclas numéricas

  botoesNumericos.forEach(function (botao) {

        if (botao.textContent === event.key) {
            botao.click();
        }

  });

//       eventos para operações

  botoesOperacao.forEach(function (op) {

    if(op.textContent === event.key){
        op.click();
    }
  })

  // eventos teclas especiais 

  if(event.key === 'Enter'){
    event.preventDefault();
    igual.click();
  }

  if(event.key === 'Escape'){
    limpar.click();
  }
  if(event.key === 'Backspace'){
    apagar.click();
  }

});
