let dados = [];

function criarBoxes(containerId, quantidade) {
  let container = document.getElementById(containerId);

  for (let i = 0; i < quantidade; i++) {
    let box = document.createElement("div");

    box.className = "box";

    box.onclick = () => {
      box.classList.toggle("ativo");
      salvarFicha(); // salva ao marcar
    };

    container.appendChild(box);
  }
}

criarBoxes("sustos", 5);
criarBoxes("armadilhas", 5);

function adicionarDado() {
  let valor = 6;

  let dado = document.createElement("div");
  dado.className = "dado";

  let numero = document.createElement("span");
  numero.innerText = valor;

  dado.appendChild(numero);

  dado.onclick = () => {
    dado.classList.toggle("selecionado");
    salvarFicha(); // salva seleção
  };

  document.getElementById("dados").appendChild(dado);

  salvarFicha(); // salva pilha
}

function rolarSelecionados() {
  let selecionados = document.querySelectorAll(".dado.selecionado");

  let resultadoDiv = document.getElementById("resultado");

  resultadoDiv.innerHTML = "";

  selecionados.forEach((dado) => {
    let r = Math.floor(Math.random() * 6) + 1;

    dado.querySelector("span").innerText = r;

    let dadoResultado = document.createElement("div");
    dadoResultado.className = "resultado-dado";
    dadoResultado.innerText = r;

    resultadoDiv.appendChild(dadoResultado);
  });

  salvarFicha(); // salva novos valores
}

function mudarValor(id, valor) {
  let el = document.getElementById(id);

  let atual = parseInt(el.innerText);

  atual += valor;

  if (atual < 0) atual = 0;

  el.innerText = atual;

  salvarFicha(); // salva número
}

function descartarDados() {
  let selecionados = document.querySelectorAll(".dado.selecionado");

  selecionados.forEach((dado) => {
    dado.remove();
  });

  salvarFicha(); // salva pilha
}

function salvarFicha() {
  const dados = {};

  // inputs
  document.querySelectorAll("input, textarea").forEach((campo, i) => {
    dados["campo_" + i] = campo.value;
  });

  // sustos marcados
  dados.sustos = [];
  document.querySelectorAll("#sustos .box").forEach((q, i) => {
    if (q.classList.contains("ativo")) {
      dados.sustos.push(i);
    }
  });

  // armadilhas
  dados.armadilhas = [];
  document.querySelectorAll("#armadilhas .box").forEach((q, i) => {
    if (q.classList.contains("ativo")) {
      dados.armadilhas.push(i);
    }
  });

  // pilha de dados
  dados.pilha = [];
  document.querySelectorAll("#dados .dado span").forEach((d) => {
    dados.pilha.push(d.innerText);
  });
  dados.brutalidade = document.getElementById("brutalidade").innerText;
  dados.horror = document.getElementById("horror").innerText;
  dados.fuga = document.getElementById("fuga").innerText;
  localStorage.setItem("fichaAssassino", JSON.stringify(dados));
}

document.querySelectorAll("input, textarea").forEach((campo) => {
  campo.addEventListener("input", salvarFicha);
});
window.onload = function () {
  let dadosSalvos = JSON.parse(localStorage.getItem("fichaAssassino"));

  if (!dadosSalvos) return;
  if (dadosSalvos.brutalidade)
    document.getElementById("brutalidade").innerText = dadosSalvos.brutalidade;

  if (dadosSalvos.horror)
    document.getElementById("horror").innerText = dadosSalvos.horror;

  if (dadosSalvos.fuga)
    document.getElementById("fuga").innerText = dadosSalvos.fuga;
  // carregar inputs
  document.querySelectorAll("input, textarea").forEach((campo, i) => {
    if (dadosSalvos["campo_" + i]) {
      campo.value = dadosSalvos["campo_" + i];
    }
  });

  // carregar sustos
  if (dadosSalvos.sustos) {
    dadosSalvos.sustos.forEach((i) => {
      document.querySelectorAll("#sustos .box")[i].classList.add("ativo");
    });
  }

  // carregar armadilhas
  if (dadosSalvos.armadilhas) {
    dadosSalvos.armadilhas.forEach((i) => {
      document.querySelectorAll("#armadilhas .box")[i].classList.add("ativo");
    });
  }

  // carregar dados
  if (dadosSalvos.pilha) {
    dadosSalvos.pilha.forEach((valor) => {
      adicionarDado(valor);
    });
  }
};
