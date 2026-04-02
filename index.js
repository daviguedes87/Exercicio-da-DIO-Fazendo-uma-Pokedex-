const pokemonList = document.getElementById('pokemonList');
const modal = document.getElementById('modal-overlay');
const closeModal = document.getElementById('close-modal');
const modalBody = document.getElementById('modal-body');

// 1. Escutar o clique na lista
// 1. Escutar o clique na lista
pokemonList.addEventListener('click', (event) => {
    // Acha o card (li) mais próximo de onde o usuário clicou
    const card = event.target.closest('li');
    
    if (card) {
        // --- 1. PEGANDO OS DADOS BÁSICOS DO HTML ---
        const name = card.querySelector('strong').innerText;
        const imgSrc = card.querySelector('img').src;
        const typeClass = card.className; 
        
        // A API da Nintendo precisa do nome em letras minúsculas (ex: "Bulbasaur" vira "bulbasaur")
        const pokemonNameForApi = name.toLowerCase();

        // (Opcional) Mostra uma mensagem de "Carregando" na tela enquanto a internet busca os dados
        modalBody.innerHTML = `<h2 style="text-align: center; padding: 2rem;">Buscando dados na Pokédex...</h2>`;
        modal.style.display = 'flex';

        // --- 2. CHAMANDO A API (O Garçom) ---
        // Aqui nós pedimos os detalhes exatos DO POKÉMON QUE FOI CLICADO
        fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonNameForApi}`)
            .then((response) => response.json()) // Converte a resposta para JSON
            .then((data) => {
                // O garçom voltou com os dados! A variável "data" agora tem TUDO sobre o Pokémon.
                
                // --- 3. TRATANDO OS DADOS ---
                // A PokéAPI retorna o peso em hectogramas e altura em decímetros, então dividimos por 10
                const pesoKg = data.weight / 10;
                const alturaM = data.height / 10;
                
                // Pegando a primeira habilidade da lista
                const habilidade = data.abilities[0].ability.name;
                
                // Pegando o número da Pokédex e formatando (ex: 1 vira #001)
                const idFormatado = '#' + data.id.toString().padStart(3, '0');

                // Pegando o nome do tipo (tirando o "li" da classe, ex: "liPlanta" vira "Planta")
                const tipoNome = typeClass.replace('li', '');

                // --- 4. MONTANDO O MODAL FINAL COM OS DADOS REAIS ---
                modalBody.innerHTML = `
                    <div class="modal-header ${typeClass}">
                        <div class="modal-title-area">
                            <div class="modal-name">
                                <h2>${name}</h2>
                                <div class="modal-types">
                                    <span>${tipoNome}</span> 
                                </div>
                            </div>
                            <span class="modal-id">${idFormatado}</span>
                        </div>
                        <img src="${imgSrc}" alt="${name}" class="modal-main-img">
                    </div>

                    <div class="modal-details">
                        <h3>Sobre</h3>
                        <div class="about-grid">
                            <div class="about-item">
                                <span class="about-label">Peso</span>
                                <span class="about-value">${pesoKg} kg</span>
                            </div>
                            <div class="about-item">
                                <span class="about-label">Altura</span>
                                <span class="about-value">${alturaM} m</span>
                            </div>
                            <div class="about-item">
                                <span class="about-label">Habilidade</span>
                                <span class="about-value" style="text-transform: capitalize;">${habilidade}</span>
                            </div>
                        </div>
                    </div>
                `;
            })
            .catch((error) => {
                // Se der erro (ex: internet cair), mostra isso:
                modalBody.innerHTML = `<h2 style="text-align: center; color: red;">Erro ao buscar Pokémon na PokéAPI!</h2>`;
            });
    }
})
// ... (código que abre o modal lá em cima) ...

// 4. Fechar o modal no botão "X"
closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

// 5. Fechar o modal ao clicar no fundo escuro
modal.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});