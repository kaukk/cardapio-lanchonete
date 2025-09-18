// Espera o conteúdo da página carregar completamente
document.addEventListener('DOMContentLoaded', () => {

    // Seleciona todos os botões de filtro
    const botoesFiltro = document.querySelectorAll('.filtro-btn');
    
    // Seleciona todos os itens do cardápio
    const itensCardapio = document.querySelectorAll('.item-cardapio');

    // Adiciona um evento de clique a cada botão
    botoesFiltro.forEach(botao => {
        botao.addEventListener('click', () => {
            // Remove a classe 'ativo' de todos os botões
            botoesFiltro.forEach(btn => btn.classList.remove('ativo'));
            // Adiciona a classe 'ativo' ao botão clicado
            botao.classList.add('ativo');

            // Pega a categoria do botão clicado (do atributo data-categoria)
            const categoriaSelecionada = botao.getAttribute('data-categoria');

            // Percorre cada item do cardápio
            itensCardapio.forEach(item => {
                const categoriaItem = item.getAttribute('data-categoria');

                // Verifica se o item pertence à categoria selecionada ou se a seleção é 'todos'
                if (categoriaSelecionada === 'todos' || categoriaSelecionada === categoriaItem) {
                    item.classList.remove('escondido'); // Mostra o item
                } else {
                    item.classList.add('escondido'); // Esconde o item
                }
            });
        });
    });
});