function fetchAccessories(databaseURL, productListId) {
    localStorage.removeItem('currentPage');
    let currentPage = 1;
    let lastSearchQuery = '';
    fetch(databaseURL)
        .then(response => response.json())
        .then(products => {
            const searchInput = document.querySelector("[data-search]");
            searchInput.addEventListener("input", e => {
                const value = e.target.value.trim().toLowerCase();
                if (value !== lastSearchQuery) {
                    lastSearchQuery = value;
                    const filteredProducts = products.filter(product =>
                        product.name.toLowerCase().includes(value)
                    );
                    displayProducts(filteredProducts, productListId, currentPage);
                    loadPagination(filteredProducts, productListId, currentPage);
                }
            });
            displayProducts(products, productListId, currentPage);
            loadPagination(products, productListId, currentPage);
        })
        .catch(error => console.error('Error fetching accessories:', error));
}

function displayProducts(products, productListId, currentPage) {
    const productList = document.getElementById(productListId);
    if (!productList) {
        console.error(`Product list with ID ${productListId} not found.`);
        return;
    }
    productList.innerHTML = "";
    const startIndex = (currentPage - 1) * 12;
    const endIndex = Math.min(startIndex + 12, products.length);
    for (let i = startIndex; i < endIndex; i++) {
        const product = products[i];
        const productElement = document.createElement('div');
        productElement.classList.add('product');
        productElement.innerHTML = `
            <a href="../productPage/ACC_products.html?id=${product.id}" class="catalog-card" data-product-id="${product.id}">    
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
    scrollToTop(); // Scroll to the top after displaying products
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
            localStorage.setItem('currentPage', currentPage);
            displayProducts(products, productListId, currentPage);
            highlightCurrentPage(pagination, currentPage);
        };
        if (i === currentPage) {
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

const accessoriesDB = "../db/accessoriesDB.json";
fetchAccessories(accessoriesDB, 'accessories-catalog');

// Catalog -> Product
function viewProduct(productId) {
    window.location.href = `../productPage/ACC_products.html?id=${productId}`;
}
