window.onload = function() {
    consultar_Banco();
};

function validarForm() {
    let nomeCompleto = document.getElementById('nomeCompleto').value;
    let email = document.getElementById('email').value;
    let senha = document.getElementById('senha').value;
    let confirmSenha = document.getElementById('confirmSenha').value;
    let cpf = document.getElementById('cpf').value;
    let rg = document.getElementById('rg').value;
    let celular = document.getElementById('celular').value;
    let telefoneResidencial = document.getElementById('telefone').value;
    let cep = document.getElementById('cep').value;
    let endereco = document.getElementById('endereco').value;
    let numero = document.getElementById('numero').value;
    let complemento = document.getElementById('complemento').value;
    let referencia = document.getElementById('referencia').value;
    let bairro = document.getElementById('bairro').value;
    let cidade = document.getElementById('cidade').value;
    let estado = document.getElementById('estado').value;
    let pais = document.getElementById('pais').value;

    let metodoPagamentoSelecionado = '';
    const cards = document.querySelectorAll('.card-pgo');
    cards.forEach(card => {
        if (card.classList.contains('selected')) {
            metodoPagamentoSelecionado = card.id;
        }
    });

    if (!nomeCompleto || !email || !senha || !confirmSenha || !cpf || !rg || !celular || !telefoneResidencial || !cep || !endereco || !numero || !complemento || !referencia || !bairro || !cidade || !estado || !pais || !metodoPagamentoSelecionado) {
        alert("Por favor, preencha todos os campos.");
        return false;
    } else {
        return true;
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

function removerProduto(index) {
    if (confirm(`Voce deseja realmente excluir ${prod_car[index].nome} ?`)) {
        prod_car.splice(index, 1);
        checkout.splice(index, 1);
        localStorage.setItem('carrinho', JSON.stringify(prod_car));
        localStorage.setItem('checkout', JSON.stringify(checkout));
    }
}
function update(){
    let precoTotal = 0; 
        prod_car.forEach((produto, index) => {
            precoTotal += produto.preco * produto.quantidade; 
        });
        const precoMoeda = parseFloat(precoTotal).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        document.getElementById('total').innerHTML = "Total: " + precoMoeda;
}

function finalizar(){
    if(validarForm()){
        let num_prod=prod_car.length;
        if(num_prod != 0){
            limparCarrinho();
            let popup = document.getElementById('container-popup');
            popup.style.display='block';
        }
    } 
}
function fecharPopup(){
    document.getElementById('container-popup').style.display='none';
    window.location.href='index.html';
}
function limparCarrinho(){
    prod_car = [];
    checkout = [];
    localStorage.setItem('carrinho',JSON.stringify(prod_car));
    localStorage.setItem('checkout',JSON.stringify(checkout));
}
function checkPessoa(checkbox) {
    var checkboxes = document.getElementsByName("tipoPessoa");
    checkboxes.forEach(function(currentCheckbox) {
        if (currentCheckbox !== checkbox) {
            currentCheckbox.checked = false;
        }
    });
}

const cards = document.querySelectorAll('.card-pgo');

cards.forEach(card => {
    card.addEventListener('click', function() {
        cards.forEach(otherCard => {
            if (otherCard !== card) {
                otherCard.classList.remove('selected');
            }
        });
        card.classList.toggle('selected');
    });
});
