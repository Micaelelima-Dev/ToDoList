
// Carregar as tarefas ao iniciar
document.addEventListener("DOMContentLoaded", carregarTarefas);

// Função para adicionar tarefa
function adicionarTarefa() {
    const tarefaInput = document.getElementById("tarefa-input");
    const listaTarefas = document.getElementById("lista-tarefas");

    if (tarefaInput.value.trim() === "") {
        alert("Digite uma tarefa!");
        return;
    }

    criarTarefaElement(tarefaInput.value);
    salvarTarefa(tarefaInput.value);
    tarefaInput.value = "";
}

// Função para criar o elemento da tarefa (reutilizável)
function criarTarefaElement(texto, concluida = false) {
    const listaTarefas = document.getElementById("lista-tarefas");
    const li = document.createElement("li");
    li.classList.add("tarefa");
    if (concluida) li.classList.add("completa");

    li.innerHTML = `
        <span class="texto-tarefa">${texto}</span>
        <div class="acoes">
            <button class="check" onclick="concluirTarefa(this)"><i class="fa-solid fa-check"></i></button>
            <button class="delete" onclick="removerTarefa(this)"><i class="fa-solid fa-trash"></i></button>
        </div>
    `;

    listaTarefas.appendChild(li);
}

// Função para remover tarefa
function removerTarefa(elemento) {
    const tarefa = elemento.parentElement.parentElement;
    const texto = tarefa.querySelector(".texto-tarefa").textContent;
    tarefa.classList.add("remover-animacao");

    setTimeout(() => {
        tarefa.remove();
        removerTarefaStorage(texto);
    }, 300);
}

// Função para concluir tarefa
function concluirTarefa(elemento) {
    const tarefa = elemento.parentElement.parentElement;
    tarefa.classList.toggle("completa");

    const texto = tarefa.querySelector(".texto-tarefa").textContent;
    atualizarTarefaStorage(texto, tarefa.classList.contains("completa"));
}

// 🚀 Funções para Local Storage
function salvarTarefa(texto) {
    let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
    tarefas.push({ texto: texto, concluida: false });
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function removerTarefaStorage(texto) {
    let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
    tarefas = tarefas.filter(tarefa => tarefa.texto !== texto);
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function atualizarTarefaStorage(texto, concluida) {
    let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
    tarefas = tarefas.map(tarefa => {
        if (tarefa.texto === texto) {
            return { texto: tarefa.texto, concluida: concluida };
        }
        return tarefa;
    });
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

// Função para carregar as tarefas salvas
function carregarTarefas() {
    const tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
    tarefas.forEach(tarefa => criarTarefaElement(tarefa.texto, tarefa.concluida));
}