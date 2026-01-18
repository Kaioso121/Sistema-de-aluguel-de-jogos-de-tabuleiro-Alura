function alterarStatus(id) {
    let gameClickado = document.getElementById(`game-${id}`);
    let imagem = gameClickado.querySelector ('.dashboard__item__img');
    let botao = gameClickado.querySelector ('.dashboard__item__button');

    if (imagem.classList.contains('dashboard__item__img--rented')) {
        imagem.classList.remove('dashboard__item__img--rented');
        botao.classList.remove('dashboard__item__button--return');
        botao.innerHTML = 'Alugar'
    } else {
        imagem.classList.add('dashboard__item__img--rented');
        botao.classList.add('dashboard__item__button--return');
        botao.innerHTML = 'Devolver'
    }
}