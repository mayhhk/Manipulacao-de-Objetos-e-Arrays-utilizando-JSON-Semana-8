// Definição dos dados

const catalogo = [
    {id: 1, titulo: "Black Swan",  tipo: "filme", ano: 2010, generos: ["Drama", "Thriller"], nota: 8.0, assistido: true},
    {id: 2, titulo: "Inception", tipo: "filme", ano: 2010, generos: ["Ação", "Sci-Fi"], nota: 8.8, assistido: true},
    {id: 3, titulo: "Breaking Bad", tipo: "serie", ano: 2008, generos: ["Drama"], nota: 9.5, assistido: false},
    {id: 4, titulo: "The Dark Knight", tipo: "filme", ano: 2008, generos: ["Ação", "Crime"], nota: 9.0, assistido: true},
    {id: 5, titulo: "Stranger Things", tipo: "serie", ano: 2016, generos: ["Drama", "Sci-Fi"], nota: 8.7, assistido: false},
    {id: 6, titulo: "The Matrix", tipo: "filme", ano: 1999, generos: ["Ação", "Sci-Fi"], nota: 8.7, assistido: true},
    {id: 7, titulo: "Game of Thrones", tipo: "serie", ano: 2011, generos: ["Drama", "Fantasia"], nota: 9.3, assistido: false},
    {id: 8, titulo: "Pulp Fiction", tipo: "filme", ano: 1994, generos: ["Crime", "Drama"], nota: 8.9, assistido: true},
];

function mediaDasNotas(lista) {
    if (lista.length === 0) {
        return 0;
    }
    const soma = lista.reduce((total, item) => total + item.nota, 0);
    return soma / lista.length;
}

console.log("Acessando o catálogo de filmes e séries:");
console.log(catalogo);

console.log("Titulo do primeiro item do catálogo:", catalogo[0].titulo);
console.log("Ano do último item do catálogo:", catalogo[catalogo.length - 1].ano);

const segundoGeneroDoTerceiroItem = catalogo[2].generos[1];
console.log("Segundo gênero do terceiro item do catálogo:", segundoGeneroDoTerceiroItem);
if (segundoGeneroDoTerceiroItem) {
    console.log("Segundo gênero do terceiro item do catálogo:", segundoGeneroDoTerceiroItem);    
} else {
    console.log(`O terceiro item ("${catalogo[2].titulo}") tem apenas um gênero cadastrado.`);
}

//Interações com o usuário
console.log("Interações com o usuário:");

console.log("\n=== B.3. Iterações com iterators ===");

//Listagem com forEach
console.log("\n--- A) forEach: listagem de títulos ---");
catalogo.forEach((item) => {
  console.log(`- [${item.tipo}] ${item.titulo} (${item.ano})`);
});

// Transformação com map
const titulosEmCaixaAlta = catalogo.map((item) => item.titulo.toUpperCase());
console.log("\n--- B) map: títulos em caixa alta ---");
console.log(titulosEmCaixaAlta);

// Seleção com filter
const naoAssistidos = catalogo.filter((item) => item.assistido === false);
console.log("\n--- C) filter: itens não assistidos ---");
console.log(`Quantidade de não assistidos: ${naoAssistidos.length}`);

// Busca com find
const primeiroNotaAlta = catalogo.find((item) => item.nota >= 9);
console.log("\n--- D) find: primeiro item com nota >= 9 ---");
if (primeiroNotaAlta) {
  console.log(`${primeiroNotaAlta.titulo} (nota ${primeiroNotaAlta.nota})`);
} else {
  console.log("Nenhum item do catálogo tem nota maior ou igual a 9.");
}

// Agregação com reduce
const assistidos = catalogo.filter((item) => item.assistido);
const mediaGeral = mediaDasNotas(catalogo);
const mediaAssistidos = mediaDasNotas(assistidos);
console.log("\n--- E) reduce: médias das notas ---");
console.log(`Média geral: ${mediaGeral.toFixed(2)}`);
console.log(`Média dos assistidos: ${mediaAssistidos.toFixed(2)}`);

// Checagens com some e every
const temAntigo = catalogo.some((item) => item.ano < 2000);
const todosTemGenero = catalogo.every((item) => item.generos.length >= 1);
console.log("\n--- F) some e every ---");
console.log(`Existe algum item anterior ao ano 2000? ${temAntigo ? "Sim" : "Não"}`);
console.log(`Todos os itens têm pelo menos 1 gênero? ${todosTemGenero ? "Sim" : "Não"}`);

//SAÍDA NA TELA 

const totalFilmes = catalogo.filter((item) => item.tipo === "filme").length;
const totalSeries = catalogo.filter((item) => item.tipo === "serie").length;

// Ranking: copia o array ([...catalogo]) para não alterar o original
const top3 = [...catalogo]
  .sort((a, b) => b.nota - a.nota)
  .slice(0, 3);

const itensRanking = top3
  .map((item, posicao) => `<li>${posicao + 1}º ${item.titulo}: nota ${item.nota.toFixed(1)}</li>`)
  .join("");

document.getElementById("output").innerHTML = `
  <h2>Resumo do catálogo</h2>
  <ul>
    <li>Total de itens: ${catalogo.length}</li>
    <li>Filmes: ${totalFilmes} | Séries: ${totalSeries}</li>
    <li>Não assistidos: ${naoAssistidos.length}</li>
    <li>Média geral de notas: ${mediaGeral.toFixed(2)}</li>
  </ul>
  <h3>Top 3 melhores notas</h3>
  <ol>${itensRanking}</ol>
`;