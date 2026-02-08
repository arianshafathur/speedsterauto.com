function fetchBenzRS(databaseURL, productListId) {
    localStorage.removeItem('currentPage'); // Clear currentPage from localStorage
    let currentPage = 1; // Set currentPage to 1 for the new catalog
    let lastSearchQuery = ''; // Track the last search query
    fetch(databaseURL)
        .then(response => response.json())
        .then(products => {
            const searchInput = document.querySelector("[data-search]");
            searchInput.addEventListener("input", e => {
                const value = e.target.value.trim().toLowerCase();
                // Only perform search if the query has changed
                if (value !== lastSearchQuery) {
                    lastSearchQuery = value;
                    const filteredProducts = products.filter(product =>
                        product.name.toLowerCase().includes(value)
                    );
                    displayProducts(filteredProducts, productListId, currentPage); // Pass currentPage
                    loadPagination(filteredProducts, productListId, currentPage); // Pass currentPage
                    scrollToTop(); // Scroll to the top
                }
            });
            displayProducts(products, productListId, currentPage); // Pass currentPage
            loadPagination(products, productListId, currentPage); // Pass currentPage
        })
        .catch(error => console.error('Error Fetching Data:', error));
}

function displayProducts(products, productListId, currentPage) {
    const productList = document.getElementById(productListId);
    if (!productList) {
        console.error(`Product list with ID ${productListId} not found.`);
        return;
    }
    productList.innerHTML = ""; // Clear previous products
    const startIndex = (currentPage - 1) * 12;
    const endIndex = Math.min(startIndex + 12, products.length);
    for (let i = startIndex; i < endIndex; i++) {
        const product = products[i];
        const productElement = document.createElement('div');
        productElement.classList.add('product');
        productElement.innerHTML = `
            <a href="../productPage/BENZ_products.html?id=${product.id}" class="catalog-card" data-product-id="${product.id}">    
                <div class="catalog-card__container">
                    <div class="catalog-card__img">
                        <img src="${product.images[0].url}" alt="${product.name}" />
                    </div>
                </div>
                <div class="catalog-card__description">
                    <div class="catalog-card__text">${product.name}</div>
                    <div class="catalog-card__price">${product.price}</div>
                </div>
            </a>
        `;
        productList.appendChild(productElement);
    }
}

function loadPagination(products, productListId, currentPage) {
    const pagination = document.querySelector(".listPage");
    const pageCount = Math.ceil(products.length / 12);
    pagination.innerHTML = "";
    for (let i = 1; i <= pageCount; i++) {
        const pageItem = document.createElement("li");
        pageItem.innerText = i;
        pageItem.onclick = function () {
            currentPage = i;
            localStorage.setItem('currentPage', currentPage); // Save currentPage to localStorage
            displayProducts(products, productListId, currentPage); // Pass currentPage
            highlightCurrentPage(pagination, currentPage);
            scrollToTop(); // Scroll to the top
        };
        if (i == currentPage) { // Change this line to check for equality without type conversion
            pageItem.classList.add("active");
        }
        pagination.appendChild(pageItem);
    }
}

function highlightCurrentPage(pagination, currentPage) {
    const pages = pagination.querySelectorAll("li");
    pages.forEach((page) => {
        page.classList.remove("active");
    });
    const currentPageElement = pagination.querySelector(`li:nth-child(${currentPage})`);
    currentPageElement.classList.add("active");
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

const searchInput = document.querySelector("[data-search]");
const benzRSDB = "../db/benzRSDB.json";
const productListId = 'benzRS-catalog';

searchInput.addEventListener("input", e => {
    const value = e.target.value.trim().toLowerCase();

    if (value !== lastSearchQuery) {
        lastSearchQuery = value;
        fetchBenzRS(benzRSDB, productListId);
    }
});

fetchBenzRS(benzRSDB, productListId);

// Catalog -> Product
function viewProduct(productId) {
    window.location.href = `../productPage/BENZ_products.html?id=${productId}`;
}
