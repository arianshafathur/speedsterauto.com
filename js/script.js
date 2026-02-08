window.addEventListener("load", () => {
  const popularProductsWrapper = document.querySelector(
    ".popular-products-wrapper"
  );
  const prevChevronButton = document.getElementById("prev-chevron");
  const nextChevronButton = document.getElementById("next-chevron");

// Function to fetch and display popular products
const displayPopularProducts = () => {
  const mostPopProducts = document.querySelector(".most-popular-products");
  const popularProductDB = "../db/popularProductsDB.json";

  fetch(popularProductDB)
    .then((response) => response.json())
    .then((data) => {
      data.forEach((product) => {
        const { id, name, price, images, hasColorOptions } = product;

        const productCard = document.createElement("div");
        productCard.classList.add("product-card");
        productCard.dataset.productId = id;
        console.log(product);
        productCard.innerHTML = `
                      <a href="../productPage/popularProducts.html?id=${id}" class="product-card__container">
                          <div class="product-card__img">
                              <img src="${images && images.length > 0 ? images[0].url : ''}" alt="${name}" />
                          </div>
                      </a>
                      <div class="product-card__description">
                          <div class="product-card__text">${name}</div>
                          <div class="product-card__price">${price}</div>
                      </div>
                      <div class="product-card__color">
                          ${hasColorOptions ? 
                              [...new Set(images.map(image => image.color))].map(color => `
                                  <button class="product-card__btn-radio" data-img="${images.find(img => img.color === color).url}">
                                      <span style="background-color: ${color};"></span>
                                  </button>
                              `).join('') : ''}
                      </div>
                  `;
        mostPopProducts.appendChild(productCard);

        if (hasColorOptions) {
          const radioBtns = productCard.querySelectorAll(".product-card__btn-radio");
          radioBtns.forEach((radioBtn) => {
            radioBtn.addEventListener("click", () => {
              const productImg = productCard.querySelector(".product-card__img > img");
              radioBtns.forEach((btn) => btn.classList.remove("selected"));
              radioBtn.classList.add("selected");
              productImg.src = radioBtn.dataset.img;
            });
          });
        }
      });
    })
    .catch((error) => console.error("Error fetching data:", error));
};

// Call the function to display popular products
document.addEventListener("DOMContentLoaded", displayPopularProducts);






  // Call the function to display popular products
  displayPopularProducts();

  // Function to update chevron buttons
  const updateChevronButtons = () => {
    const wrapperStyle = window.getComputedStyle(popularProductsWrapper);
    const wrapperWidth = popularProductsWrapper.clientWidth;
    const scrollWidth = popularProductsWrapper.scrollWidth;
    const scrollLeft = popularProductsWrapper.scrollLeft;
    const marginLeft = parseFloat(wrapperStyle.marginLeft || 0);
    const marginRight = parseFloat(wrapperStyle.marginRight || 0);
    const maxScrollLeft = scrollWidth - wrapperWidth - marginLeft - marginRight;
  
    console.log("Scroll Width:", scrollWidth);
    console.log("Client Width:", wrapperWidth);
    console.log("Margin Left:", marginLeft);
    console.log("Margin Right:", marginRight);
    console.log("Scroll Left:", scrollLeft);
    console.log("Max Scroll Left:", maxScrollLeft);
  
    if (scrollLeft <= 0) {
      prevChevronButton.classList.add("disabled");
    } else {
      prevChevronButton.classList.remove("disabled");
    }
  
    if (scrollLeft >= maxScrollLeft || maxScrollLeft <= 0) {
      nextChevronButton.classList.add("disabled");
    } else {
      nextChevronButton.classList.remove("disabled");
    }
  };

  // Tambahkan event listener untuk mengupdate tombol Chevron saat menggulir
  popularProductsWrapper.addEventListener("scroll", updateChevronButtons);

  // Tambahkan event listener untuk tombol Chevron
  prevChevronButton.addEventListener("click", () => {
    popularProductsWrapper.scrollBy({
      left: -200, // Sesuaikan jarak gulir sesuai kebutuhan
      behavior: "smooth",
    });
  });

  nextChevronButton.addEventListener("click", () => {
    popularProductsWrapper.scrollBy({
      left: 200, // Sesuaikan jarak gulir sesuai kebutuhan
      behavior: "smooth",
    });
  });

  // Function to initialize the slider scrollbar
  const initSliderScrollbar = () => {
    const scrollbarTrack = document.querySelector('.slider-scrollbar .scrollbar-track');
    const scrollbarThumb = document.querySelector('.slider-scrollbar .scrollbar-thumb');

    let isDragging = false;
    let startPositionX = 0;
    let startScrollLeft = 0;

    scrollbarThumb.addEventListener('mousedown', (event) => {
      isDragging = true;
      startPositionX = event.clientX;
      startScrollLeft = scrollbarTrack.scrollLeft;

      scrollbarThumb.classList.add('grabbing');

      document.addEventListener('mousemove', handleDrag);
      document.addEventListener('mouseup', handleDragEnd);
    });

    const handleDrag = (event) => {
      if (!isDragging) return;

      const delta = event.clientX - startPositionX;
      const newPosition = startScrollLeft + delta;

      scrollbarTrack.scrollLeft = newPosition;
    };

    const handleDragEnd = () => {
      isDragging = false;
      scrollbarThumb.classList.remove('grabbing');

      document.removeEventListener('mousemove', handleDrag);
      document.removeEventListener('mouseup', handleDragEnd);
    };
  };

  // Call the function to initialize the slider scrollbar
  initSliderScrollbar();

});
