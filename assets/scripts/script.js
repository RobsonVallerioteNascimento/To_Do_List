
/**
 * Lista de Tarefas
 * [X] Saber quando o botão foi cliado
 * [X] Pegar o texto dentro do Input
 * [X] Colocar esse texto na tela
 * [ ] Deletar a tarefa da tela (Quando eu clicar no X)
 */

function adicionarTarefa() {
    let tarefa = document.querySelector("#tarefa");
    let lista = document.querySelector("#lista");
    let item = document.createElement("li");
    
    item.innerHTML = tarefa.value + "<span onclick='excluirTarefa(this)'>❌</span>";
    lista.appendChild(item);
    tarefa.value = "";

    console.log(item);
}

function excluirTarefa(itemLista) {
    itemLista.parentElement.remove();
}