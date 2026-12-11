// Importa o módulo usado para escrever arquivos.
const fs = require('node:fs');
// Importa o módulo usado para montar caminhos.
const path = require('node:path');

// Define o caminho completo do arquivo JSON.
const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json');

// Converte um array de máquinas para JSON e salva no disco.
function salvarMaquinas(maquinas) {
    // JSON.stringify transforma os dados em texto; 2 organiza a indentação.
    const jsonTexto = JSON.stringify(maquinas, null, 2);
    // writeFileSync grava o texto e substitui o conteúdo anterior.
    fs.writeFileSync(CAMINHO_ARQUIVO, jsonTexto, 'utf-8');
    console.log("Base de dados atualizada no disco com sucesso.");
}

// Dados de exemplo para iniciar uma gravação.
const dadosIniciais = [
    {id: 1, nome: "Torno CNC", setor: "Usinagem", status: "operacional"},
    {id: 2, nome: "Fresadora Ferramenteira", setor: "Usinagem", status: "manutecao"},
    {id: 3, nome: "Prensa 50T", setor: "Estamparia", status: "operacional"}
]

// A chamada está comentada, portanto não é executada.
// Se descomentada, substituirá maquinas.json pelos dados iniciais.
// salvarMaquinas(dadosIniciais);

// Exporta a função para outros arquivos.
module.exports = {
    salvarMaquinas
}
