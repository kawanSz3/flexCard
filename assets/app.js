function criar_cartao(categoria, pergunta, resposta) {
    let container = document.getElementById("container")
    let cartao = document.createElement("article")
    cartao.className = 'cartao'

    cartao.addEventListener("click", () => {
        cartao.classList.toggle('active')
    })
    cartao.innerHTML = `
        <div class="conteudo">
                <h3>${categoria}</h3>
                <div class="pergunta">  
                    ${pergunta}
                </div>
                <div class="resposta">
                    ${resposta}
                </div>
            </div>
    `
    container.appendChild(cartao)
}

let add = document.getElementById('but')

add.addEventListener("click", () => {
    let categoria = prompt("digite a categoria");
    let pergunta = prompt("digite a pergunta");
    let resposta = prompt("digite a resposta");

    criar_cartao(categoria, pergunta, resposta)

})
