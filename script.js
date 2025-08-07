
const listaTarefas = document.getElementById("listaTarefas");
const input = document.getElementById("entradaTarefa");
const btnTodas = document.getElementById("btn-todas");
const btnPendentes = document.getElementById("btn-pendentes");
const btnConcluidas = document.getElementById("btn-concluidas");
let filtroAtual;

function adicionarTarefa() {
    const li = document.createElement("li");
    const btn = document.createElement("button");

    btn.innerText = "Remover";
    btn.classList.add("btn", "btn-danger");
    btn.style.float = "right";
    btn.addEventListener('click', () => {
        listaTarefas.removeChild(li);
    })

    li.innerText = input.value;
    li.classList.add("list-group-item")
    li.style.cursor = "pointer";
    li.appendChild(btn);

    li.addEventListener('click', () => {
        if(li.classList.contains("concluida")) {
            li.classList.remove("concluida")
        } else {
            li.classList.add("concluida")
        }
    })

    listaTarefas.appendChild(li);
}

function atualizarLista() {
    let length = listaTarefas.getElementsByClassName("list-group-item").length;
    for(let i = 0; i < length; i++) {
        const element = listaTarefas
            .getElementsByClassName("list-group-item")
            .item(i);

        if(filtroAtual == "pendentes") {
            btnTodas.classList.remove("active");
            btnConcluidas.classList.remove("active");
            btnPendentes.classList.add("active");
            element.style.display = element.classList.contains("concluida") ? "none" : "block";
        }else if(filtroAtual == "concluidas") {
            btnTodas.classList.remove("active");
            btnConcluidas.classList.add("active");
            btnPendentes.classList.remove("active");
            element.style.display = element.classList.contains("concluida") ? "block" : "none";
        }else {
            btnTodas.classList.add("active");
            btnConcluidas.classList.remove("active");
            btnPendentes.classList.remove("active");
            element.style.display = "block";
        }
    }
}

function limparConcluidas() {
    while(true) {
        const concluidas = document
        .getElementsByClassName("concluida");

        if(concluidas.length > 0) {
            listaTarefas.removeChild(concluidas.item(0));
        } else {
            return;
        }
    }
}