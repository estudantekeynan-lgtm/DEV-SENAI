// Importa aula1 para reutilizar a função carregarDados().
const busca = require('./aula1')

// Procura e retorna uma máquina pelo seu identificador.
function buscarPorId(maquinas, id) {
    // find percorre o array e para na primeira máquina com o ID informado.
    // m representa uma máquina individual durante a busca.
    const encontrada = maquinas.find((m) => m.id === id);
    // Se não encontrar, retorna null usando o operador de coalescência ??.
    return encontrada ?? null;
}

// Carrega a lista de máquinas do arquivo JSON.
const lista = busca.carregarDados();

// Testa a busca de uma máquina existente.
const busca1 = buscarPorId(lista, 2);
// O operador ternário mostra o nome ou uma mensagem de não encontrado.
console.log("Busca ID 2:", busca1 ? busca1.nome : "Maquina nao encontrada.");

// Testa a busca de um ID que não existe.
const busca2 = buscarPorId(lista, 99);
console.log("Busca ID 99:", busca2 ? busca2.nome : "Maquina nao encontrada.");
