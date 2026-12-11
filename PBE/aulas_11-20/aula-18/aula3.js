// Importa diretamente a função carregarDados do arquivo aula1.js.
const { carregarDados } = require("./aula1");

// Gera um relatório de máquinas por status e por setor.
function gerarRelatorioStatus(maquinas) {
    // Mostra o título do relatório.
    console.log("=== RELATORIO DO SUPERVISOR ===");
    // length informa o total de itens do array.
    console.log(`Total de maquinas cadastradas: ${maquinas.length}`);

    // filter cria uma lista somente com máquinas em manutenção.
    // O status precisa ter exatamente o mesmo texto usado no JSON.
    const emManutencao = maquinas.filter((m) => m.status === "manutencao");
    console.log(`Maquinas em manutencao (${emManutencao.length}):`);

    // forEach percorre a lista filtrada e considera cada maquina
    emManutencao.forEach((m) => console.log (` - ID ${m.id}: ${m.nome}`));

    // Filtra as máquinas que pertencem ao setor de Usinagem.
    const setorUsinagem = maquinas.filter((m) => m.setor === 'Usinagem');
    console.log(`Maquinas no setor de Usinagem: ${setorUsinagem.length}`);
}

// Carrega os dados para o teste.
const lista = carregarDados();
// Envia a lista para gerar o relatório.
gerarRelatorioStatus(lista);
