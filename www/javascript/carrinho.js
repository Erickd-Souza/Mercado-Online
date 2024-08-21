window.onload = function() {
    consultar_Banco();
};
function update() {
    const listaProdutos = document.getElementById('lista-produtos');
    listaProdutos.innerHTML = '';
   
    const listaCheckout = document.getElementById('listaCheckout');
    listaCheckout.innerHTML = '';

    let precoTotal=0;
    
    prod_car.forEach((produto, index) => {
        const card = criarCardProduto(produto, index);
        listaProdutos.innerHTML += card;
    });

    prod_car.forEach((produto, index) => {
        const card = criarCardCheckout(produto, index);
        listaCheckout.innerHTML += card;
        precoTotal += produto.preco * produto.quantidade
    });
    const precoMoeda = parseFloat(precoTotal).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    document.getElementById('total').innerHTML="Total: " + precoMoeda;

    const carrinhoVazio = document.getElementById('infor_car');
    const ped = document.getElementById('pedido');
    
    if (prod_car.length === 0) {
        carrinhoVazio.style.display = 'block';
        ped.style.display = 'none'; 
    } else {
        carrinhoVazio.style.display = 'none';
        ped.style.display = 'block';
    }
}

function consultar_Banco(){
    let stringgj = localStorage.getItem('carrinho');
    let memoria = JSON.parse(stringgj);
    if(memoria){
        prod_car = memoria;
    }
    let stringggj = localStorage.getItem('checkout');
    let memoriaa = JSON.parse(stringggj);
    if(memoriaa){
        checkout = memoriaa;
    }
    
    update();
}

function criarCardCheckout(produto, index) {
    const operacao = (produto.preco * produto.quantidade).toFixed(2);
    const precoMoeda = parseFloat(operacao).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    document.getElementById('total').innerHTML=precoMoeda;
    const card = `
       
            <div class="ptd">
                <img src="${produto.imagemUrl}" alt="">
                <h7>${produto.nome}</h7>
                <h7>${precoMoeda}</h7>
                <h7>${produto.quantidade} QTD</h7>
            </div>
        
    `;
    return card;
}

function criarCardProduto(produto, index) {
    const operacao = (produto.preco * produto.quantidade).toFixed(2);
    const precoMoeda = parseFloat(operacao).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    const card = `
        <div class="card text-center mb-3" style="width: 18rem;">
                <div class="card-body">
                  <img src="${produto.imagemUrl}" alt="" class="cardImg">
                  <h5 class="card-title">${produto.nome}</h5>
                  <p class="card-text">${produto.descricao}</p>
                  <p class="produtoPreco">Preço ${precoMoeda}</p>
                  <div class="qtd">
                        <button class="botaomenos"id="botaomenoss"><img src="asset/sinal-de-menos.png" alt="" style="height: 15px;width: 15px;" onclick="menosqtd(${index})"  ></button>
                        <h3>${produto.quantidade}</h3>
                        <button class="botaomais"><img src="asset/sinal mais.png" alt="" style="height: 15px;width: 15px;"onclick="maisqtd(${index})" ></button>
                    </div>
                    <button class="botaoLixeira"><img src="asset/lixeira-delete.png" alt="" style="height: 25px;width: 25px;" onclick="removerProduto(${index})" ></button>
                </div>
            </div>
            
    `;
    return card;
}
function maisqtd(index){
    let quantd = prod_car[index].quantidade;
    let qtd = checkout[index].quantidade;
    prod_car[index].quantidade = quantd + 1;
    checkout[index].quantidade = qtd + 1;
    localStorage.setItem('carrinho', JSON.stringify(prod_car));
     localStorage.setItem('checkout', JSON.stringify(checkout));
    update();
}
function menosqtd(index){
     let quantd = prod_car[index].quantidade;
     let qtd = checkout[index].quantidade;
     if(quantd != 1){
        prod_car[index].quantidade = quantd - 1;
        checkout[index].quantidade = qtd - 1;
        localStorage.setItem('carrinho', JSON.stringify(prod_car));
        localStorage.setItem('checkout',JSON.stringify(checkout));
     }
     update();
     console.log(quantd);
}
function removerProduto(index) {
    if (confirm(`Voce deseja realmente excluir ${prod_car[index].nome} ?`)) {
        prod_car.splice(index, 1);
        checkout.splice(index, 1);
        localStorage.setItem('carrinho', JSON.stringify(prod_car));
        localStorage.setItem('checkout', JSON.stringify(checkout));
        update();
    }
}
function finalizar(){
    let num_prod=prod_car.length;
    if(num_prod != 0){
        window.location.href='checkout.html';
    }
}
function fecharPopup(){
    document.getElementById('container-popup').style.display='none';
}
function limparCarrinho(){
    prod_car = [];
    checkout = [];
    localStorage.setItem('carrinho',JSON.stringify(prod_car));
    localStorage.setItem('checkout',JSON.stringify(checkout));
    update();
}
