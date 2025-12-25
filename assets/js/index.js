const products = [
    { id: 1, name: "Earbuds", image: "./assets/images/product-1.jpg", currentPrice: 65, oldPrice: 70, rating: 5 },
    { id: 2, name: "Sony earbuds", image: "./assets/images/product-4.jpg", currentPrice: 100, oldPrice: 120, rating: 5 },
    { id: 3, name: "Sandisk ssd", image: "./assets/images/product-7.jpg", currentPrice: 305, oldPrice: 320, rating: 5 },
    { id: 4, name: "Router wifi6", image: "./assets/images/product-13.jpg", currentPrice: 450, oldPrice: 480, rating: 5 },
    { id: 5, name: "Router wifi6", image: "./assets/images/product-37.jpg", currentPrice: 1200, oldPrice: 1230, rating: 5 },
    { id: 6, name: "Router wifi6", image: "./assets/images/product-40.jpg", currentPrice: 80, oldPrice: 95, rating: 5 },
    { id: 7, name: "Router wifi6", image: "./assets/images/product-43.jpg", currentPrice: 1500, oldPrice: 1560, rating: 5 },
    { id: 8, name: "Router wifi6", image: "./assets/images/product-51.jpg", currentPrice: 1230, oldPrice: 1250, rating: 5 }
];

const productGrid = document.getElementById("productGrid");

if (productGrid) {
    renderProducts();
}

function renderProducts() {
    productGrid.innerHTML = products.map(product => `
        <div class="col-xl-3 col-lg-4 col-md-6 col-sm-6 col-12">
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">
                    <span class="current">$${product.currentPrice}.00</span>
                    <span class="old">$${product.oldPrice}.00</span>
                </p>
                <div class="rating">${"★".repeat(product.rating)}</div>
                <button class="cart-btn" onclick="addToCart(${product.id})"><i class="ri-shopping-bag-3-line"></i></button>
            </div>
        </div>
    `).join("");
}

function addToCart(productId) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const product = products.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    Swal.fire({
        icon: "success",
        title: "Added to Cart 🛒",
        text: `${product.name} has been added to your cart`,
        timer: 1500,
        showConfirmButton: false
    });
}

const cartCountEl = document.getElementById("cartCount");

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    cartCountEl.textContent = totalCount;
}

updateCartCount();

function addToCart(productId) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const product = products.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    Swal.fire({
        icon: "success",
        title: "Added to Cart 🛒",
        text: `${product.name} has been added to your cart`,
        timer: 1500,
        showConfirmButton: false
    });
}

