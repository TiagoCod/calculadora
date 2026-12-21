
const visor = document.querySelector('#resultado');
const botoesNumericos = document.querySelector('.numeros');
const botoes = document.querySelectorAll('.numeros button');
const apagar = document.querySelector('#apagar');
const mais = document.querySelector('#mais');
const menos = document.querySelector('#menos');
const multi = document.querySelector('#multi');
const divisao = document.querySelector('#divisao');
const igual = document.querySelector('#igual');
const deletar = document.querySelector('#deletar');

//-----------------------------------------------------------

let primeiro = null;
let segundo = null;
let operacao = '';
let novoNumero = false;

mais.addEventListener('click', function() {
    if(operacao === ''){
        primeiro = Number(visor.textContent);
        operacao = '+';
        visor.textContent = '0';
    }else{
        if(novoNumero != true){
            segundo = Number(visor.textContent);
            visor.textContent = primeiro + segundo;
            novoNumero = true;
            primeiro = Number(visor.textContent);
            segundo = null;
            console.log(primeiro, segundo);
        }else{
            console.log(primeiro, segundo);
            visor.textContent = '0';
            segundo = Number(visor.textContent);
            novoNumero = false;
        }
        
    }

    
});

menos.addEventListener('click', function() {

    if(operacao === ''){
        primeiro = Number(visor.textContent);
        operacao = '-';
        visor.textContent = '0';
    }else{
        if(novoNumero != true){
            segundo = Number(visor.textContent);
            visor.textContent = primeiro - segundo;
            novoNumero = true;
            primeiro = Number(visor.textContent);
            segundo = null;
            console.log(primeiro, segundo);
        }else{
            console.log(primeiro, segundo);
            visor.textContent = '0';
            segundo = Number(visor.textContent);
            novoNumero = false;
        }
        

    };
});

multi.addEventListener('click', function() {

    if(operacao === ''){
        primeiro = Number(visor.textContent);
        operacao = '*';
        visor.textContent = '0';
    }else{
        if(novoNumero != true){
            segundo = Number(visor.textContent);
            visor.textContent = primeiro * segundo;
            novoNumero = true;
            primeiro = Number(visor.textContent);
            segundo = null;
            console.log(primeiro, segundo);
        }else{
            console.log(primeiro, segundo);
            visor.textContent = '0';
            segundo = Number(visor.textContent);
            novoNumero = false;
        }

};

});

divisao.addEventListener('click', function() {
    if(operacao === ''){
        primeiro = Number(visor.textContent);
        operacao = '/';
        visor.textContent = '0';
    }else{
        if(novoNumero != true){
            segundo = Number(visor.textContent);
            visor.textContent = primeiro / segundo;
            novoNumero = true;
            primeiro = Number(visor.textContent);
            segundo = null;
            console.log(primeiro, segundo);
        }else{
            console.log(primeiro, segundo);
            visor.textContent = '0';
            segundo = Number(visor.textContent);
            novoNumero = false;
        }

};
   
});


//-----------------------------------------------------------

var resultadoExibido = false;

igual.addEventListener('click', function() {
    segundo = Number(visor.textContent);


    if (operacao === '+') {
        visor.textContent = primeiro + segundo;
       
    } else if (operacao === '-') {
        visor.textContent = primeiro - segundo;
        
    } else if (operacao === '*') {
        visor.textContent = primeiro * segundo;
       
    } else if (operacao === '/') {
        if (segundo === 0) {
            visor.textContent = 'Erro';
            operacao = '';
            primeiro = null;
            return;
        } else {
            visor.textContent = primeiro / segundo;
           
        }

    }

    primeiro = Number(visor.textContent);
    operacao = '';
   resultadoExibido = true;

});

 


//-----------------------------------------------------------

visor.textContent = '0';


botoes.forEach(function(botao) {
    botao.addEventListener('click', function() {
        let valor = botao.textContent;
        

        // Impede digitação enquanto o visor mostra um erro
        if (visor.textContent === 'Erro') {
            visor.textContent = '0';
        }

        // Trata o ponto decimal

        if (resultadoExibido === true) {
                visor.textContent = 0;
                resultadoExibido = false;
                if(valor === '.'){
                    visor.textContent += valor;
                }else{
                    visor.textContent = valor;
                }
            }else{

                if (valor === '.') {
            if (!visor.textContent.includes('.')) {
                visor.textContent += '.';
            }
            
        } else {
            // Trata os números
             if (visor.textContent === '0') {
                visor.textContent = valor;
            } else {
                if(novoNumero === true){
                    visor.textContent = '0';

                    if(visor.textContent === '0'){
                        visor.textContent = valor;
                    }else{
                        visor.textContent += valor;
                    }
                    
                    
                }else{
                    visor.textContent += valor;
                }
                
                
                
            }
        }
    }

    });
});

//-----------------------------------------------------------

apagar.addEventListener('click', function() {
    if (visor.textContent === 'Erro') {
        visor.textContent = '0';
    } else if (visor.textContent.trim().length > 1) {
        visor.textContent = visor.textContent.slice(0, -1);
    } else {
        visor.textContent = '0';
    }
});

//-----------------------------------------------------------

deletar.addEventListener('click', function() {
    visor.textContent = 0;
    primeiro = null;
    segundo = null;
    operacao = '';
    resultadoExibido = false;
});
