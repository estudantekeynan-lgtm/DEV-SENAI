const fs = require("node:fs");
const path = require("node:path");

const lista = path.join(__dirname, "maquinas.json");

function carregarDados() {
    if (!fs.existsSync(lista)) {
        return [];
    }

    const texto = fs.readFileSync(lista, "utf-8");

    if (!texto.trim()) {
        return [];
    }

    return JSON.parse(texto);
}

function salvarMaquinas(maquinas) {
    fs.writeFileSync(
        lista,
        JSON.stringify(maquinas, null, 2)
    );
}

// Script para exclusão de registros
function removerMaquinas(id) {
    const maquinas = carregarDados();
    const indice = maquinas.findIndex((m) => m.id === id);

    if (indice === -1) {
        console.warn(
            `[AVISO] Nenhuma maquina encontrada com o ID ${id}. Nada a ser removido`
        );
        return false;
    }

    const [maquinaRemovida] = maquinas.splice(indice, 1);

    salvarMaquinas(maquinas);

    console.log(
        `[SUCESSO] Maquina '${maquinaRemovida.nome}' (ID: ${maquinaRemovida.id}) foi excluida`
    );

    return true;
}

// Teste
console.log("Teste - Remover Maquina");
removerMaquinas(5);