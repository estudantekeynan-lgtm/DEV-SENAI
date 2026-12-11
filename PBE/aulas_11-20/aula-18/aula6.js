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
// trecho de atualização (update) ↓

function atualizarStatus (id,novoStatus){
    const maquinas = carregarDados()
    const maquina = maquinas.find((m) => m.id === id)
    if (!maquina){
        console.warn(`[Aviso] Maquina com o ID ${id} nao foi encontrada`)
        return false
    }
    const statusAnterior = maquina.status;

    maquina.status= novoStatus;
    salvarMaquinas(maquinas) // Grava no disco
    console.log(`[Sucesso] maquina ID ${id} alterada: '${statusAnterior}'
        -> '${novoStatus}'`);
        return true 
}
// TESTE
console.log("=== Teste exercicio 6: Atualizar status ===");
atualizarStatus(5,"operacional")
