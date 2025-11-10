const frases = [ 
    "Um sorriso pode mudar o mundo!",
    "Nem tudo precisa ser perfeito, só feito!",
    "Você já venceu dias difíceis antes. Vai vencer esse também!",
    "Seja gentil com você enquanto você cresce!",
    "Respira. Ajusta a postura. Continua!",
    "Seu esforço está contando, mesmo que ainda não apareça!",
    "Crescer dói. Mas ficar no mesmo lugar dói mais."
  ];

const botao = document.querySelector('button');
const frase = document.querySelector('#frase');

function gerarFrase(){
    const indiceAleatorio = Math.floor(Math.random() * frases.length);
    frase.innerText = frases[indiceAleatorio];
};
botao.addEventListener('click', gerarFrase);