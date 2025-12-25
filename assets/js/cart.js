const cartItemsDiv = document.getElementById("cartItems");
const subtotalEl = document.getElementById("subtotal");
const totalPriceEl = document.getElementById("totalPrice");

/* RUN ONLY ON CART PAGE */
if (cartItemsDiv) {
    renderCart();
}

function renderCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = "<p>Your cart is empty</p>";
        subtotalEl.textContent = "0";
        totalPriceEl.textContent = "0";
        return;
    }

    let total = 0;

    cartItemsDiv.innerHTML = cart.map(item => {
        const itemTotal = item.currentPrice * item.quantity;
        total += itemTotal;

        return `
            <div class="card mb-3 cart-card">
                <div class="card-body">
                    <div class="row align-items-center">
                        <div class="col-3 col-md-2">
                            <img src="${item.image}">
                        </div>
                        <div class="col-5 col-md-4">
                            <h6>${item.name}</h6>
                            <small>$${item.currentPrice}.00</small>
                        </div>
                        <div class="col-2 col-md-2">
                            <input type="number" min="1" value="${item.quantity}"
                                   class="form-control"
                                   onchange="updateQty(${item.id}, this.value)">
                        </div>
                        <div class="col-2 col-md-2 text-end">
                            <strong>$${itemTotal}.00</strong>
                        </div>
                        <div class="col-12 col-md-2 text-end">
                            <span class="remove-btn" onclick="removeItem(${item.id})">✖</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join("");

    subtotalEl.textContent = total;
    totalPriceEl.textContent = total;
}

/* UPDATE QUANTITY */
function updateQty(id, qty) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart = cart.map(item =>
        item.id === id
            ? { ...item, quantity: parseInt(qty) }
            : item
    );

    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}

const cartCountEl = document.getElementById("cartCount");

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    cartCountEl.textContent = totalCount;
}

updateCartCount();

/* REMOVE ITEM */
function removeItem(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}

/* SWEETALERT CHECKOUT */
function proceedToCheckout() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        Swal.fire({
            icon: "warning",
            title: "Cart is empty",
            text: "Please add items to cart first"
        });
        return;
    }

    Swal.fire({
        icon: "success",
        title: "Order Placed Successfully 🎉",
        text: "Thank you for shopping with us!",
        confirmButtonText: "Continue Shopping"
    }).then(() => {
        localStorage.removeItem("cart");
        window.location.href = "index.html";
    });
}

/* GO TO HOME */
function goToHome() {
    window.location.href = "index.html";
}
