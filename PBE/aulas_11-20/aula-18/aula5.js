// Importa o módulo para ler e escrever arquivos.
const fs = require('node:fs');
// Importa o módulo para montar caminhos.
const path = require('node:path');
// Importa a função de gravação criada em aula4.js.
const {salvarMaquinas} = require('./aula4')

// Guarda o caminho do arquivo de máquinas.
const lista = path.join(__dirname, 'maquinas.json');

// Lê o JSON e retorna um array JavaScript.
function carregarDados() {
    if (!fs.existsSync(lista)) { // Se o arquivo não existe...
        return []; // ...retorna uma lista vazia.
    }
    const texto = fs.readFileSync(lista, 'utf-8'); // Lê o arquivo como texto.
    if (!texto.trim()) { // Se o texto estiver vazio...
        return []; // ...não há máquinas para carregar.
    }
    return JSON.parse(texto); // Converte JSON em dados JavaScript.
}

// Adiciona uma máquina somente quando seu ID ainda não existe.
function adicionarMaquinaComValidacao(novaMaquina) {
    const maquinas = carregarDados(); // Carrega a lista atual.

    // some retorna true se encontrar pelo menos um ID igual.
    const idJaExiste = maquinas.some((m) => m.id === novaMaquina.id);

    if(idJaExiste) { // Se o ID já estiver cadastrado...
        console.error(`[Erro] Operacao cancelada: Ja existe uma maquina com o ID ${novaMaquina.id}.`)
        return false; // ...cancela e informa falha.
    }
    maquinas.push(novaMaquina); // Adiciona o novo objeto ao array.
    salvarMaquinas(maquinas); // Salva o array atualizado no JSON.
    console.log(`[SUCESSO] Maquina '${novaMaquina.nome}' adicionada com sucesso!`);
    return true; // Informa que a operação deu certo.
}

// Teste: deve falhar, pois o ID 1 já existe.
adicionarMaquinaComValidacao({ id: 1, nome: "Torno", setor: "Usinagem", status: "operacional"});
// Teste: deve salvar, pois o ID 5 é novo.
adicionarMaquinaComValidacao({ id: 5, nome: "Guilhotina", setor: "Hidraulica", status: "operacional"});
