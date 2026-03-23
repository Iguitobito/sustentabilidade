// Primeiro, vamos 'pegar' o botão e a área de texto lá do HTML
const botao = document.getElementById('botao-dica');
const areaTexto = document.getElementById('texto-dica');

// Criamos uma lista (array) com algumas dicas sustentáveis
const dicas = [
    "Apague a luz ao sair de um cômodo! 💡",
    "Tome banhos mais curtos para economizar água! 🚿",
    "Separe o lixo reciclável do orgânico! ♻️",
    "Use uma garrafa de água reutilizável ao invés das de plástico! 💧",
    "Aproveite a luz do sol para estudar de dia! ☀️"
];

// Adicionamos um 'ouvinte' que espera o botão ser clicado
botao.addEventListener('click', function() {
    
    // Escolhe um número aleatório baseado na quantidade de dicas que temos
    const numeroSorteado = Math.floor(Math.random() * dicas.length);
    
    // Coloca a dica sorteada dentro do nosso parágrafo no HTML
    areaTexto.innerText = dicas[numeroSorteado];
    
    // Deixa o texto bonito, em negrito, verde e com margem
    areaTexto.style.color = "#2e7d32";
    areaTexto.style.fontWeight = "bold";
    areaTexto.style.marginTop = "15px";
    areaTexto.style.fontSize = "1.2em";
    
    // Efeito extra: o texto vai aparecer de forma animada
    areaTexto.style.opacity = 0;
    setTimeout(() => {
        areaTexto.style.transition = "opacity 0.5s ease-in";
        areaTexto.style.opacity = 1;
    }, 100);
});