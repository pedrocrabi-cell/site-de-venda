
// Este é um exemplo simples para popular a grade de produtos dinamicamente.
// Em um site real, estes dados viriam de um servidor (API).

const motos = [
    { nome: "Honda CB 500F", preco: "R$ 39.990,00", vendidos: 85, rating: 4.5, imagem: "https://via.placeholder.com/300x200?text=Honda+CB500F" },
    { nome: "Kawasaki Ninja 400", preco: "R$ 35.500,00", vendidos: 150, rating: 5.0, imagem: "https://via.placeholder.com/300x200?text=Kawasaki+Ninja" },
    { nome: "Harley-Davidson Iron 883", preco: "R$ 55.000,00", vendidos: 55, rating: 4.0, imagem: "https://via.placeholder.com/300x200?text=HD+Custom" },
    { nome: "BMW R 1250 GS", preco: "R$ 115.000,00", vendidos: 25, rating: 4.8, imagem: "https://via.placeholder.com/300x200?text=BMW+Trail" },
    { nome: "Shineray Jet 50", preco: "R$ 8.990,00", vendidos: 230, rating: 3.5, imagem: "https://via.placeholder.com/300x200?text=Shineray+Scooter" },
    // Adicione mais motos aqui
];

const productGrid = document.getElementById('product-grid');

function createStarRating(rating) {
    let starsHtml = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    // Estrelas Cheias
    for (let i = 0; i < fullStars; i++) {
        starsHtml += '<i class="fas fa-star"></i>';
    }

    // Meia Estrela
    if (hasHalfStar) {
        starsHtml += '<i class="fas fa-star-half-alt"></i>';
    }

    // Estrelas Vazias
    for (let i = 0; i < emptyStars; i++) {
        starsHtml += '<i class="far fa-star"></i>';
    }

    return starsHtml;
}

function renderProducts() {
    // Remove o exemplo estático (se houver, e o título principal)
    productGrid.innerHTML = '<h2>Ofertas em Destaque</h2>';

    motos.forEach(moto => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');

        const ratingHtml = createStarRating(moto.rating);

        productCard.innerHTML = `
            <img src="${moto.imagem}" alt="${moto.nome}">
            <div class="product-info">
                <p class="product-name">${moto.nome}</p>
                <p class="product-price">${moto.preco}</p>
                <div class="product-rating">
                    ${ratingHtml}
                    <span>(${moto.vendidos} vendidos)</span>
                </div>
                <button class="buy-button">Ver Detalhes</button>
            </div>
        `;
        productGrid.appendChild(productCard);
    });

    // Adiciona um listener simples de clique (apenas para demonstração)
    document.querySelectorAll('.buy-button').forEach(button => {
        button.addEventListener('click', (e) => {
            // Evita que o clique no botão ative o clique no card inteiro
            e.stopPropagation();
            alert(`Você clicou para ver detalhes da ${e.target.closest('.product-card').querySelector('.product-name').textContent}`);
        });
    });
}

// Inicializa a renderização dos produtos
renderProducts();