# Comentários da aula-18

Este diretório contém os exercícios de manipulação de máquinas com Node.js.

## Arquivos JavaScript

- `aula1.js`: lê o arquivo JSON e carrega os dados.
- `aula2.js`: busca uma máquina pelo ID.
- `aula3.js`: filtra máquinas por status e setor e gera um relatório.
- `aula4.js`: transforma um array em JSON e salva no arquivo.
- `aula5.js`: adiciona uma máquina somente quando o ID ainda não existe.
- `aula6.js`: atualiza o status de uma máquina.
- `aula7.js`: atualiza vários dados de uma máquina usando `findIndex()` e spread operator.
- `aula8.js`: remove uma máquina usando `findIndex()` e `splice()`.
- `aula9.js` e `aula10.js`: estão reservados para exercícios futuros e não possuem código neste momento.

Os arquivos JavaScript foram comentados diretamente, linha a linha ou por bloco, explicando a finalidade de cada parte.

## Sobre `maquinas.json`

JSON puro não aceita comentários. Inserir `// comentário` ou `/* comentário */` dentro dele faria o arquivo deixar de ser um JSON válido e causaria erro no `JSON.parse()`.

Por isso, a explicação do JSON está neste README. Cada registro possui:

- `id`: identificador da máquina;
- `nome`: nome do equipamento;
- `setor`: setor em que a máquina está localizada;
- `status`: situação atual do equipamento.

Exemplo de registro:

```json
{
  "id": 1,
  "nome": "Torno CNC",
  "setor": "Usinagem",
  "status": "operacional"
}
```

## Observações importantes encontradas no código

- Em `aula1.js`, o `catch` recebe o erro na variável `erro`, mas a mensagem usa `error.message`. Para exibir corretamente a mensagem, o nome deveria ser o mesmo.
- Em `aula7.js`, a trava verifica a propriedade `ID` com letras maiúsculas, enquanto o restante dos dados usa `id` minúsculo.
- Em `aula7.js` e no JSON, `Status` e `status` são propriedades diferentes em JavaScript.
- Os exercícios alteram o arquivo `maquinas.json` quando são executados. É recomendável conferir o conteúdo do JSON depois de testar cada exercício.
