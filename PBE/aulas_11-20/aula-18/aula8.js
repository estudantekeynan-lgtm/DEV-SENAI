
// Script para exclusão de registros

function removerMaquinas(id) {
    const maquinas = carregarDados();
    const indice = maquinas.findIndex((m) => m.id === id);

    if (indice === -1) {
        console.warn(`[AVISO] Nenhuma maquina encontrada com o ID ${id}. Nada a ser removido`);
        return false;
    }

    // Remove 1 item a partir do indice encontrado
    const [maquinaRemovida] = maquinas.splice(indice, 1);

    salvarMaquinas(maquinas);

    console.log(`[SUCESSO] Maquina '${maquinaRemovida.nome}' (ID: ${maquinaRemovida.id}) foi excluida`);

    return true;
}

// Teste
console.log("Teste - Remover Maquina");
removerMaquinas(5); // Remove a maquina 5
