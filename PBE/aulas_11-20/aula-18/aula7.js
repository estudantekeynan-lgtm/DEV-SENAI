const fs = require('node:fs')
const path = require ('node:path');



const lista = path.join(__dirname,'maquinas.json')
// trecho base para carregamento de array json ↓
function carregarDados(){
    if(!fs.existsSync(lista))
    return [];
const texto = fs.readFileSync(lista,'utf-8')
if(!texto.trim()) return []
return JSON.parse(texto)
}
function salvarMaquinas(maquinas){
    fs.writeFileSync(lista,JSON.stringify(maquinas,null,2))
}

// Seguança do id

function AtualizarMaquina (id,dadosAtualizados) {
    const maquinas = carregarDados ()
    const indice = maquinas.findIndex((m) => m.id === id);

    if (indice === -1) {
        console.warn(`[AVISO] Maquina com ID ${id} nao foi encontrada.`)
        return false;
    }
    // Trava:
    if('ID' in dadosAtualizados && dadosAtualizados.id !== id){
        console.warn("[SEGURANCA] Tentativa de alterar id Bloqueada. O ID original foi mantido")
        delete dadosAtualizados.id;

    }
    // Mesclar dados atualizados com antigos
    maquinas[indice] = {
        ...maquinas [indice],
        ... dadosAtualizados
    };
    salvarMaquinas(maquinas);
    console.log(`[SUCESSO] Maquina ID ${id} atualizado com sucesso `),
    maquinas [indice];
    return true
}
console.log("Teste de atualizacao seguro")
AtualizarMaquina(3, {
    setor: "Estampagem Pesada",
    Status: "manutencao",
    id : 888
});