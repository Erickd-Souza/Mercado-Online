window.onload = function() {
    consultar_Banco();
    document.getElementById('carouselExampleDark').addEventListener('slid.bs.carousel', update); 
};

let produtos = [];
let prod_car = [];
let checkout = [];

function popup(){
    let mostrar = document.getElementById('container-popup');
    if(mostrar.style.display === "none"){
        mostrar.style.display = "block";
    }else{
        mostrar.style.display = "none";
    }
}
function abrirEditar(index){
    let mostrar = document.getElementById('editar-popup');
    mostrar.style.display = "block";
    let objeditar = produtos[index];
        document.getElementById('ednome').value = objeditar.nome;
        document.getElementById('edpreco').value = objeditar.preco;
        document.getElementById('eddescricao').value = objeditar.descricao;
        document.getElementById('edimagemUrl').value = objeditar.imagemUrl;
        document.getElementById('edcategoria').value = objeditar.categoria;
        document.getElementById('ednome').index = index;     
}
function fecharEditar(){
    let mostrar = document.getElementById('editar-popup');
        mostrar.style.display = "none";
        update();
}
function limpar(){
     document.getElementById('nome').value = '';
     document.getElementById('preco').value = '';
     document.getElementById('descricao').value = '';
     document.getElementById('imagemUrl').value = '';
     document.getElementById('categoria').value = '';
}

function validarForm() {
    let nome = document.getElementById('nome').value;
    let preco = parseFloat(document.getElementById('preco').value);
    let descricao = document.getElementById('descricao').value;
    let imagemUrl = document.getElementById('imagemUrl').value;

    if (!nome || isNaN(preco) || preco <=0 || !descricao || !imagemUrl || !categoria) {
        alert("Campos em branco.");
        return false;
    } else {
        return true;
    }
}

function create(){
    if (validarForm()) {
        let nome = document.getElementById('nome').value;
        let preco = parseFloat(document.getElementById('preco').value).toFixed(2);
        let descricao = document.getElementById('descricao').value;
        let imagemUrl = document.getElementById('imagemUrl').value;
        let quantidade = 1;
        let categoria = document.getElementById('categoria').value

        produtos.push({ nome, preco, descricao, imagemUrl, quantidade,categoria })
        let stringj = JSON.stringify(produtos);
        localStorage.setItem('bancoDados', stringj);
        consultar_Banco();
        update();
        limpar();
        popup()
    }
    console.log(produtos);
}
function consultar_Banco(){
    let stringj = localStorage.getItem('bancoDados');
    let memoria = JSON.parse(stringj);
    if(memoria){
        produtos = memoria;
    }
    update();
}

function removerProduto(index) {
    if (confirm(`Voce deseja realmente excluir ${produtos[index].nome} ?`)) {
        produtos.splice(index, 1);
        localStorage.setItem('bancoDados', JSON.stringify(produtos));
        update();
    }
}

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
        
        const carrinhoVazio = document.getElementById('infor_car');
    
        if (produtos.length === 0) {
            carrinhoVazio.style.display = 'block';
        } else {
            carrinhoVazio.style.display = 'none';
        }
}
function modificar(){
    let index = document.getElementById('ednome').index;
    produtos[index].nome = document.getElementById('ednome').value;
    produtos[index].preco = parseFloat(document.getElementById('edpreco').value).toFixed(2);
    produtos[index].descricao = document.getElementById('eddescricao').value;
    produtos[index].imagemUrl = document.getElementById('edimagemUrl').value;
    produtos[index].categoria = document.getElementById('edcategoria').value;
    
    localStorage.setItem('bancoDados', JSON.stringify(produtos));
    consultar_Banco();
    fecharEditar();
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
              <button class="btn btn-primary" onclick="abrirEditar(${index})">Editar</button>
              <button class="botaoLixeira"><img src="asset/lixeira-delete.png" alt="" onclick="removerProduto(${index})"></button>
            </div>
          </div>
    `;
    return card;
}
function atribuir(){
        alert("ATRIBUINDO PRODUTOS!!!");
        produtos.push({ nome: "Carne de Frango", preco: " 50.00", descricao: "Frango fresco e de alta qualidade.", imagemUrl: "asset/Frango.png",quantidade: "0", categoria:"Carnes" });
        produtos.push({ nome: "Carne de Boi", preco: " 25.00", descricao: "Bifes suculentos e macios.", imagemUrl: "asset/carne_de_boi.png",quantidade: "0", categoria:"Carnes" });
        produtos.push({ nome: "Picanha", preco: " 45.00", descricao: "Picanha Premium: Sabor irresistível.", imagemUrl: "asset/picanha.png",quantidade: "0", categoria:"Carnes" });
}
       