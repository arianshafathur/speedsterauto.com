function getProductDetailsRacingHarnesses() {
    const databaseURL = "../db/racingharnessesDB.json";
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (!productId) {
        console.error('Product ID is missing in the URL');
        return;
    }

    fetch(databaseURL)
        .then(response => response.json())
        .then(products => {
            const product = products.find(product => product.id === parseInt(productId));
            if (product) {
                const productDetails = document.getElementById('product-details-RH');
                const formattedDescription = product.description.replace(/\n/g, "<br>");

                // Get unique color options
                const uniqueColors = [...new Set(product.images.map(image => image.color))];

                productDetails.innerHTML = `
                    <div class="row">
                        <div class="col-2">
                            <img src="${product.images[0].url}" id="ProductImg" />
                            <div class="small-img-row">
                                ${product.images.map((image, index) => `
                                    <div class="small-img-col">
                                        <img src="${image.url}" class="small-img" />
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        <div class="col-1">
                            <h1>${product.name}</h1>
                            <h4>${product.price}</h4>
                            ${uniqueColors.length > 0 ? `
                                <div class="product-card__color">
                                    ${uniqueColors.map(color => `
                                        <button class="product-card__btn-radio" data-color="${color}">
                                            <span style="background-color: ${color};"></span>
                                        </button>
                                    `).join('')}
                                </div>
                            ` : ''}
                            <h3>Product Details</h3>
                            <h2>${formattedDescription}</h2>
                        </div>
                    </div>
                `;

                // Add event listeners to each small image to switch big image when clicked
                document.querySelectorAll('.small-img').forEach(img => {
                    img.addEventListener('click', function() {
                        const bigImg = document.getElementById('ProductImg');
                        bigImg.src = this.src; // Change the source of big image to clicked small image
                        // Remove border from all small images
                        document.querySelectorAll('.small-img').forEach(smallImg => {
                            smallImg.classList.remove('selected');
                        });
                        // Add border to the clicked small image
                        this.classList.add('selected');
                    });
                });

                const radioBtns = document.querySelectorAll(".product-card__btn-radio");
                radioBtns.forEach((radioBtn) => {
                    radioBtn.addEventListener("click", () => {
                        const productImg = document.getElementById('ProductImg');
                        productImg.src = product.images.find(image => image.color === radioBtn.dataset.color).url;
                    });
                });
            } else {
                // Handle case where product is not found
                console.error('Product not found');
            }

        })
        .catch(error => console.error('Error fetching product details:', error));
}

// Call the function when the page loads
getProductDetailsRacingHarnesses();
