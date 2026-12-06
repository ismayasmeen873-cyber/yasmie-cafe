
let cart = JSON.parse(localStorage.getItem("yasmiCafeCart")) || [];

// Save Cart
function saveCart() {
    localStorage.setItem("yasmiCafeCart", JSON.stringify(cart));
}

// Add to Cart
function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    saveCart();
    updateCart();

    alert(name + " added to cart!");
}

// Update Cart
function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");
    const cartCount = document.getElementById("cart-count");

    if (cartItems && cartTotal && cartCount) {
        cartItems.innerHTML = "";

        let total = 0;
        let count = 0;

        cart.forEach((item, index) => {
            total += item.price * item.quantity;
            count += item.quantity;

            const div = document.createElement("div");

            div.innerHTML = `
                <p>
                    ${item.name} - Rs. ${item.price} × ${item.quantity}
                    <button onclick="removeFromCart(${index})">
                        Remove
                    </button>
                </p>
            `;

            cartItems.appendChild(div);
        });

        cartTotal.textContent = total;
        cartCount.textContent = count;
    }
}

// Remove Item
function removeFromCart(index) {
    cart.splice(index, 1);

    saveCart();
    updateCart();
}

// Show Cart
function showCart() {
    const modal = document.getElementById("cart-modal");

    if (modal) {
        modal.style.display = "flex";
        updateCart();
    }
}

// Close Cart
function closeCart() {
    const modal = document.getElementById("cart-modal");

    if (modal) {
        modal.style.display = "none";
    }
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert("Please add a coffee first!");
        return;
    }

    saveCart();
    window.location.href = "checkout.html";
}

// Clear Cart
function clearCart() {
    if (cart.length === 0) {
        alert("Your cart is already empty!");
        return;
    }

    const confirmClear = confirm(
        "Are you sure you want to remove all items?"
    );

    if (confirmClear) {
        cart = [];

        saveCart();
        updateCart();

        alert("Your cart has been cleared!");
    }
}

// Buy Now / Direct Place Order
function buyNow(name, price) {

    cart = [{
        name: name,
        price: price,
        quantity: 1
    }];

    saveCart();

    window.location.href = "checkout.html";
}

// Load Cart
updateCart();
