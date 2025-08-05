let listaDeNumeroorteados = [];
let numeroLimite = 100;
let numeroSecreto =  gerarNumeroAlatorio();
let tentativas = 1;

function exibirTextonatela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}

function exbirMensagemIncial() {
    exibirTextonatela('h1', 'jogo do numero secreto');
    exibirTextonatela('p', 'escolha um numero entre 1 e 100');
}

exibirTextonatela('h1', 'jogo do numero secreto ');
exibirTextonatela('p', 'escolha um numero entre 1 e 100');

function verificarChute() {
    let chute = document.querySelector('input').value;
    
    if (chute == numeroSecreto) {
        exibirTextonatela('h1', 'Acertou');
        let palavarsTentartivas = tentativas > 1 ? 'tentativas' : 'tentativas';
        let mensagemTentativas = `Você descubriu o numero secreto com ${tentativas} ${palavarsTentartivas}!`
        exibirTextonatela('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else 
        if (chute > numeroSecreto) {
        exibirTextonatela('p', 'O número secreto é menor');
    } else {
        exibirTextonatela('p', 'O número secreto é maior');
    }
    tentativas++;
    LimparCampo();
}
function gerarNumeroAlatorio() {
    return parseInt(Math.random() * 100 + 1);
}

function LimparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAlatorio();
    LimparCampo();
    tentativas = 1;
    exbirMensagemIncial();
    document.getElementById('reiniciar').setAttribute('disabled', true)
}