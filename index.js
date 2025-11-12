// Função principal: carregar e exibir os produtos da Fake Store API
async function carregarProdutos() {
  const container = document.querySelector("#produtos");
  const status = document.querySelector("#status");

  try {
    status.textContent = "Carregando produtos...";

    const resposta = await fetch("https://fakestoreapi.com/products");

    // Verifica se a resposta foi bem-sucedida
    if (!resposta.ok) {
      throw new Error(`Erro HTTP: ${resposta.status}`);
    }

    const produtos = await resposta.json();

    // Remove o texto de carregamento
    status.remove();

    // Cria um card para cada produto
    produtos.forEach(produto => {
      const card = document.createElement("div");
      card.classList.add("produto");

      const imagem = document.createElement("img");
      imagem.src = produto.image;
      imagem.alt = `Imagem do produto ${produto.title}`;

      const titulo = document.createElement("h3");
      titulo.textContent = produto.title;

      const preco = document.createElement("p");
      preco.textContent = `R$ ${produto.price.toFixed(2)}`;

      const categoria = document.createElement("p");
      categoria.classList.add("categoria");
      categoria.textContent = produto.category;

      // Monta o card
      card.appendChild(imagem);
      card.appendChild(titulo);
      card.appendChild(preco);
      card.appendChild(categoria);

      // Adiciona ao container
      container.appendChild(card);
    });
  } catch (erro) {
    console.error(erro);
    status.textContent = "❌ Ocorreu um erro ao carregar os produtos. Tente novamente mais tarde.";
  }
}

// Executa automaticamente ao carregar a página
carregarProdutos();

