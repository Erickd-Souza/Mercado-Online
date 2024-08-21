window.onload = function() {
    consultar_Banco();
   let num_prod=prod_car.length;
    document.getElementById('num_prod').innerHTML = num_prod;
    document.getElementById('carouselExampleDark').addEventListener('slid.bs.carousel', update); 
};
function update() {
    let categoriaFiltro = document.querySelector('.carousel-item.active h6').textContent; 
    const listaProdutos = document.getElementById('lista-produtos');
    listaProdutos.innerHTML = '';

    const produtosFiltrados = categoriaFiltro ? produtos.filter(produto => produto.categoria === categoriaFiltro) : produtos;

     //aqui em baixo sem o filtro fica produto.forEach
     produtosFiltrados.forEach((produto, index) => {
            const card = criarCardProduto(produto, index);
            listaProdutos.innerHTML += card;
        });
}
function create(index) {
        const produtoSelecionado = produtos[index];

        let carrinho = localStorage.getItem('carrinho');
        let checkout = localStorage.getItem('checkout');
        checkout = checkout ? JSON.parse(checkout) : []; 
        carrinho = carrinho ? JSON.parse(carrinho) : [];

        checkout.push(produtoSelecionado);
        carrinho.push(produtoSelecionado);

        localStorage.setItem('carrinho', JSON.stringify(carrinho));
        localStorage.setItem('checkout', JSON.stringify(carrinho));

        document.getElementById('num_prod').innerText = carrinho.length;
        mostrarAlerta();
    }
function comprar(index){
    create(index);
   window.location.href="../www/carrinho.html";
}
function consultar_Banco(){
    let stringj = localStorage.getItem('bancoDados');
    let memoria = JSON.parse(stringj);
    let stringgj = localStorage.getItem('carrinho');
    let memoriaa = JSON.parse(stringgj);
    let stringggj = localStorage.getItem('checkout');
    let memoriaaa = JSON.parse(stringggj);
    if(memoriaa){
        prod_car = memoriaa;  
    }
    if(memoriaaa){
        checkout = memoriaaa; 
    }
    if(memoria){
        produtos = memoria;
    }
    update();
}
function criarCardProduto(produto, index) {
    const precoMoeda = parseFloat(produto.preco).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    const card = `
        <div class="card text-center mb-3" style="width: 18rem;">
          <div class="card-body">
            <img src="${produto.imagemUrl}" alt="" class="cardImg">
            <h5 class="card-title">${produto.nome}</h5>
            <p class="card-text">${produto.descricao}</p>
            <p class="produtoPreco">${precoMoeda}</p>
            <div class="bot">
            <button class="btn btn-primary" onclick="comprar(${index})">Comprar</button>
            <button class="botaoLixeira"><img src="asset/adicionar-ao-carrinho.png" alt="" onclick="create(${index})"></button>
            </div>
          </div>
    `;
    return card;
}
function mostrarAlerta() {
    let alerta = document.getElementById('alerta');
    alerta.classList.add('mostrar'); 
    let opacity = 1;
    let interval = setInterval(function() {
        opacity -= 0.1;
        alerta.style.opacity = opacity;
        if (opacity <= 0) {
            clearInterval(interval);
            alerta.classList.remove('mostrar');
        }
    }, 299);
}