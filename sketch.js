let player;
let casas = [];
let desafios = [];
let jogoAtivo = false;
let indiceDesafio = -1;
let pontuacao = 0;
let mensagem = "";
let fimDeJogo = false;

function setup() {
  let canvas = createCanvas(900, 400);
  canvas.parent("game-container");

  player = { x: 50, y: 300, pos: 0 };

  // Criar casas do tabuleiro
  for (let i = 0; i < 10; i++) {
    casas.push({ x: 80 * i + 50, y: 300 });
  }

  // Lista de 10 desafios sobre sustentabilidade
  desafios = [
    {
      pergunta: "Você terminou de escovar os dentes. O que faz?",
      opcoes: ["Deixa a torneira aberta", "Fecha a torneira"],
      correta: 1,
      dica: "Fechar a torneira economiza até 12 litros de água por minuto!"
    },
    {
      pergunta: "Você vai jogar fora uma garrafa plástica. O que faz?",
      opcoes: ["Joga no lixo comum", "Separa para reciclagem"],
      correta: 1,
      dica: "Reciclar plásticos reduz a poluição dos oceanos!"
    },
    {
      pergunta: "Está quente e você vai sair. Qual transporte escolhe?",
      opcoes: ["Carro sozinho", "Bicicleta ou transporte público"],
      correta: 1,
      dica: "Usar transporte coletivo ou bicicleta diminui o CO₂!"
    },
    {
      pergunta: "Sobrou comida no prato. O que fazer?",
      opcoes: ["Jogar fora", "Guardar para depois ou doar"],
      correta: 1,
      dica: "Evitar desperdício reduz o impacto ambiental e ajuda pessoas!"
    },
    {
      pergunta: "Você vê uma torneira pingando na escola. O que faz?",
      opcoes: ["Ignora", "Avisa alguém para consertar"],
      correta: 1,
      dica: "Cada gota conta! Consertar vazamentos economiza muita água."
    },
    {
      pergunta: "Sua casa tem muito sol. Qual ação ajuda o planeta?",
      opcoes: ["Usar painéis solares", "Usar lâmpadas incandescentes"],
      correta: 0,
      dica: "Painéis solares geram energia limpa e reduzem a conta de luz!"
    },
    {
      pergunta: "Você vai comprar uma roupa nova. O que é melhor?",
      opcoes: ["Comprar várias roupas baratas", "Comprar uma durável e de qualidade"],
      correta: 1,
      dica: "Menos consumo = menos lixo têxtil e menos poluição!"
    },
    {
      pergunta: "Você quer plantar algo na escola. O que faz?",
      opcoes: ["Cria uma horta comunitária", "Planta em área proibida"],
      correta: 0,
      dica: "Hortas comunitárias ensinam sustentabilidade e alimentam todos!"
    },
    {
      pergunta: "Na hora de imprimir um trabalho, você...",
      opcoes: ["Imprime várias cópias", "Evita imprimir e usa formato digital"],
      correta: 1,
      dica: "Evitar impressões desnecessárias economiza papel e árvores!"
    },
    {
      pergunta: "Você vê lixo na rua. O que faz?",
      opcoes: ["Ignora e passa reto", "Recolhe e joga no lixo certo"],
      correta: 1,
      dica: "Cada ação conta — manter as ruas limpas ajuda o meio ambiente!"
    }
  ];

  document.getElementById("startButton").addEventListener("click", iniciarJogo);
}

function draw() {
  background("#d8f3dc");

  if (!jogoAtivo && !fimDeJogo) {
    textSize(20);
    fill("#2b9348");
    textAlign(CENTER);
    text("Clique em 'Jogar' para começar sua jornada!", width / 2, height / 2);
    return;
  }

  // Tabuleiro
  for (let i = 0; i < casas.length; i++) {
    fill("#95d5b2");
    rect(casas[i].x, casas[i].y, 50, 50, 10);
  }

  // Jogador
  fill("#2b9348");
  ellipse(player.x, player.y - 20, 30, 30);

  fill("#2b9348");
  textSize(18);
  textAlign(LEFT);
  text(`Pontuação: ${pontuacao}`, 700, 30);

  textSize(16);
  fill(0);
  textAlign(LEFT);
  text(mensagem, 50, 80, 800);

  if (indiceDesafio >= 0 && indiceDesafio < desafios.length) {
    mostrarDesafio();
  }

  if (fimDeJogo) {
    mostrarMensagemFinal();
  }
}

function iniciarJogo() {
  jogoAtivo = true;
  fimDeJogo = false;
  indiceDesafio = 0;
  pontuacao = 0;
  mensagem = "";
  player.pos = 0;
  player.x = 50;
}

function mostrarDesafio() {
  let d = desafios[indiceDesafio];
  fill(255);
  rect(100, 100, 700, 150, 10);
  fill(0);
  textSize(16);
  textAlign(LEFT);
  text(d.pergunta, 120, 130);

  for (let i = 0; i < d.opcoes.length; i++) {
    let y = 160 + i * 30;
    fill("#2b9348");
    rect(120, y, 660, 25, 5);
    fill(255);
    text(d.opcoes[i], 130, y + 18);
  }
}

function mousePressed() {
  if (!jogoAtivo || indiceDesafio < 0 || fimDeJogo) return;

  let d = desafios[indiceDesafio];
  for (let i = 0; i < d.opcoes.length; i++) {
    let y = 160 + i * 30;
    if (mouseX > 120 && mouseX < 780 && mouseY > y && mouseY < y + 25) {
      if (i === d.correta) {
        pontuacao += 10;
        mensagem = "Correto! 🌱 " + d.dica;
      } else {
        mensagem = "Ops! 😬 " + d.dica;
      }
      avancar();
    }
  }
}

function avancar() {
  player.pos++;
  player.x += 80;

  indiceDesafio++;
  if (indiceDesafio >= desafios.length) {
    jogoAtivo = false;
    fimDeJogo = true;
  }
}

function mostrarMensagemFinal() {
  fill(255);
  rect(100, 100, 700, 180, 10);
  fill("#2b9348");
  textSize(20);
  textAlign(CENTER);
  text(`Fim da jornada! 🌿 Sua pontuação: ${pontuacao} pontos`, width / 2, 150);
  fill(0);
  textSize(16);
  text(
    "Parabéns por completar a Jornada por um Mundo Sustentável!\n" +
    "Cada escolha conta — continue aplicando o que aprendeu na sua vida.\n" +
    "Pequenas atitudes geram grandes mudanças para o planeta! 💚🌎",
    width / 2,
    190
  );
}


