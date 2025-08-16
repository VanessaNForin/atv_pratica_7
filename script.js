//Criando a lista de produtos
const PRODUTOS = [
    {img: "./img/sabonete1.jpg",nome: 'Sabonete Artesanal - Casa de Vó', preco: 17.50, emEstoque: true},
    {img: "./img/sabonete2.jpg",nome: 'Sabonete Artesanal - Zen', preco: 18.90, emEstoque: true},
    {img: "./img/vela1.jpg",nome: 'Vela Aromática Artesanal - "Eu mereço"', preco: 35.00, emEstoque: false},
    {img: "./img/vela2.jpg",nome: 'Vela Atomática Artesanal - "Xô, procrastinação"', preco: 33.90, emEstoque: true},
    {img: "./img/creme1.jpg",nome: 'Creme Hidradante Pele de Algodão - 500ml', preco: 40.90, emEstoque: false},
    {img: "./img/creme2.jpg",nome: 'Creme Hidradante Infantil Cheirinho de Fofura - 200ml', preco: 32.50, emEstoque: true}
]

//Armazenando variáveis

const produtosGrid = document.getElementsByClassName('product-grid')[0]
const descont = document.getElementById('btn-desconto')
const disponivel = document.getElementById('btn-filtrar')
const todos = document.getElementById('btn-mostrar-todos')
const somaProdutos = document.getElementById('valor-total-estoque')
const logs = document.getElementsByClassName('log-loops')[0]
//Criando Funções

function renderizarProdutos(listaProdutos){
    produtosGrid.innerHTML = '';

    listaProdutos.forEach((produto) => {
        let statusEstoque = produto.emEstoque ? 'Disponível' : 'Indisponível' //Define qual texto vai aparecer dependendo do valor do emEstoque
        let classeEstoque = produto.emEstoque ? '' : 'out-of-stock' //Define a classe baseado no valor do emEstoque
        produtosGrid.innerHTML += 
        `<div class='card'>
            <img src="${produto.img}">
            <h3>${produto.nome}</h3>
            <p>R$ ${Number(produto.preco).toFixed(2)}</p>
            <p class="${classeEstoque}">${statusEstoque}</p> 
        </div>`  
    })


}

document.addEventListener('DOMContentLoaded', () => {

    function somarProdutos(listaProdutos){
        return somaProdutos.innerText = `R$ ${listaProdutos.reduce((soma, produto) => soma + produto.preco,0).toFixed(2)}`
}

    todos.addEventListener('click', ()=> {
        todos.style.backgroundColor = '#D8A48F';
        disponivel.style.backgroundColor = '#BB8588'
        descont.style.backgroundColor = '#BB8588'
        renderizarProdutos(PRODUTOS)
        somarProdutos(PRODUTOS)
    })
    
    const produtosDisponiveis = PRODUTOS.filter(produto => produto.emEstoque === true);
    disponivel.addEventListener('click', () => {
        disponivel.style.backgroundColor = '#D8A48F'
        todos.style.backgroundColor = '#BB8588'
        descont.style.backgroundColor = '#BB8588'
        renderizarProdutos(produtosDisponiveis);
        wsomarProdutos(produtosDisponiveis)
    })

    const produtosComDesconto = produtosDisponiveis.map(produto => ({
        ...produto,
        preco: produto.preco - (produto.preco * 0.10)}))

    descont.addEventListener('click', () => {
        descont.style.backgroundColor = '#D8A48F'
        todos.style.backgroundColor = '#BB8588'
        disponivel.style.backgroundColor = '#BB8588'
        renderizarProdutos(produtosComDesconto)
        somarProdutos(produtosComDesconto)
    })

    // while para percorrer o array e exibir cada nome

    let i = 0;
    const novoElemento = document.createElement('div')
    novoElemento.className = 'div-1'
    
    while (i < PRODUTOS.length) {
        const TextoNovoElemento = document.createElement('p')
        TextoNovoElemento.textContent = PRODUTOS[i].nome
        novoElemento.appendChild(TextoNovoElemento)
        i++
    }
    logs.appendChild(novoElemento)

    // do.. while para fazer uma contagem regressiva 

    const novoElemento2 = document.createElement('div')
    novoElemento2.className = 'div-1'
    let contador = PRODUTOS.length

    do{
        const TextoNovoElemento = document.createElement('p')
        TextoNovoElemento.textContent = contador
        novoElemento2.appendChild(TextoNovoElemento)
        contador --
    } while (contador > 0)
    logs.appendChild(novoElemento2)
    
    //for...of para percorrer a array exibir cada nome

    const novoElemento3 = document.createElement('div')
    novoElemento3.className = 'div-1'

    for (const produto of PRODUTOS) {
        const TextoNovoElemento = document.createElement('p')
        TextoNovoElemento.textContent = produto.nome
        novoElemento3.appendChild(TextoNovoElemento)
    }

    logs.appendChild(novoElemento3)

})