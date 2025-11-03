// 1. Seleciona os elementos do HTML
const pedraBtn = document.getElementById('pedra');
const papelBtn = document.getElementById('papel');
const tesouraBtn = document.getElementById('tesoura');
const resultadoDiv = document.getElementById('resultado');

// 2. Define as opções do jogo
const opcoes = ['pedra', 'papel', 'tesoura'];

// 3. Adiciona "ouvintes" de evento de clique para cada botão
pedraBtn.addEventListener('click', () => {
    jogar('pedra');
});

papelBtn.addEventListener('click', () => {
    jogar('papel');
});

tesouraBtn.addEventListener('click', () => {
    jogar('tesoura');
});

// 4. Função principal do jogo
function jogar(escolhaUsuario) {
    // 4.1. Gera a escolha do computador
    const escolhaComputador = getEscolhaComputador();
    
    // 4.2. Determina o vencedor
    const vencedor = determinarVencedor(escolhaUsuario, escolhaComputador);

    // 4.3. Exibe o resultado
    mostrarResultado(escolhaUsuario, escolhaComputador, vencedor);
}

// 5. Função para gerar a escolha aleatória do computador
function getEscolhaComputador() {
    const indiceAleatorio = Math.floor(Math.random() * 3); // Gera 0, 1 ou 2
    return opcoes[indiceAleatorio];
}

// 6. Função para determinar o vencedor
function determinarVencedor(usuario, computador) {
    if (usuario === computador) {
        return 'empate';
    }

    // Condições de vitória do usuário
    if (
        (usuario === 'pedra' && computador === 'tesoura') ||
        (usuario === 'papel' && computador === 'pedra') ||
        (usuario === 'tesoura' && computador === 'papel')
    ) {
        return 'usuario';
    }

    // Se não empatou e o usuário não venceu, o computador venceu
    return 'computador';
}

// 7. Função para formatar e exibir o resultado na tela
function mostrarResultado(usuario, computador, vencedor) {
    // Limpa o conteúdo anterior
    resultadoDiv.innerHTML = ''; 

    // Adiciona os novos resultados
    const pUsuario = document.createElement('p');
    pUsuario.textContent = `Você escolheu: ${traduzirEscolha(usuario)}`;
    
    const pComputador = document.createElement('p');
    pComputador.textContent = `Computador escolheu: ${traduzirEscolha(computador)}`;

    const pResultado = document.createElement('p');

    if (vencedor === 'empate') {
        pResultado.textContent = "Deu empate!";
        pResultado.className = 'empate';
    } else if (vencedor === 'usuario') {
        pResultado.textContent = "Você venceu! 🎉";
        pResultado.className = 'vitoria';
    } else {
        pResultado.textContent = "Você perdeu! 😢";
        pResultado.className = 'derrota';
    }

    resultadoDiv.appendChild(pUsuario);
    resultadoDiv.appendChild(pComputador);
    resultadoDiv.appendChild(pResultado);
}

// Função bônus para formatar a saída com a primeira letra maiúscula e emoji
function traduzirEscolha(escolha) {
    if (escolha === 'pedra') return 'Pedra ✊';
    if (escolha === 'papel') return 'Papel ✋';
    if (escolha === 'tesoura') return 'Tesoura ✌️';
}