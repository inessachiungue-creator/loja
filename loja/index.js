let produtos = [
  { id: 1, nome: "Arroz", preco: 5000, quantidade: 10 },
  { id: 2, nome: "Açúcar", preco: 3000, quantidade: 20 }
];

let vendas = [];

function mostrar(texto) {
  document.getElementById("saida").innerHTML += texto + "<br>";
}

function listarProdutos() {
  mostrar("Produtos:");
  produtos.forEach(p => {
    mostrar(p.nome + " - Preço: " + p.preco + " - Stock: " + p.quantidade);
  });
}

function venderProduto(id, quantidade) {
  let produto = produtos.find(p => p.id === id);

  if (!produto) {
    mostrar(" Produto não encontrado");
    return;
  }

  if (produto.quantidade < quantidade) {
    mostrar(" Stock insuficiente");
    return;
  }

  produto.quantidade -= quantidade;

  let total = produto.preco * quantidade;

  vendas.push({
    nome: produto.nome,
    quantidade: quantidade,
    total: total
  });

  mostrar("Venda feita: " + produto.nome + " Total: " + total);
}

function listarVendas() {
  mostrar(" Vendas:");
  vendas.forEach(v => {
    mostrar(v.nome + " - Total: " + v.total);
  });
}


listarProdutos();
venderProduto(1, 2);
listarVendas();