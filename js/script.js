// ===== CARRITO UNIVERS GEEK =====

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ELEMENTOS DOM
const cartPanel = document.getElementById("cart-panel");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");


// ===== ABRIR / CERRAR CARRITO =====

function toggleCart() {
    if (cartPanel) {
        cartPanel.classList.toggle("open");
    }
}


// ===== GUARDAR EN LOCALSTORAGE =====

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}


// ===== ACTUALIZAR CARRITO =====

function updateCart() {

    if (!cartItemsContainer) return;

    cartItemsContainer.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach((item, index) => {

        total += item.price * item.qty;
        count += item.qty;

        const div = document.createElement("div");
        div.classList.add("cart-item");

        div.innerHTML = `
            <img src="${item.image}">
            <div>
                <h4>${item.name}</h4>
                <p>€${item.price}</p>
                <p>Cantidad: ${item.qty}</p>
                <button onclick="removeItem(${index})">Eliminar</button>
            </div>
        `;

        cartItemsContainer.appendChild(div);

    });

    if (cartTotal) cartTotal.textContent = total.toFixed(2);
    if (cartCount) cartCount.textContent = count;

    saveCart();
}


// ===== AGREGAR PRODUCTO =====

function addToCart(name, price, image) {

    const existing = cart.find(item => item.name === name);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({
            name,
            price,
            image,
            qty: 1
        });
    }

    updateCart();

    // animación contador
    if (cartCount) {
        cartCount.classList.add("bounce");
        setTimeout(() => cartCount.classList.remove("bounce"), 300);
    }
}


// ===== ELIMINAR PRODUCTO =====

function removeItem(index) {

    if (cart[index].qty > 1) {
        cart[index].qty--;
    } else {
        cart.splice(index, 1);
    }

    updateCart();
}


// ===== VACIAR CARRITO =====

function clearCart() {
    cart = [];
    updateCart();
}


// ===== CHECKOUT =====

function checkout() {

    if (cart.length === 0) {
        alert("Tu carrito está vacío 🛒");
        return;
    }

    alert("Compra simulada 🚀 — Aquí conectaremos Shopify o pago real");

}


// ===== MODO OSCURO / CLARO =====

function toggleMode() {

    const body = document.body;
    const btn = document.querySelector(".mode-toggle");

    body.classList.toggle("light-mode");

    if (body.classList.contains("light-mode")) {
        localStorage.setItem("mode", "light");
        if (btn) btn.textContent = "☀️";
    } else {
        localStorage.setItem("mode", "dark");
        if (btn) btn.textContent = "🌙";
    }

}


// ===== CARGAR CONFIGURACIÓN =====

window.addEventListener("DOMContentLoaded", () => {

    // modo guardado
    const savedMode = localStorage.getItem("mode");
    const btn = document.querySelector(".mode-toggle");

    if (savedMode === "light") {
        document.body.classList.add("light-mode");
        if (btn) btn.textContent = "☀️";
    }

    updateCart();

});

console.log("✅ Univers Geek Store Ready 🚀");