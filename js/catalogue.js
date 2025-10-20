import products from './product.js'; 

const productGrid = document.getElementById('productGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const sortSelect = document.getElementById('sortSelect');

let currentFilter = 'all'; 
let currentSort = 'name_asc';


function applyFilterAndSort() {
    let workingProducts = [...products]; 

    if (currentFilter !== 'all') {
        workingProducts = workingProducts.filter(product => product.category === currentFilter);
    }
    
    switch (currentSort) {
        case 'price_asc':
            workingProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price_desc':
            workingProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating_desc':
            workingProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'name_asc':
        default:
            workingProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
    }
    renderProducts(workingProducts);
}

function renderProducts(productsToRender) {
    productGrid.innerHTML = ''; 

    if (productsToRender.length === 0) {
        productGrid.innerHTML = '<p>Geen producten gevonden die aan de criteria voldoen.</p>';
        return;
    }

    productsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');

        productCard.innerHTML = `
            <img src="images/${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="category">${product.category}</p>
            <p class="price">€${product.price.toFixed(2)}</p>
            <p class="rating">Rating: ${product.rating} ⭐</p>
            <button>Bekijk Product</button>
        `;
        
        productGrid.appendChild(productCard);
    });
}

filterBtns.forEach(button => {
    button.addEventListener('click', function() {
        filterBtns.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');
        currentFilter = this.dataset.filter;
        applyFilterAndSort();
    });
});

sortSelect.addEventListener('change', function() {
    currentSort = this.value;
    applyFilterAndSort();
});

document.addEventListener('DOMContentLoaded', function() {
    applyFilterAndSort(); 
});