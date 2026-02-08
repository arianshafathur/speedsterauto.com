function getProductDetailsReclinableSeats() {
    const databaseURL = "../db/reclinableseatsDB.json";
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
                const productDetails = document.getElementById('product-details-RS');
                const formattedDescription = product.description.replace(/\n/g, "<br>");

                productDetails.innerHTML = `
                    <div class="row">
                        <div class="col-2">
                            <img src="${product.subnames[0].subimages[0].url}" id="ProductImg" />
                            <div class="small-img-row">
                                ${product.subnames.flatMap(subname => subname.subimages).map((image, index) => `
                                    <img src="${image.url}" class="small-img" data-index="${index}" />
                                `).join('')}
                            </div>
                        </div>
                        <div class="col-1">
                            <h1>${product.name}</h1>
                            <h4 id="subprice">${product.subnames[0].subprice}</h4>
                            <select id="subnameDropdown">
                                ${product.subnames.map((subname, index) => `
                                    <option value="${index}">${subname.name}</option>
                                `).join('')}
                            </select>
                            <h3>Product Details</h3>
                            <h2>${formattedDescription}</h2>
                        </div>
                    </div>
                `;

                // Add event listener to subname dropdown
                const subnameDropdown = document.getElementById('subnameDropdown');
                subnameDropdown.addEventListener('change', function() {
                    const selectedIndex = this.value;
                    const subprice = document.getElementById('subprice');
                    subprice.innerText = product.subnames[selectedIndex].subprice;

                    // Change the main product image
                    const productImg = document.getElementById('ProductImg');
                    productImg.src = product.subnames[selectedIndex].subimages[0].url;
                });

                // Add event listener to small images
                const smallImgs = document.querySelectorAll('.small-img');
                smallImgs.forEach(smallImg => {
                    smallImg.addEventListener('click', function() {
                        const selectedIndex = parseInt(this.dataset.index);
                        const productImg = document.getElementById('ProductImg');
                        productImg.src = this.src;
                    });
                });
            } else {
                console.error('Product not found');
            }

        })
        .catch(error => console.error('Error fetching product details:', error));
}

// Call the function when the page loads
getProductDetailsReclinableSeats();
