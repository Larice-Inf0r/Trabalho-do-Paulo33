
const API = "http://localhost:3000/animais";
let editandoId = null;

const nome = document.getElementById("nome");
const animalTipo = document.getElementById("animalTipo");
const racaEspecie = document.getElementById("racaEspecie");
const idade = document.getElementById("idade");
const sexo = document.getElementById("sexo");
const descricao = document.getElementById("descricao");
const vacinado = document.getElementById("vacinado");
const castrado = document.getElementById("castrado");

const salvarBtn = document.getElementById("salvarBtn");
const buscarBtn = document.getElementById("buscarBtn");
const listarBtn = document.getElementById("listarBtn");

const resultado = document.getElementById("resultado");
const buscaId = document.getElementById("buscaId");


salvarBtn.onclick = async () => {

  if (!nome.value || !animalTipo.value) {
    alert("Preencha nome e tipo!");
    return;
  }

  const dados = {
    nome: nome.value,
    animalTipo: animalTipo.value,
    racaEspecie: racaEspecie.value,
    idade: Number(idade.value),
    sexo: sexo.value,
    descricao: descricao.value,
    vacinado: vacinado.value,
    castrado: castrado.value
  };

  try {
    if (editandoId !== null) {
      await fetch(`${API}/${editandoId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados)
      });

      alert("Atualizado!");
      editandoId = null;

    } else {
      await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados)
      });

      alert("Cadastrado!");
    }

    limparCampos();
  

  } catch (erro) {
    console.error(erro);
    alert("Erro ao salvar!");
  }
};


async function listarAnimais() {
  try {
    const res = await fetch(API);
    const animais = await res.json(); 

    if (animais.length === 0) {
      resultado.innerHTML = "Nenhum animal cadastrado.";
      return;
    }

    resultado.innerHTML = animais.map(a => montarCard(a)).join("");
    adicionarEventos(animais);

  } catch (erro) {
    console.error(erro);
    resultado.innerHTML = "Erro ao carregar.";
  }
}

listarBtn.onclick = listarAnimais;


buscarBtn.onclick = async () => {

  const id = buscaId.value.trim();

  if (id === "" || isNaN(id)) {
    resultado.innerHTML = "Digite um ID válido.";
    return;
  }

  try {
    const res = await fetch(`${API}/${Number(id)}`);

    if (!res.ok) {
      resultado.innerHTML = "Animal não encontrado.";
      return;
    }

    const animal = await res.json();

    resultado.innerHTML = montarCard(animal);
    adicionarEventos([animal]);

  } catch (erro) {
    console.error(erro);
    resultado.innerHTML = "Erro ao buscar.";
  }
};

function montarCard(a) {
  return `
    <div class="item" data-id="${a.id}">
      <b>${a.nome}</b> (${a.animalTipo})<br>
      <b>Raça:</b> ${a.racaEspecie}<br>
      <b>Idade:</b> ${a.idade}<br>
      <b>Sexo:</b> ${a.sexo}<br>
      <b>Vacinado:</b> ${a.vacinado}<br>
      <b>Castrado:</b> ${a.castrado}<br>
      <b>Descrição:</b> ${a.descricao}<br>
      <small>ID: ${a.id}</small><br><br>

      <button class="btnEditar">Editar</button>
      <button class="btnExcluir">Excluir</button>
    </div>
  `;
}

function adicionarEventos(animais) {

  document.querySelectorAll(".btnExcluir").forEach(btn => {
    btn.onclick = async () => {

      const id = Number(btn.closest(".item").dataset.id);

      if (!confirm("Excluir?")) return;

      await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      listarAnimais();
    };
  });


  document.querySelectorAll(".btnEditar").forEach(btn => {
    btn.onclick = () => {

      const id = Number(btn.closest(".item").dataset.id);
      const animal = animais.find(a => a.id === id);

      if (!animal) return;

      editandoId = id;

      nome.value = animal.nome;
      animalTipo.value = animal.animalTipo;
      racaEspecie.value = animal.racaEspecie;
      idade.value = animal.idade;
      sexo.value = animal.sexo;
      descricao.value = animal.descricao;
      vacinado.value = animal.vacinado;
      castrado.value = animal.castrado;

      alert("Editando...");
    };
  });
}

function limparCampos() {
  document.querySelectorAll("input, textarea").forEach(e => e.value = "");
  document.querySelectorAll("select").forEach(e => e.selectedIndex = 0);
}