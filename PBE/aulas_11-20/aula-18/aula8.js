// Importa os módulos para manipular arquivos e caminhos.
const fs = require("node:fs");
const path = require("node:path");
// Define o caminho de maquinas.json.
const lista = path.join(__dirname, "maquinas.json");

// Carrega o JSON e transforma seu conteúdo em array JavaScript.
function carregarDados() {
    if (!fs.existsSync(lista)) return []; // Arquivo inexistente: lista vazia.
    const texto = fs.readFileSync(lista, "utf-8"); // Leitura como texto.
    if (!texto.trim()) return []; // Texto vazio: lista vazia.
    return JSON.parse(texto); // Texto JSON: array JavaScript.
}

// Salva no arquivo a lista recebida.
function salvarMaquinas(maquinas) {
    fs.writeFileSync(
        lista,
        JSON.stringify(maquinas, null, 2) // Formata o JSON com 2 espaços.
    );
}

// Exclui uma máquina pelo ID.
function removerMaquinas(id) {
    const maquinas = carregarDados(); // Carrega os registros atuais.
    // Procura a posição da máquina no array.
    const indice = maquinas.findIndex((m) => m.id === id);

    if (indice === -1) { // -1 significa que o ID não foi encontrado.
        console.warn(
            `[AVISO] Nenhuma maquina encontrada com o ID ${id}. Nada a ser removido`
        );
        return false; // Informa que nada foi excluído.
    }

    // splice remove 1 item a partir do índice encontrado.
    // A desestruturação captura o registro que foi removido.
    const [maquinaRemovida] = maquinas.splice(indice, 1);
    salvarMaquinas(maquinas); // Salva a lista sem o registro removido.

    console.log(
        `[SUCESSO] Maquina '${maquinaRemovida.nome}' (ID: ${maquinaRemovida.id}) foi excluida`
    );
    return true; // Informa que a exclusão foi concluída.
}

// Executa o teste de exclusão da máquina de ID 5.
console.log("Teste - Remover Maquina");
removerMaquinas(5);
