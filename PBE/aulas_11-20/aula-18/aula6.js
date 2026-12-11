// Importa o módulo nativo para ler e escrever arquivos.
const fs = require('node:fs')
// Importa o módulo para montar caminhos de arquivos.
const path = require ('node:path');

// Monta o caminho completo de maquinas.json.
const lista = path.join(__dirname,'maquinas.json')

// Carrega o array de máquinas salvo no JSON.
function carregarDados(){
    if(!fs.existsSync(lista)) // Se o arquivo não existe...
    return []; // ...retorna uma lista vazia.
    const texto = fs.readFileSync(lista,'utf-8') // Lê o arquivo como texto.
    if(!texto.trim()) return [] // Arquivo vazio também vira lista vazia.
    return JSON.parse(texto) // Converte o JSON para array JavaScript.
}

// Salva o array atualizado no arquivo.
function salvarMaquinas(maquinas){
    fs.writeFileSync(lista,JSON.stringify(maquinas,null,2))
}

// Atualiza somente o status de uma máquina.
function atualizarStatus (id,novoStatus){
    const maquinas = carregarDados() // Carrega os dados atuais.
    const maquina = maquinas.find((m) => m.id === id) // Procura pelo ID.
    if (!maquina){ // Se não encontrou...
        console.warn(`[Aviso] Maquina com o ID ${id} nao foi encontrada`)
        return false // ...retorna falha.
    }
    const statusAnterior = maquina.status; // Guarda o valor antigo.
    maquina.status= novoStatus; // Substitui pelo novo status.
    salvarMaquinas(maquinas) // Grava a alteração no disco.
    console.log(`[Sucesso] maquina ID ${id} alterada: '${statusAnterior}'
        -> '${novoStatus}'`); // Mostra antes e depois.
    return true // Informa sucesso.
}

// Executa um teste: altera o status da máquina de ID 5.
console.log("=== Teste exercicio 6: Atualizar status ===");
atualizarStatus(5,"operacional")
