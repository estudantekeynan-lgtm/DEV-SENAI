// Importa os módulos de arquivos e caminhos.
const fs = require('node:fs')
const path = require ('node:path');
// Define o caminho de maquinas.json.
const lista = path.join(__dirname,'maquinas.json')

// Lê o JSON e devolve seus dados como array JavaScript.
function carregarDados(){
    if(!fs.existsSync(lista)) return []; // Sem arquivo, retorna lista vazia.
    const texto = fs.readFileSync(lista,'utf-8') // Lê o texto.
    if(!texto.trim()) return [] // Sem conteúdo, retorna lista vazia.
    return JSON.parse(texto) // Converte texto para objetos JavaScript.
}

// Salva a lista atualizada no disco.
function salvarMaquinas(maquinas){
    fs.writeFileSync(lista,JSON.stringify(maquinas,null,2))
}

// Atualiza vários campos de uma máquina, com uma tentativa de proteger o ID.
function AtualizarMaquina (id,dadosAtualizados) {
    const maquinas = carregarDados () // Carrega a lista atual.
    // findIndex retorna a posição da máquina ou -1 se não encontrá-la.
    const indice = maquinas.findIndex((m) => m.id === id);

    if (indice === -1) { // Verifica se a máquina não foi encontrada.
        console.warn(`[AVISO] Maquina com ID ${id} nao foi encontrada.`)
        return false;
    }

    // Trava para impedir a alteração do identificador.
    // Atenção: o código verifica "ID" maiúsculo, mas o teste usa "id" minúsculo.
    if('ID' in dadosAtualizados && dadosAtualizados.id !== id){
        console.warn("[SEGURANCA] Tentativa de alterar id Bloqueada. O ID original foi mantido")
        delete dadosAtualizados.id; // Remove o novo ID antes de mesclar.
    }

    // O primeiro spread copia os dados antigos.
    // O segundo spread adiciona ou substitui campos pelos dados novos.
    maquinas[indice] = {
        ...maquinas [indice],
        ... dadosAtualizados
    };
    salvarMaquinas(maquinas); // Grava a lista atualizada.
    console.log(`[SUCESSO] Maquina ID ${id} atualizado com sucesso `),
    maquinas [indice]; // Esta expressão não imprime nem retorna o objeto.
    return true // Informa sucesso.
}

// Testa a atualização da máquina de ID 3.
console.log("Teste de atualizacao seguro")
AtualizarMaquina(3, {
    setor: "Estampagem Pesada",
    // Status maiúsculo é diferente de status minúsculo em JavaScript.
    Status: "manutencao",
    id : 888
});
