// Define your existing functions here
let lastSearchQuery = ''; // Track the last search query

function fetchRacingHarnesses(databaseURL, productListId) {
    localStorage.removeItem('currentPage');
    return fetch(databaseURL)
        .then(response => response.json())
        .catch(error => {
            console.error('Error fetching racing harnesses:', error);
            throw error; // Rethrow the error to propagate it
        });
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
            <a href="../productPage/RH_products.html?id=${product.id}" class="catalog-card" data-product-id="${product.id}">    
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

// Add the new code for search functionality here
const searchInput = document.querySelector("[data-search]");

searchInput.addEventListener("input", e => {
    const value = e.target.value.trim().toLowerCase();

    // Only perform search if the query has changed
    if (value !== lastSearchQuery) {
        lastSearchQuery = value;
        fetchRacingHarnesses(racingharnessesDB, productListId)
            .then(products => {
                const filteredProducts = products.filter(product =>
                    product.name.toLowerCase().includes(value)
                );
                displayProducts(filteredProducts, productListId, 1);
                loadPagination(filteredProducts, productListId, 1);
            })
            .catch(error => console.error('Error fetching racing harnesses:', error));
    }
});

// Define other constants and variables
const racingharnessesDB = "../db/racingharnessesDB.json";
const productListId = 'racingHarnesses-catalog';

// Call the function to fetch and display products
fetchRacingHarnesses(racingharnessesDB, productListId)
    .then(products => {
        displayProducts(products, productListId, 1);
        loadPagination(products, productListId, 1);
    })
    .catch(error => console.error('Error fetching racing harnesses:', error));
